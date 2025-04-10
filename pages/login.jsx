import { Pressable, Text, TextInput, View } from "react-native";
import Constants from "expo-constants"
import Feather from '@expo/vector-icons/Feather';
import SimpleLineIcons from '@expo/vector-icons/SimpleLineIcons';
import AntDesign from '@expo/vector-icons/AntDesign';
import { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { axiosInstance } from "../globalAxios";

export default function Login({setToken}){
    const [logging, setLogging]   = useState(true)
    const [email, setEmail]       = useState('')
    const [password, setPassword] = useState('')

    const auth = () => {
        if(logging){
            axiosInstance.post('/api/login', {
                email: email,
                password: password,
                device_name: Constants.deviceName
            })
            .then((response) => {
                console.log(response)
                setToken(response.data.status)
                alert('exito')
            })
            .catch((error) => {
                console.log(error)
            })
        }

        // if(!logging){
        //     axiosInstance.post('/api/register', {
        //         name: '',
        //         email: email,
        //         password: password
        //     })
        //     .then((response) => {
        //         console.log(response)
        //         setToken(response.data.status)
        //         alert('exito')
        //     })
        //     .catch((error) => {
        //         console.log(error)
        //     })
        // }
    }


    return(
        <>
            <View className="flex-1 bg-gray-100">
                <View className="w-full h-16 justify-end flex-row pt-7 pr-10" 
                    style={{marginTop: Constants.statusBarHeight}}
                >
                    <Pressable>
                        <Text>skip</Text>
                    </Pressable>
                </View>
                <View className="w-full pl-3 gap-3 mb-10">
                    <Text>TrainyApp</Text>
                    <Text className="font-semibold text-3xl">Welcome Back!</Text>
                    <Text className="text-gray-500">Sing in to continue your journey.</Text>
                </View>

                <View className="gap-6">
                    <View className="w-full justify-center items-center gap-1">
                        <Text className="self-start pl-5">Email</Text>
                        <TextInput
                            className="bg-white rounded-2xl w-[90%] h-14 pl-6"
                            placeholder="Email"
                            value={email}
                            onChangeText={(text) => setEmail(text)} 
                        />
                    </View>
                    
                    <View className={`w-full justify-center items-center ${logging? '': 'gap-6'} mb-3`}>
                        <View className="w-full justify-center items-center gap-1">
                            <Text className="self-start pl-5">Password</Text>
                            <TextInput
                                className="bg-white rounded-2xl w-[90%] h-14 pl-6"
                                placeholder="Password" 
                                value={password}
                                onChangeText={(text) => setPassword(text)}
                            />
                        </View>
                        {logging?
                            <Text className="self-end pr-7 text-gray-500">Forgotten Password?</Text>
                            :
                            <View className="w-full justify-center items-center gap-1">
                                <Text className="self-start pl-5">Confirm Password</Text>
                                <TextInput
                                    className="bg-white rounded-2xl w-[90%] h-14 pl-6"
                                    placeholder="Confirm Password" 
                                />
                            </View>
                        }
                    </View>
                    
                </View>
                <View className="w-full h-56 justify-around items-center">
                    <Pressable className="w-[90%] bg-[#1B48F9] py-3 rounded-3xl" onPress={auth}>
                        <Text className="text-center text-white text-lg">{logging? 'Sing in': 'Sing Up'}</Text>
                    </Pressable>
                    <Text>or</Text>
                    <View className="flex-row gap-5">
                        <AntDesign name="apple-o" size={24} color="black" className="bg-white p-5 rounded-full"/>
                        <SimpleLineIcons name="social-google" size={24} color="black" className="bg-white p-5 rounded-full"/>
                        <Feather name="facebook" size={24} color="black" className="bg-white p-5 rounded-full"/>
                    </View>
                </View>
                <View className="flex-1 flex-row gap-2 items-end justify-center pb-6">
                    <Text className="text-gray-500">
                        {logging? "Don't have an account?" : "Do you already have an account?"}
                    </Text>
                    <Pressable onPress={() => setLogging(!logging)}>
                        <Text className="font-bold">{logging? 'Sing Up' : 'Sing in'}</Text>
                    </Pressable>
                </View>
            </View>
        </>
    )
}