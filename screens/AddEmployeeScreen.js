import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { useState } from "react";

const STORAGE_KEY = "employees";

export default function AddEmployeeScreen({ route, navigation }) {
  const employee = route?.params?.employee || null;
  const isEdit = !!employee;

  const phoneParts = employee?.phone?.split(" ") || ["+91", ""];

  const [name, setName] = useState(employee?.name || "");
  const [jobTitle, setJobTitle] = useState(employee?.jobTitle || "");
  const [department, setDepartment] = useState(employee?.department || "");
  const [countryCode, setCountryCode] = useState(phoneParts[0]);
  const [phone, setPhone] = useState(phoneParts[1]);
  const [email, setEmail] = useState(employee?.email || "");

  const handleSubmit = () => {
    if (!name || !jobTitle || !department || !phone || !email)
      return Alert.alert("Error", "All fields are required");

    if (!/^\d{10}$/.test(phone))
      return Alert.alert("Invalid Phone", "Phone must be 10 digits");

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return Alert.alert("Invalid Email", "Enter valid email");

    const newEmployee = {
      id: employee?.id || Date.now().toString(),
      name,
      jobTitle,
      department,
      phone: `${countryCode} ${phone}`,
      email,
    };

    const saved = localStorage.getItem(STORAGE_KEY);
    let list = saved ? JSON.parse(saved) : [];

    if (isEdit) {
      list = list.map((e) =>
        e.id === employee.id ? newEmployee : e
      );
      Alert.alert("Success", "Employee updated successfully 🎉");
    } else {
      list.push(newEmployee);
      Alert.alert("Success", "Employee added successfully 🎉");
    }

    // 🔥 SORT BEFORE SAVE
    list.sort((a, b) => a.name.localeCompare(b.name));

    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {isEdit ? "Edit Employee" : "Add Employee"}
      </Text>

      <TextInput
        placeholder="Full Name"
        style={styles.input}
        value={name}
        onChangeText={setName}
      />

      <TextInput
        placeholder="Job Title"
        style={styles.input}
        value={jobTitle}
        onChangeText={setJobTitle}
      />

      <TextInput
        placeholder="Department"
        style={styles.input}
        value={department}
        onChangeText={setDepartment}
      />

      <View style={styles.phoneRow}>
        <TouchableOpacity
          style={styles.countryCode}
          onPress={() =>
            setCountryCode((p) => (p === "+91" ? "+1" : "+91"))
          }
        >
          <Text>{countryCode}</Text>
        </TouchableOpacity>

        <TextInput
          placeholder="Phone"
          style={styles.phoneInput}
          keyboardType="numeric"
          maxLength={10}
          value={phone}
          onChangeText={(t) =>
            setPhone(t.replace(/\D/g, ""))
          }
        />
      </View>

      <TextInput
        placeholder="Email"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
      />

      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>
          {isEdit ? "UPDATE" : "SUBMIT"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 22, textAlign: "center", marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 12,
    marginBottom: 14,
  },
  phoneRow: { flexDirection: "row", marginBottom: 14 },
  countryCode: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 12,
    marginRight: 10,
    width: 70,
    alignItems: "center",
  },
  phoneInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 12,
  },
  button: {
    backgroundColor: "#1e90ff",
    padding: 14,
    borderRadius: 6,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "600" },
});