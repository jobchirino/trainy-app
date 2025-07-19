import { Text, Pressable } from "react-native";
import DraggableFlatList, { ScaleDecorator } from "react-native-draggable-flatlist";

export default function DragAndDrop({data, updateData}){
    return(
        <DraggableFlatList 
            data={data}
            renderItem={({item, drag}) => (
                <ScaleDecorator>
                    <Pressable onLongPress={drag} style={{minWidth: '80%'}} className="rounded-lg h-10 bg-blue-950 mb-6 justify-center">
                        <Text className="text-xl text-center text-white">{item.exercise}</Text>
                    </Pressable>
                </ScaleDecorator>
            )}
            keyExtractor={item => item}
            onDragEnd={({ data }) => {
                updateData(data)
                console.log(data)
            }}
            contentContainerStyle={{minWidth: '100%' , justifyContent: "center", alignItems: "center"}}
        />
    )
}