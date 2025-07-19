import { Pressable, Text, View } from "react-native";
import Ionicons from '@expo/vector-icons/Ionicons';


export default function MakingRoutinesHeader({name, handleBack}) {
    return (
        <>
            <Pressable className="absolute top-14 left-4" onPress={handleBack}>
                <Ionicons name="arrow-back-outline" size={34} color="black" />
            </Pressable>
            <View className="justify-center items-center pt-8">
                <Text className="text-2xl font-bold">{name}</Text>
            </View>
        </>
    );
}   