import { Tabs } from "expo-router";
import { Home, CreditCard, Wrench, Settings } from "lucide-react-native";

export default function TenantLayout() {
  return (
    <Tabs>
      <Tabs.Screen name="property" options={{ title: "My Property", tabBarIcon: ({ color, size }) => <Home size={size} color={color} /> }} />
      <Tabs.Screen name="payments" options={{ title: "Payments", tabBarIcon: ({ color, size }) => <CreditCard size={size} color={color} /> }} />
      <Tabs.Screen name="complaints" options={{ title: "Complaints", tabBarIcon: ({ color, size }) => <Wrench size={size} color={color} /> }} />
      <Tabs.Screen name="settings" options={{ title: "Settings", tabBarIcon: ({ color, size }) => <Settings size={size} color={color} /> }} />
    </Tabs>
  );
}
