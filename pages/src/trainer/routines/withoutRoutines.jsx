import { View, Text, Pressable } from "react-native";
import Input from "../../../../components/input";
import { trainerRoutines } from "../../../../store/trainerRoutinesStore";
import { useRouter } from "expo-router";


export default function AddRoutine(){
    const router = useRouter();
    const routineName = trainerRoutines((state) => state.routineName);
    const routineDescription = trainerRoutines((state) => state.routineDescription);
    const updateInput = trainerRoutines((state) => state.updateInput);
    const updateRoutine = trainerRoutines((state) => state.updateRoutine);
    const clearInputs = trainerRoutines((state) => state.clearInputs);

    const handleNewRoutine = () => {
        updateRoutine({
            routineName: routineName,
            routineDescription: routineDescription,
            id: Date.now().toString(36) + Math.random().toString(36).substring(2),
            exercises: []
        });
        router.back()
    }

    const handleBack = () => {
        router.back();
        clearInputs();
    }

    return(     
        <View className="flex-1 items-center justify-center">
            <Text className="text-center text-xl font-bold mb-3 border-gray-300">Crea una rutina</Text>
            <View className="w-5/6 gap-4 pb-7">
                <Input
                    label={"Nombre de tu rutina"}
                    password={false}
                    state={routineName}
                    nameState={"routineName"}
                    errors={null}
                    inputMode={"text"}
                    updateInput={updateInput}
                    aditionalStyles={"border border-gray-400"}
                />
                <Input 
                    label={"Descripción de la rutina"}
                    password={false}
                    state={routineDescription}
                    nameState={"routineDescription"}
                    errors={null}
                    inputMode={"text"}
                    updateInput={updateInput}
                    aditionalStyles={"border border-gray-400"}
                />
            </View>
            <View className="flex-row justify-around gap-5">
                <Pressable className="bg-red-600 px-4 py-3 rounded-xl" onPress={handleBack}>
                    <Text className="text-white">Cancelar</Text>
                </Pressable>
                <Pressable className="bg-green-500 px-4 py-3 rounded-xl" onPress={handleNewRoutine}>
                    <Text className="text-white">Aceptar</Text>
                </Pressable>
            </View>
        </View>
    )
}