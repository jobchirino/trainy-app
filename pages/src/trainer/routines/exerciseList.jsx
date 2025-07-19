import { View, Text, Pressable } from "react-native";
import MakingRoutinesHeader from "../../../../components/makingRoutinesHeader";
import DraggableFlatList, { ScaleDecorator } from "react-native-draggable-flatlist";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { trainerRoutines } from "../../../../store/trainerRoutinesStore";
import AntDesign from '@expo/vector-icons/AntDesign';
import { Link, useLocalSearchParams, useRouter } from "expo-router";

export default function ExerciseList(){
    const { exerciseData, updateInput } = trainerRoutines()
    const { id } = useLocalSearchParams() 
    console.log(exerciseData, 'exerciseData desde la consola');
    const router = useRouter()

    const handleSaveList = () => {
        updateInput('exerciseDataFetch', exerciseData);
        router.back()
    } 

    // const data =  [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17]
    return(
        <GestureHandlerRootView>
            <View className="flex-1 pt-4">
                <Text className="text-xl mb-6 text-center">Crea un ejercicio para tu lista</Text>
                <DraggableFlatList
                    data={exerciseData}
                    keyExtractor={(item) => item.name}
                    renderItem={({ item, drag }) => (
                        <ScaleDecorator>
                            <Pressable onLongPress={drag} className="w-full bg-[#cdcdcd] p-2 rounded-lg mb-4">
                                <Text className="text-center">{item.name}</Text>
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
                    <View className="w-full py-3 absolute bottom-0 flex-row gap-4 justify-around items-center">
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