import { View, Text, Pressable } from "react-native";
import Input from "../../../components/input";


export default function AddRoutine({routineName, routineDescription, errors, updateInput, handelNewRoutine}){
    return(     
        <View className="w-full items-center pt-40">
            <Text className="text-center text-xl font-bold mb-3 border-gray-300">Crea una rutina</Text>
            <View className="w-5/6 gap-4 pb-7">
                <Input 
                    label={"Nombre de tu rutina"}
                    password={false}
                    state={routineName}
                    nameState={"routineName"}
                    errors={errors.routine_name}
                    inputMode={"text"}
                    updateInput={updateInput}
                    aditionalStyles={"border border-gray-400"}
                />
                <Input 
                    label={"Descripción de la rutina"}
                    password={false}
                    state={routineDescription}
                    nameState={"routineDescription"}
                    errors={errors.routine_description}
                    inputMode={"text"}
                    updateInput={updateInput}
                    aditionalStyles={"border border-gray-400"}
                />
            </View>
            <View className="flex-row justify-around gap-5">
                <Pressable className="bg-red-600 px-4 py-3 rounded-xl" onPress={() => updateInput('makingRoutine', false)}>
                    <Text className="text-white">Cancelar</Text>
                </Pressable>
                <Pressable className="bg-green-500 px-4 py-3 rounded-xl" onPress={handelNewRoutine}>
                    <Text className="text-white">Aceptar</Text>
                </Pressable>
            </View>
        </View>
    )
}