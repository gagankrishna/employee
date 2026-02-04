import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { useState, useEffect } from "react";

export default function LoginScreen({ navigation }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Create default admin + clear form on focus
  useEffect(() => {
    const createAdminIfNotExists = () => {
      const savedUser = localStorage.getItem("user");

      if (!savedUser) {
        const adminUser = {
          email: "admin@gmail.com",
          password: "admin123",
          role: "admin",
        };
        localStorage.setItem("user", JSON.stringify(adminUser));
      }
    };

    createAdminIfNotExists();

    const unsubscribe = navigation.addListener("focus", () => {
      setUsername("");
      setPassword("");
      setError("");
    });

    return unsubscribe;
  }, [navigation]);

  const handleLogin = () => {
    if (!username || !password) {
      setError("Please enter email and password");
      return;
    }

    const savedUser = localStorage.getItem("user");

    if (savedUser) {
      const user = JSON.parse(savedUser);

      if (user.email === username && user.password === password) {
        navigation.replace("Dashboard");
        return;
      }
    }

    setError("Invalid username or password");
    Alert.alert("Login Failed", "Invalid username or password");
  };

  return (
    <View style={styles.page}>
      <View style={styles.card}>
        <Text style={styles.title}>Login</Text>

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <TextInput
          placeholder="Email Address"
          style={styles.input}
          value={username}
          onChangeText={(t) => {
            setUsername(t);
            setError("");
          }}
        />

        <TextInput
          placeholder="Password"
          secureTextEntry
          style={styles.input}
          value={password}
          onChangeText={(t) => {
            setPassword(t);
            setError("");
          }}
        />

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>LOGIN</Text>
        </TouchableOpacity>

        <Text style={styles.signupText}>
          Don’t have an account?{" "}
          <Text
            style={styles.signupLink}
            onPress={() => navigation.navigate("SignUp")}
          >
            Sign up
          </Text>
        </Text>

        <Text style={{ textAlign: "center", marginTop: 10, color: "#555" }}>
          Admin: admin@gmail.com / admin123
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "#f2f4f7",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    width: "100%",
    maxWidth: 400,
    backgroundColor: "#fff",
    padding: 24,
    borderRadius: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 20,
  },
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
  error: { color: "red", textAlign: "center", marginBottom: 10 },
  signupText: { textAlign: "center", marginTop: 20 },
  signupLink: { color: "#1e90ff", fontWeight: "600" },
});
