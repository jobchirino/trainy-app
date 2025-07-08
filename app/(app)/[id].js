import { Pressable, Text } from "react-native";
import { View } from "react-native";
import { trainerRoutines } from "../../store/trainerRoutinesStore";
import { useLocalSearchParams, useRouter } from "expo-router";
import Ionicons from '@expo/vector-icons/Ionicons';
import { useSafeAreaInsets } from "react-native-safe-area-context";


export default function RoutineDetail(){
    const { id } = useLocalSearchParams()
    const insets = useSafeAreaInsets()
    const { routines } = trainerRoutines()
    const routineDetail = routines.filter((routine) => routine.id === id)
    const router = useRouter()
    const handleBack = () => {
        router.back()
    }
    
    console.log(routineDetail)
    return(
        <View className="flex-1" style={{paddingTop: insets.top}}>
            <Pressable className="absolute top-14 left-4" onPress={handleBack}>
                <Ionicons name="arrow-back-outline" size={34} color="black" />
            </Pressable>
            <View className="justify-center items-center pt-8">
                <Text className="text-2xl font-bold">{routineDetail[0].routineName}</Text>
            </View>
            <View className="flex-1 justify-center items-center">
                <Text>Aún no hay ejercicios en esta rutina</Text>
            </View>
        </View>
    )
}