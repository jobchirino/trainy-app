import { ActivityIndicator, FlatList, Text, TextInput, View } from "react-native";
import Constants from "expo-constants"
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import AntDesign from '@expo/vector-icons/AntDesign';
import { Pressable } from "react-native";
import useFetchTrainer from "./getTrainer";
import { useTrainerFormStore } from "../../../store/trainerFormStore";


export default function TrainerList(){
    useFetchTrainer()
    const { trainerList } = useTrainerFormStore()
    console.log(trainerList)
    return(
        <View className="flex-1 bg-slate-400" style={{paddingTop: Constants.statusBarHeight}}>
            <View className="w-full justify-center items-center pt-4 mb-10">
                <TextInput 
                    className="rounded-lg pl-3 bg-white w-5/6"
                    placeholder="Buscar"
                />
            </View>
            {
                trainerList?
                <FlatList 
                    data={trainerList}
                    renderItem={({item}) => (
                        <View className="w-44 bg-white h-44 rounded-3xl p-1 items-center gap-1 relative overflow-visible">
                            <Text className="text-center">{item.user.name}</Text>
                            <MaterialCommunityIcons name="account" size={100} color="black" />
                            <Pressable className="absolute -bottom-7 right-0 bg-slate-400 rounded-full p-2">
                                <AntDesign name="eyeo" size={44} color="white" />
                            </Pressable>
                        </View>
                    )}
                    keyExtractor={item => item.id}
                    numColumns={2}
                    contentContainerStyle={{gap: 20 ,paddingVertical: 13, justifyContent: "center", alignItems: "center"}}
                    columnWrapperStyle={{gap: 20}}
                    centerContent
                /> :

                <View className="flex-1 justify-center items-center">
                    <ActivityIndicator size={30} color={"black"}/>
                </View> 

            }

            </View>
    )
}