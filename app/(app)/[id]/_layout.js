import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { View } from "react-native";
import MakingRoutinesHeader from "../../../components/makingRoutinesHeader";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { trainerRoutines } from "../../../store/trainerRoutinesStore";
import FlashMessage from "react-native-flash-message";



export default function DetailLayout(){
    const { routines } = trainerRoutines()
    const insets = useSafeAreaInsets()
    const { id } = useLocalSearchParams()
    const basicRoutineDetail = routines.filter((routine) => routine.id === id)
    console.log('layout renderizandose')
    const router = useRouter()
    const handleBack = () => {
        router.back()
    }

    return(
        <>
        <View className="flex-1" style={{paddingTop: insets.top}}>
            <MakingRoutinesHeader 
                name={basicRoutineDetail[0].routineName} 
                handleBack={handleBack}
            />
            <Stack 
                screenOptions={{
                    headerShown: false
                }}
            />
        </View>
        {/* <FlashMessage position="top" hideStatusBar style={{height: 60}} duration={3850}/> */}
        </>
    )
}