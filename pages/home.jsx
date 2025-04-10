import { useState } from "react";
import { Pressable, Text, View } from "react-native";

export default function HomeScreen({setToken}){
    const logOut = () => {
        setToken(null)
    }
    
    return(
        <View className="flex-1 justify-center items-center gap-2">
            <Text className="text-3xl">Home</Text>
            <Pressable className="bg-slate-500 p-2 rounded-xl" onPress={logOut}>
                <Text>Log out</Text>
            </Pressable>
        </View>
    )
}