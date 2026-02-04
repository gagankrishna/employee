import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { useState } from "react";

export default function SignUpScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const isValidEmail = (mail) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail);

  const handleSignUp = () => {
    if (!email || !password) {
      Alert.alert("All fields are required");
      return;
    }

    if (!isValidEmail(email)) {
      Alert.alert("Invalid Email", "Enter a valid email address");
      return;
    }

    localStorage.setItem("user", JSON.stringify({ email, password }));

    Alert.alert("Success", "Account created!");
    navigation.goBack();
  };

  return (
    <View style={styles.page}>
      <View style={styles.card}>
        <Text style={styles.title}>Sign Up</Text>

        <TextInput
          placeholder="Email Address"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
        />

        <TextInput
          placeholder="Password"
          secureTextEntry
          style={styles.input}
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity style={styles.button} onPress={handleSignUp}>
          <Text style={styles.buttonText}>CREATE ACCOUNT</Text>
        </TouchableOpacity>

        <Text style={styles.loginText}>
          Already have an account?{" "}
          <Text
            style={styles.loginLink}
            onPress={() => navigation.goBack()}
          >
            Login
          </Text>
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, justifyContent: "center", alignItems: "center" },
  card: {
    width: "100%",
    maxWidth: 400,
    backgroundColor: "#fff",
    padding: 24,
    borderRadius: 10,
  },
  title: { fontSize: 22, textAlign: "center", marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 12,
    marginBottom: 14,
  },
  button: {
    backgroundColor: "#1e90ff",
    padding: 14,
    borderRadius: 6,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "600" },
  loginText: { textAlign: "center", marginTop: 20 },
  loginLink: { color: "#1e90ff", fontWeight: "600" },
});
