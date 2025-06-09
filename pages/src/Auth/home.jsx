import { Pressable, Text, View } from "react-native";
import { useAuthStore } from "../../../store/authStore";

export default function HomeScreen(){
    const { logout } = useAuthStore()
    
    return(
        <View className="flex-1 justify-center items-center gap-2">
            <Text className="text-3xl">Home</Text>
            <Pressable className="bg-slate-500 p-2 rounded-xl" onPress={logout}>
                <Text>Log out</Text>
            </Pressable>
        </View>
    )
}