import { Stack } from "expo-router";
import "../global.css"
import { useAuthStore } from "../store/authStore";
import FlashMessage from "react-native-flash-message";

export default function Layout(){
    const { token } = useAuthStore()
    return (
    <>
      <Stack screenOptions={{ headerShown: false}}>
        <Stack.Protected guard={!token}>
            <Stack.Screen name="(auth)" />
        </Stack.Protected>
        <Stack.Protected guard={token}>
            <Stack.Screen name="(app)/(tabs)" />
        </Stack.Protected>
      </Stack>
      <FlashMessage position="top" hideStatusBar style={{height: 60}} duration={3850}/>
    </>
    );
}  
