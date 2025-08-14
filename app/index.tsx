import { useEffect, useState } from "react";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { View, ActivityIndicator } from "react-native";

export default function Index() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const role = await AsyncStorage.getItem("role");
      const isLoggedIn = await AsyncStorage.getItem("loggedIn");

      if (!role) {
        router.replace("/(auth)/role");
      } else if (!isLoggedIn) {
        router.replace("/(auth)/login");
      } else {
        if (role === "owner") {
          router.replace("/properties");
        } else {
          router.replace("/property");
        }
      }
      setLoading(false);
    };
    checkAuth();
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return null;
}
