import { FlatList } from "react-native"
import { Modal, Pressable, Text, View } from "react-native"
import AntDesign from '@expo/vector-icons/AntDesign';


export default function SelectModal({label, updateModal, state, modal, data, updateInput, error, modalName, stateName}){
    const renderItem = ({item}) => {
        const handleCategorie = () => {
            updateModal(modalName ,false)
            updateInput(stateName, item)
            updateInput('errors', {})
        }
        return(
            <View className="w-full py-3 border-white">
                <Pressable onPress={handleCategorie} className="w-full"><Text className="w-full text-xl pl-7">{ item.label }</Text></Pressable>
            </View>
        )
        }
    return(
        <View className="w-full justify-center items-center gap-2">
            <Text className="self-start pl-5">{label}</Text>
            <Pressable onPress={() => updateModal(modalName ,true)} className="w-[90%] bg-white h-11 rounded-xl pl-6 flex-row items-center gap-14">
                <Text className="w-3/4">{state? state.label: `Selecciona tu ${label}`}</Text>
                <AntDesign name="caretdown" size={15} color="black"/>
            </Pressable>
            <Modal transparent visible={modal} animationType="fade">
                <Pressable onPress={() => updateModal(modalName, false)} style={{backgroundColor: 'rgba(0, 0, 0, 0.5)'}} className="w-full h-full justify-center items-center">
                    <Pressable onPress={null} className="w-9/12 bg-white justify-center items-center rounded-xl">
                        <Text className="text-xl font-bold py-4 text-center">{`Selecciona tu ${label}`}</Text>
                        <FlatList 
                            data={data}
                            renderItem={renderItem}
                            className="w-full"
                        />
                    </Pressable>

                </Pressable>
            </Modal>
            {error? 
                <Text className="self-start pl-8 text-red-700">{ error }</Text>
                : ''
            }
        </View>
    )
}