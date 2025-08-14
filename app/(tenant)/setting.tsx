// app/(tenant)/settings.tsx
import { View, Text, Button } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';

export default function SettingsScreen() {
  const router = useRouter();
  const logout = async () => {
    await AsyncStorage.removeItem('user');
    router.replace('/(auth)/role');
  };
  return (
    <View>
      <Text>Settings</Text>
      <Button title="Logout" onPress={logout} />
    </View>
  );
}