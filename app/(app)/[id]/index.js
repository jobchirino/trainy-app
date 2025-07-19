import { FlatList, Pressable, Text } from "react-native";
import { View } from "react-native";
import { trainerRoutines } from "../../../store/trainerRoutinesStore";
import { Link, useLocalSearchParams } from "expo-router";


export default function RoutineDetail(){
    const { routines } = trainerRoutines()
    const { id } = useLocalSearchParams()
    const exerciseDataFetch = trainerRoutines(state => state.exerciseDataFetch)
    const basicRoutineDetail = routines.filter((routine) => routine.id === id)
    


    return(
        <>
            {
                exerciseDataFetch.length > 0?
                    <View className="flex-1 items-center pt-10">
                        <FlatList
                            data={exerciseDataFetch}
                            keyExtractor={(item) => item.name}
                            renderItem={({ item }) => (
                                    <Pressable className="w-full bg-[#cdcdcd] p-2 rounded-lg mb-4">
                                        <Text className="text-center">{item.name}</Text>
                                    </Pressable>
                            )}
                            style={{ minWidth: '100%', height:'80%' , paddingHorizontal: 30 }}
                            // contentContainerStyle={{height: '50%'}}
                            // onDragEnd={({ data }) => {
                            //     updateInput('data', data)
                            // }}
                            // ListFooterComponent={() => (
                            //     <Link asChild href={`(app)/${id}/exerciseList/detail`} >
                            //         <Pressable>
                            //             <View className="w-full bg-[#cdcdcd] p-2 rounded-lg gap-2 flex-row items-center">
                            //                 <AntDesign name="plus" size={24} color="black" />
                            //                 <Text>Nuevo Ejercicio</Text>
                            //             </View>
                            //         </Pressable>
                            //     </Link>
                            // )}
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
                                <Pressable className="bg-[#1B48F9] px-2 py-3 rounded-lg">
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
        </>
    )
}