import { ActivityIndicator, FlatList, Image, Text, TextInput, View } from "react-native";
import Constants from "expo-constants"
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import AntDesign from '@expo/vector-icons/AntDesign';
import { Pressable } from "react-native";
import useFetchTrainer from "./getTrainer";
import { trainerListStore } from "../../../store/trainerListStore";


// const ListFooter = () => (
//     <ActivityIndicator size={30} color={"black"}/>
// )
export default function TrainerList(){
    useFetchTrainer()
    const { trainerList, loading, hasMore, updateContent, page } = trainerListStore()
    // console.log(trainerList)
    const img = require('../../../assets/myers.jpg')
    console.log(trainerList)
    console.log(page)
    const handleScroll = (event) => {
        const contentHeight  = event.nativeEvent.contentSize.height
        const contentOffsetY = event.nativeEvent.contentOffset.y
        const layoutHeight   = event.nativeEvent.layoutMeasurement.height
        if(hasMore && !loading && contentHeight - contentOffsetY <= layoutHeight + 20){
            updateContent()
            console.log('Se activó el evento del scroll')
        }
    }
    return(
        <View className="flex-1">
            <View className="w-full justify-center items-center pt-4 mb-10">
                <TextInput 
                    className="rounded-lg pl-3 bg-white w-5/6"
                    placeholder="Buscar"
                />
            </View>
            {
                loading && trainerList.length === 0?
                
                <View className="flex-1 justify-center items-center">
                    <ActivityIndicator size={30} color={"black"}/>
                </View> 
                :
                <FlatList 
                    data={trainerList}
                    renderItem={({item}) => (
                        <View className="w-44 h-44 rounded-3xl p-1 items-center gap-2 relative overflow-visible mb-14">
                            <View className="w-full h-[95%]">
                                <Image className="w-full h-full rounded-3xl" source={{uri: 'http://167.172.138.59/storage/' + item.user.profile_image}} />
                                {/* <Image className="w-full h-full rounded-3xl" source={img} /> */}
                            </View>
                            <Pressable className="absolute -bottom-3 -right-3 rounded-full p-1 bg-[#F2F2F2]">
                                <AntDesign name="eyeo" size={44} color="black" />
                            </Pressable>
                            <Text className="text-center max-w-28">{item.user.name}</Text>
                        </View>
                    )}
                    keyExtractor={item => item.id}
                    numColumns={2}
                    contentContainerStyle={{paddingVertical: 13, paddingBottom: 30, alignItems: "center"}}
                    columnWrapperStyle={{gap: 20}}
                    onScroll={handleScroll}
                    ListFooterComponent={
                        loading && hasMore? 
                        <ActivityIndicator size={30} color={"black"}/> : null
                    }
                /> 
            }

            </View>
    )
}