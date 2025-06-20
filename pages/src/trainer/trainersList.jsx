import { ActivityIndicator, FlatList, Image, Text, TextInput, View } from "react-native";
import Constants from "expo-constants"
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import AntDesign from '@expo/vector-icons/AntDesign';
import { Pressable } from "react-native";
import useFetchTrainer from "./getTrainer";
import { useTrainerFormStore } from "../../../store/trainerFormStore";


export default function TrainerList(){
    useFetchTrainer()
    const { trainerList, loading } = useTrainerFormStore()
    // console.log(trainerList)
    return(
        <View className="flex-1" style={{paddingTop: Constants.statusBarHeight}}>
            <View className="w-full justify-center items-center pt-4 mb-10">
                <TextInput 
                    className="rounded-lg pl-3 bg-white w-5/6"
                    placeholder="Buscar"
                />
            </View>
            {
                loading?
                
                <View className="flex-1 justify-center items-center">
                    <ActivityIndicator size={30} color={"black"}/>
                </View> 
                :
                <FlatList 
                    data={trainerList}
                    renderItem={({item}) => (
                        <View className="w-44 h-44 rounded-3xl p-1 items-center gap-2 relative overflow-visible">
                            <View className="w-full h-[95%]">
                                <Image className="w-full h-full rounded-3xl" source={{uri: 'http://167.172.138.59/storage/' + item.user.profile_image}} />
                            </View>
                            <Pressable className="absolute -bottom-3 -right-3 rounded-full p-1 bg-[#F2F2F2]">
                                <AntDesign name="eyeo" size={44} color="black" />
                            </Pressable>
                            <Text className="text-center">{item.user.name}</Text>
                        </View>
                    )}
                    keyExtractor={item => item.id}
                    numColumns={2}
                    contentContainerStyle={{gap: 30 ,paddingVertical: 13, justifyContent: "center", alignItems: "center"}}
                    columnWrapperStyle={{gap: 20}}
                    centerContent
                /> 
            }

            </View>
    )
}