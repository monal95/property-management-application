import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useState } from "react";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Regex Patterns
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegex = /^(?=.*[0-9])(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;

  const login = async () => {
    if (!emailRegex.test(email)) {
      Alert.alert("Error", "Enter a valid email address.");
      return;
    }
    if (!passwordRegex.test(password)) {
      Alert.alert("Error", "Invalid password format. It must be at least 8 chars, include a number and a special character.");
      return;
    }

    const storedEmail = await AsyncStorage.getItem("userEmail");
    const storedPassword = await AsyncStorage.getItem("userPassword");
    const role = await AsyncStorage.getItem("role");

    if (storedEmail === email && storedPassword === password) {
      await AsyncStorage.setItem("loggedIn", "true");

      if (role === "owner") {
        router.replace("/(owner)/properties");
      } else {
        router.replace("/(tenant)/property");
      }
    } else {
      Alert.alert("Error", "Incorrect email or password.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>
      <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} />
      <TextInput style={styles.input} placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} />
      <TouchableOpacity style={styles.button} onPress={login}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => router.push("/(auth)/signup")}>
        <Text style={styles.link}>Don't have an account? Sign up</Text>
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
  link: { color: "#2563eb", marginTop: 15 },
});
