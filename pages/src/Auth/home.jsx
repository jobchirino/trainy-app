import AsyncStorage from "@react-native-async-storage/async-storage";
import { Pressable, Text, View } from "react-native";
import { useAuthStore } from "../../../store/authStore";
import { Modal } from "react-native-web";
import TrainerForm from "../trainerForm/trainerForm";

export default function HomeScreen(){
    const { updateToken, updateLoggin, updateDataUser } = useAuthStore()
    const logOut = async () => {
        await AsyncStorage.removeItem('token')
        updateLoggin(true)
        updateToken(false)
        updateDataUser({})
    }
    
    return(
        <View className="flex-1 justify-center items-center gap-2">
            <Text className="text-3xl">Home</Text>
            <Pressable className="bg-slate-500 p-2 rounded-xl" onPress={logOut}>
                <Text>Log out</Text>
            </Pressable>
        </View>
    )
}