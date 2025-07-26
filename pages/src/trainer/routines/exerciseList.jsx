import { View, Text, Pressable } from "react-native";
import MakingRoutinesHeader from "../../../../components/makingRoutinesHeader";
import DraggableFlatList, { ScaleDecorator } from "react-native-draggable-flatlist";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { trainerRoutines } from "../../../../store/trainerRoutinesStore";
import AntDesign from '@expo/vector-icons/AntDesign';
import { Link, useLocalSearchParams, useRouter } from "expo-router";
import { showMessage } from "react-native-flash-message";

export default function ExerciseList(){
    const { exerciseData, updateInput } = trainerRoutines()
    const { id } = useLocalSearchParams() 
    console.log(exerciseData, 'exerciseData desde la consola');
    const router = useRouter()

    const handleSaveList = () => {
        updateInput('exerciseDataFetch', exerciseData);
        router.back()
    } 
    console.log(exerciseData);
    // const data =  [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17]
    const test = () => {
        showMessage({
            message: "Funcionando",
            type: "success"  
        })
    }
    return(
        <GestureHandlerRootView>
            <View className="flex-1 pt-4">
                <Pressable className="p-2 rounded-lg bg-emerald-600 mt-4" onPress={test}>
                    <Text>Test</Text>
                </Pressable>
                <Text className="text-xl mb-6 text-center">Crea un ejercicio para tu lista</Text>
                <DraggableFlatList
                    data={exerciseData}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item, drag }) => (
                        <ScaleDecorator>
                            <Pressable onLongPress={drag} className="w-full bg-[#cdcdcd] p-2 rounded-lg mb-4 flex-row justify-between items-center">
                                <Text className="font-bold text-lg max-w-48">{item.exercise_name}</Text>
                                <View className="flex-row gap-2">
                                    <View>
                                        {
                                            item.is_to_muscle_failure?
                                                <Text className="text-sm">Hasta el fallo muscular</Text>
                                                : ''
                                        }
                                        {
                                            item.exercise_type === 'Por series y repeticiones'?
                                                <>
                                                    <Text className="text-sm">Series: {item.exercise_series}</Text>
                                                    {
                                                        item.exercise_reps?
                                                        <Text className="text-sm">Reps: {item.exercise_reps}</Text> : ''
                                                    }
                                                </> : ''
                                        }
                                        {         
                                            item.exercise_type === 'Por tiempo'?
                                                <Text className="text-sm">{item.exercise_time} {item.time_type.slice(0, 3)}</Text>
                                            : ''
                                        }
                                    </View>
                                    <View>
                                        {
                                            item.exercise_weight?
                                                <Text className="text-sm">Peso: {item.exercise_weight} {item.weight_type === 'Kilogramos'? 'Kg' : 'Lb'}</Text>
                                            : ''
                                        }
                                    </View>
                                </View>
                            </Pressable>
                        </ScaleDecorator>
                    )}
                    style={{ minWidth: '100%', height:'80%' , paddingHorizontal: 30 }}
                    // contentContainerStyle={{height: '50%'}}
                    onDragEnd={({ data }) => {
                        updateInput('exerciseData', data)
                    }}
                    ListFooterComponent={() => (
                        <Link asChild href={`(app)/${id}/exerciseList/detail`} >
                            <Pressable>
                                <View className="w-full bg-[#cdcdcd] p-2 rounded-lg gap-2 flex-row items-center">
                                    <AntDesign name="plus" size={24} color="black" />
                                    <Text>Nuevo Ejercicio</Text>
                                </View>
                            </Pressable>
                        </Link>
                    )}
                />
                {
                    exerciseData.length != 0 ?
                    <View className="w-full flex-row gap-4 justify-around items-center">
                        <Pressable className="bg-[#EC221F] p-2.5 rounded-lg">
                            <Text className="text-center text-white">Cancelar</Text>
                        </Pressable>
                        <Pressable className="bg-[#14ae5c] p-2.5 rounded-lg" onPress={handleSaveList}>
                            <Text className="text-center text-white">Guardar</Text>
                        </Pressable>
                    </View> : ''

                }
            </View>
        </GestureHandlerRootView>
    )
}