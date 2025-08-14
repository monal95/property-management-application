// app/(owner)/messages.tsx
import { View, Text, StyleSheet, FlatList } from "react-native";
import { useState } from "react";

export default function Messages() {
  const [complaints, setComplaints] = useState([
    { id: "1", tenant: "John Doe", complaint: "Leaking tap in kitchen" },
    { id: "2", tenant: "Jane Smith", complaint: "Broken window in bedroom" },
  ]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tenant Complaints</Text>
      <FlatList
        data={complaints}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.complaintCard}>
            <Text style={styles.tenant}>{item.tenant}</Text>
            <Text style={styles.complaint}>{item.complaint}</Text>
          </View>
        )}
        ListEmptyComponent={<Text>No complaints yet</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20 },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  complaintCard: {
    backgroundColor: "#f3f4f6",
    padding: 10,
    borderRadius: 8,
    marginBottom: 8,
  },
  tenant: { fontWeight: "bold", fontSize: 16 },
  complaint: { fontSize: 14, color: "#555" },
});
