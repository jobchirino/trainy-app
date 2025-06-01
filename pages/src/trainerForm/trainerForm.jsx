import { Image, Text, TextInput, View, ActivityIndicator } from "react-native";
import Constants from "expo-constants"
import * as ImagePicker from "expo-image-picker"
import { Pressable } from "react-native";
import { useTrainerFormStore } from "../../../store/trainerFormStore";
import { useAuthStore } from "../../../store/authStore";
import AsyncStorage from "@react-native-async-storage/async-storage";
import AntDesign from '@expo/vector-icons/AntDesign';
import trainerFormService from "./trainerFormService";
import AuthHeader from "../../../components/authHeader";

export default function TrainerForm(){    
    const {
        idNumber,
        address,
        gymName,
        certificationImg,
        
        uploadImage,
        updateInput,
        clearInputs
    } = useTrainerFormStore()
    
    const {
        loading,
        errors,
        updateDataUser,
        updateToken, 
        updateLoggin
    } = useAuthStore()
    
    // const logOut = async () => {
    //     await AsyncStorage.removeItem('token')
    //     updateLoggin(true)
    //     updateToken(false)
    //     updateDataUser('')
    // }
    const pickImages = async () => {
       let result = await ImagePicker.launchImageLibraryAsync({
           mediaTypes: ['images'],
           aspect: [4, 3],
           quality: 1
       })

       console.log(result)
       if(!result.canceled){
           uploadImage({
                uri: result.assets[0].uri,
                name: result.assets[0].fileName,
                type: result.assets[0].mimeType
           })
           console.log(certificationImg)
       }
    }
    'file:///data/user/0/host.exp.exponent/cache/ExperienceData/%2540anonymous%252Ftrainy-app-13d2e531-dc1b-45de-b565-ce4e7946d65d/ImagePicker/aa93d294-f4c1-4a73-a08d-a84f247e2db7.png'

    const { sendData } = trainerFormService(idNumber, address, certificationImg, gymName)
    const handleData = () => {
        sendData()
        clearInputs()
    }
    return(
        <>
            {
                loading? 
                <View className="flex-1 justify-center items-center">
                    <ActivityIndicator size={30} color={"black"}/>
                </View> :

                <View style={{marginTop: Constants.statusBarHeight}} className="pt-4">
                    <AuthHeader />
                    <View className="w-full items-center gap-5">
                        <View className="w-full justify-center items-center gap-4">
                            <Text className="self-start pl-5">Cedula de identidad</Text>
                            <TextInput
                                className="bg-white outline-none rounded-xl w-[90%] h-11 pl-6"
                                placeholder="10000000" 
                                inputMode="numeric"
                                value={idNumber}
                                onChangeText={(text) => updateInput('idNumber', text)}
                            />
                            {errors.id_number? 
                                <Text className="self-start pl-8 text-red-700">{ errors.id_number }</Text>
                                : ''
                            }
                        </View>
                        <View className="w-full justify-center items-center gap-4">
                            <Text className="self-start pl-5">Dirección</Text>
                            <TextInput
                                className="bg-white outline-none rounded-xl w-[90%] h-11 pl-6"
                                placeholder="Dirección" 
                                value={address}
                                onChangeText={(text) => updateInput('address', text)}
                            />
                            {errors.address? 
                                <Text className="self-start pl-8 text-red-700">{ errors.address }</Text>
                                : ''
                            }
                        </View>
                        <View className="w-full justify-center items-center gap-4">
                            <Text className="self-start pl-5">Gimnasio en el que trabajas</Text>
                            <TextInput
                                className="bg-white outline-none rounded-xl w-[90%] h-11 pl-6"
                                placeholder="Nombre del gimnasio" 
                                value={gymName}
                                onChangeText={(text) => updateInput('gymName', text)}
                            />
                            {errors.gym_name? 
                                <Text className="self-start pl-8 text-red-700">{ errors.gym_name }</Text>
                                : ''
                            }
                        </View>
                        <View className="w-full justify-center items-center gap-4">
                            <Text className="self-start pl-5">Adjunta tus certificaciones</Text>
                            <View className="flex-row w-full pl-8">
                                {
                                    certificationImg? <Image source={{uri: certificationImg.uri}} style={{width: 70, height: 100}}/>
                                    : 
                                    <Pressable className="p-2 bg-slate-600 rounded-xl items-center flex-row gap-2" onPress={pickImages}>
                                        <Text className="text-white">Subir</Text>
                                        <AntDesign name="upload" size={24} color="white" />
                                    </Pressable>
                                }
                            </View>
                            {errors.certification? 
                                <Text className="self-start pl-8 text-red-700">{ errors.certification }</Text>
                                : ''
                            }
                        </View>
                        <View className="w-full justify-center items-center">
                            <Pressable className="w-[90%] bg-[#1B48F9] py-3 rounded-3xl">
                                <Text className="text-white text-center" onPress={handleData}>Completar registro</Text>
                            </Pressable>
                        </View>
                        {/* <View>
                            <Pressable className="bg-slate-500 p-2 rounded-xl" onPress={logOut}>
                                <Text>Log out</Text>
                            </Pressable>
                        </View> */}
                    </View>
                </View>
            }
        </>
    )
}