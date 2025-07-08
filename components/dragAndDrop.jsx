import { Text, View, Pressable } from "react-native";
import DraggableFlatList, { ScaleDecorator } from "react-native-draggable-flatlist";
import { useState } from "react";

export default function DragAndDrop(){
    const [data, setData] = useState([
        {exercise: 'Flexiones', repetitions: 10, series: 2},
        {exercise: 'Abdominales', repetitions: 10, series: 2},
        {exercise: 'Sentadillas', repetitions: 10, series: 2},
        {exercise: 'Estiramiento', repetitions: 10, series: 2},
        {exercise: 'Salto de cuerda', repetitions: 10, series: 2},
        {exercise: 'No me se mas', repetitions: 10, series: 2},
        {exercise: 'No me se mas x2', repetitions: 10, series: 2}
    ])
    console.log(data)
    return(
        <View className="flex-1 justify-center items-center">
            <DraggableFlatList 
                data={data}
                renderItem={({item, drag}) => (
                    <ScaleDecorator>
                        <Pressable onLongPress={drag} style={{minWidth: '80%'}} className="rounded-lg h-10 bg-blue-950 mb-6 justify-center">
                            <Text className="text-xl text-center text-white">{item.exercise}</Text>
                        </Pressable>
                    </ScaleDecorator>
                )}
                keyExtractor={item => item.exercise}
                onDragEnd={({ data }) => {
                    setData(data)
                    console.log(data)
                }}
                contentContainerStyle={{flex: 1 ,minWidth: '100%' , justifyContent: "center", alignItems: "center"}}
            />
        </View>
    )
}