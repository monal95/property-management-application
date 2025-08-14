import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useState } from "react";

export default function Signup() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("tenant");

  // Regex Patterns
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegex = /^(?=.*[0-9])(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;

  const signup = async () => {
    if (!emailRegex.test(email)) {
      Alert.alert("Error", "Enter a valid email address.");
      return;
    }
    if (!passwordRegex.test(password)) {
      Alert.alert("Error", "Password must be at least 8 chars, include a number and a special character.");
      return;
    }

    await AsyncStorage.setItem("userEmail", email);
    await AsyncStorage.setItem("userPassword", password);
    await AsyncStorage.setItem("role", role);
    await AsyncStorage.setItem("loggedIn", "true");

    Alert.alert("Success", "Account created successfully!");

    if (role === "owner") {
      router.replace("/(owner)/properties");
    } else {
      router.replace("/(tenant)/property");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign Up</Text>
      <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} />
      <TextInput style={styles.input} placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} />

      <View style={{ flexDirection: "row", marginBottom: 15 }}>
        <TouchableOpacity
          style={[styles.roleButton, role === "owner" && styles.selectedRole]}
          onPress={() => setRole("owner")}
        >
          <Text style={styles.roleText}>Owner</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.roleButton, role === "tenant" && styles.selectedRole]}
          onPress={() => setRole("tenant")}
        >
          <Text style={styles.roleText}>Tenant</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.button} onPress={signup}>
        <Text style={styles.buttonText}>Sign Up</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  title: { fontSize: 22, marginBottom: 20, fontWeight: "bold" },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 10, borderRadius: 6, width: "100%", marginBottom: 15 },
  button: { backgroundColor: "#2563eb", padding: 15, borderRadius: 8, width: "100%" },
  buttonText: { color: "#fff", fontSize: 16, textAlign: "center" },
  roleButton: { padding: 10, borderWidth: 1, borderColor: "#ccc", borderRadius: 6, marginHorizontal: 5 },
  selectedRole: { backgroundColor: "#2563eb" },
  roleText: { color: "#000" },
});
