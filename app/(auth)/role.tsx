import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { MaterialCommunityIcons } from "@expo/vector-icons";

export default function RoleSelection() {
  const router = useRouter();

  const selectRole = async (role) => {
    await AsyncStorage.setItem("role", role);
    router.push("/(auth)/login");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏠 Welcome!</Text>
      <Text style={styles.subtitle}>Please select your role to continue</Text>

      <TouchableOpacity style={styles.card} onPress={() => selectRole("owner")}>
        <MaterialCommunityIcons name="home-city" size={40} color="#2563eb" />
        <Text style={styles.cardTitle}>Property Owner</Text>
        <Text style={styles.cardDesc}>Manage your properties and tenants</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card} onPress={() => selectRole("tenant")}>
        <MaterialCommunityIcons name="account" size={40} color="#16a34a" />
        <Text style={styles.cardTitle}>Tenant</Text>
        <Text style={styles.cardDesc}>View properties and send complaints</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: "center", 
    alignItems: "center", 
    padding: 20, 
    backgroundColor: "#f9fafb" 
  },
  title: { 
    fontSize: 26, 
    fontWeight: "bold", 
    marginBottom: 5, 
    color: "#111827" 
  },
  subtitle: { 
    fontSize: 16, 
    color: "#6b7280", 
    marginBottom: 30, 
    textAlign: "center" 
  },
  card: {
    backgroundColor: "#ffffffff",
    width: "90%",
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  cardTitle: { 
    fontSize: 18, 
    fontWeight: "bold", 
    marginTop: 10, 
    color: "#111827" 
  },
  cardDesc: { 
    fontSize: 14, 
    color: "#6b7280", 
    textAlign: "center", 
    marginTop: 5 
  }
});
