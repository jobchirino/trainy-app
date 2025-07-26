import { Modal, Pressable, ScrollView, Text, TextInput } from "react-native";
import { View } from "react-native";
import { useAuthStore } from "../../../../store/authStore";
import AntDesign from '@expo/vector-icons/AntDesign';
import Input from "../../../../components/input";
import { trainerRoutines } from "../../../../store/trainerRoutinesStore";
import ListRoutines from "./listRoutines";
import AddRoutine from "./withoutRoutines";
import { Link } from "expo-router";
import { showMessage } from "react-native-flash-message";

export default function TrainerHome(){
    const { logout, errors } = useAuthStore()
    const routines = trainerRoutines(state => state.routines);
    
    
    return(
        <>
            <View className="flex-1">
                <View className="w-full px-4 pt-4 flex-row gap-3 justify-around">
                    <TextInput
                        className="bg-white border border-gray-200 rounded-xl w-4/6"
                        placeholder="Buscar rutina" 
                    />
                    <Pressable className="bg-slate-500 p-2 rounded-xl justify-center items-center" onPress={logout}>
                        <AntDesign name="logout" size={24} color="black" />
                    </Pressable>
                </View>
                {
                    routines.length != 0?
                    <ListRoutines />
                    :
                        <View className="flex-1 items-center justify-center">
                            <Text className="text-lg font-bold">Aun no tienes rutinas para asignar...</Text>
                            <Link asChild href={'./home/createRoutine'}>
                                <Pressable className="bg-[#1B48F9] p-2 rounded-xl">
                                    <Text className="text-white">Crea tu primera rutina</Text>
                                </Pressable>
                            </Link>
                           
                        </View>
                }
            </View>
               
        </>
    )
}