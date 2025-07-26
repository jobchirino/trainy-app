import { Text, View , FlatList, Pressable } from "react-native";
import { trainerRoutines } from "../../../../store/trainerRoutinesStore";
import AntDesign from '@expo/vector-icons/AntDesign';
import { Link } from "expo-router";
import { showMessage } from "react-native-flash-message";
                                   


export default function ListRoutines(){
    const { routines, updateInput } = trainerRoutines()
    const test = () => {
        showMessage({
            message: "Funciona",
            type: "success"
        })
    }

    return(
        <View className="flex-1">
            <FlatList
                data={routines}
                contentContainerStyle={{minWidth: '100%' ,gap: 30, paddingHorizontal: 20, paddingVertical: 30}}
                renderItem={({item}) => (
                    <Link href={`../${item.id}`} asChild>
                        <Pressable>
                            {({pressed}) => 
                                <View className="gap-5 p-2 rounded-xl" style={{backgroundColor: pressed? '#E0E0E0': 'white'}}>
                                    <Text className="text-2xl font-extrabold">{item.routineName}</Text>
                                    <Text className="font-light">{item.routineDescription}</Text>
                                </View>
                            }
                        </Pressable>
                    </Link>
                )} 
                keyExtractor={(item, index) => index}
            />
            <Link asChild href={'./home/createRoutine'}>
                <Pressable className="absolute bottom-4 right-4 rounded-full bg-[#1B48F9] p-3">
                    <AntDesign name="plus" size={30} color="white" />
                </Pressable>
            </Link>
            <Pressable onPress={test}><Text>Test</Text></Pressable>
        </View>
    )
}