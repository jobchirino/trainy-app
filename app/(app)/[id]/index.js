import { FlatList, Pressable, Text } from "react-native";
import { View } from "react-native";
import { trainerRoutines } from "../../../store/trainerRoutinesStore";
import { Link, useLocalSearchParams } from "expo-router";
import FlashMessage, { showMessage } from "react-native-flash-message";


export default function RoutineDetail(){
    const { routines } = trainerRoutines()
    const { id } = useLocalSearchParams()
    const exerciseDataFetch = trainerRoutines(state => state.exerciseDataFetch)
    const basicRoutineDetail = routines.filter((routine) => routine.id === id)
    const show = () => {
        showMessage({
            message: 'funciona',
            type: 'success'
        })
    }

    const handleScroll = (event) => {
        const ch = event.nativeEvent
    }



    return(
        <>
            {
                exerciseDataFetch.length > 0?
                    <View className="flex-1 items-center pt-10">
                        <FlatList
                            data={exerciseDataFetch}
                            scrollEventThrottle={400}
                            keyExtractor={(item) => item.id}
                            renderItem={({ item }) => (
                                    <View className="w-full min-h-14 bg-[#cdcdcd] p-2 rounded-lg mb-4 flex-row justify-between items-center">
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
                                    </View>
                            )}
                            style={{ minWidth: '100%', height:'80%' , paddingHorizontal: 30 }}
                        />
                        <Link asChild href={'./exerciseList'}>
                            <Pressable className="absolute bottom-10 right-4 bg-slate-300 p-2 rounded-md">
                                <Text>Editar</Text>
                            </Pressable>
                        </Link>
                    </View>
                    :
                    <View className="flex-1 items-center">
                        <View className="w-full justify-center h-2/6 items-center gap-1">
                            <Text className="text-lg font-bold">Aún no hay ejercicios en esta rutina</Text>
                            <Link asChild href={'./exerciseList'}>
                                <Pressable onPress={show} className="bg-[#1B48F9] px-2 py-3 rounded-lg">
                                    <Text className="text-white text-center">Crear lista de ejercicios</Text>
                                </Pressable>
                            </Link>
                        </View>
                        <View className="w-full h-1/6 justify-center items-center">
                            <Text className="text-lg font-bold">Descripción de la rutina</Text>
                            <Text className="text-center">{basicRoutineDetail[0].routineDescription}</Text>
                        </View>
                    </View>       
            }
            <FlashMessage position="top" style={{height: 60}} duration={3850}/>     
        </>
    )
}