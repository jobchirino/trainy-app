import { View, Text, TextInput, Pressable } from "react-native";
import { useAuthStore } from "../store/authStore";
import AntDesign from '@expo/vector-icons/AntDesign';

export default function Input({label, password, state, nameState, errors, inputMode, updateInput, aditionalStyles, readOnly, select}){
    const {
        seePassword,
        toggleSeePassword,
    } = useAuthStore()
    return(
        <View className="w-full justify-center items-center gap-2">
            <Text className="self-start pl-5">{label}</Text>
            <TextInput
                className={`bg-white outline-none rounded-xl w-[90%] h-11 pl-6 ${aditionalStyles}`}
                placeholder={label} 
                inputMode={inputMode}
                secureTextEntry={password? seePassword : false}
                value={state}
                onChangeText={(text) => updateInput(nameState, text)}
                readOnly={readOnly}
                selectTextOnFocus={select}
                // selection={{start: 2, end: 20}}
            />
            {errors? 
                <Text className="self-start pl-8 text-red-700">{ errors }</Text>
                : ''
            }
            {
                password?
                    <Pressable className="absolute right-10 top-10" onPress={toggleSeePassword}>
                        <AntDesign name="eyeo" size={24} color={seePassword? "black": 'gray'} />
                    </Pressable>
                    : ''
            }
        </View>
    )
}