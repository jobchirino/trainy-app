import { ActivityIndicator, Pressable, Text, View, KeyboardAvoidingView, ScrollView } from "react-native";
import Constants from "expo-constants"
import Feather from '@expo/vector-icons/Feather';
import SimpleLineIcons from '@expo/vector-icons/SimpleLineIcons';
import AntDesign from '@expo/vector-icons/AntDesign';
import { useAuthStore } from "../../../store/authStore";
import logingFetching from "./authService";
import AuthHeader from "../../../components/authHeader";
import LoginInputs from "./loginInputs";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Login(){
    const { 
        logging, 
        toggleLogging,
        loading, 
        name, 
        email, 
        password, 
        confirmPassword,
        isAthlete,
        isNutritionist,
        isTrainer, 
        profileImage,
        clearInputs
    } = useAuthStore()

    const { auth } = logingFetching(
        name, email, 
        password, confirmPassword, 
        isAthlete, isNutritionist, 
        isTrainer, profileImage
    )

    const handleAuth = () => {
        auth()
    }

    const handleToggleLogging = () => {
        toggleLogging()
        clearInputs()
    }

    const insets = useSafeAreaInsets()

    return(
        <>
        {
            loading? 
            <View className="flex-1 justify-center items-center">
                <ActivityIndicator size={30} color={"black"}/>
            </View>
    
            :

            <View style={{flex: 1, marginTop: Constants.statusBarHeight, paddingBottom: insets.bottom}} className="pt-4">
                <AuthHeader />
                <LoginInputs />

                <View className="w-full gap-3 items-center mb-1">
                    <Pressable className="w-[90%] bg-[#1B48F9] py-3 rounded-3xl" onPress={handleAuth}>
                        <Text className="text-center text-white text-lg">{logging? 'Iniciar sesión': 'Registrarse'}</Text>
                    </Pressable>
                    <View className="flex-row gap-5">
                        <AntDesign name="apple-o" size={24} color="black" className="bg-white p-5 rounded-full"/>
                        <SimpleLineIcons name="social-google" size={24} color="black" className="bg-white p-5 rounded-full"/>
                        <Feather name="facebook" size={24} color="black" className="bg-white p-5 rounded-full"/>
                    </View>
                </View>
                <View  className="flex-row gap-2 justify-center">
                    <Text className="text-gray-500 text-lg">
                        {logging? "¿No tienes una cuenta?" : "¿Ya tienes una cuenta?"}
                    </Text>
                    <Pressable onPress={handleToggleLogging}>
                        <Text className="font-bold text-lg">{logging? 'Registrarse' : 'Iniciar sesión'}</Text>
                    </Pressable>
                </View>
            </View>
        }
        </>
    )
}