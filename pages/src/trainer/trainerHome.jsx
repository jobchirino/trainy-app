import { Modal, Pressable, ScrollView, Text, TextInput } from "react-native";
import { View } from "react-native";
import { useAuthStore } from "../../../store/authStore";
import AntDesign from '@expo/vector-icons/AntDesign';
import Input from "../../../components/input";
import { trainerRoutines } from "../../../store/trainerRoutinesStore";
import ListRoutines from "./listRoutines";
import AddRoutine from "./withoutRoutines";

export default function TrainerHome(){
    const { logout, errors } = useAuthStore()
    const { routineName, routineDescription, updateInput, makingRoutine, updateRoutine, routines } = trainerRoutines()
    const handleNewRoutine = () => {
        updateRoutine({
            routineName: routineName,
            routineDescription: routineDescription,
            id: Date.now().toString(36) + Math.random().toString(36).substring(2),
            exercises: []
        })
        updateInput('makingRoutine', false)
        
    }
    return(
        <>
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
                makingRoutine? 
                <AddRoutine
                    routineName={routineName}
                    routineDescription={routineDescription}
                    errors={errors}
                    updateInput={updateInput}
                    makingRoutine={makingRoutine}
                    handelNewRoutine={handleNewRoutine} 
                /> 
                :
                routines.length === 0?
                    <View className="flex-1 items-center justify-center">
                        <Text className="text-lg font-bold">Aun no tienes rutinas para asignar...</Text>
                        <Pressable className="bg-[#1B48F9] p-2 rounded-xl" onPress={() => updateInput('makingRoutine', true)}>
                            <Text className="text-white">Crea tu primera rutina</Text>
                        </Pressable>
                    </View>
                :
                    <ListRoutines />

            }
        </>
    )
}