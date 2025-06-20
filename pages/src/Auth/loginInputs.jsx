import { View, ScrollView, Text, Pressable, Image} from "react-native"
import { AdvancedCheckbox } from "react-native-advanced-checkbox";
import { useAuthStore } from "../../../store/authStore";
import Input from "../../../components/input";
import Entypo from '@expo/vector-icons/Entypo';
import * as ImagePicker from "expo-image-picker";
import AntDesign from '@expo/vector-icons/AntDesign';


export default function LoginInputs() {
    const { 
        logging,  
        name, 
        email, 
        password, 
        confirmPassword,
        isAthlete,
        isNutritionist,
        isTrainer, 
        profileImage,
        errors,
        updateInput,
    } = useAuthStore()

    const pickImages = async () => {
       let result = await ImagePicker.launchImageLibraryAsync({
           mediaTypes: ['images'],
           aspect: [4, 3],
           quality: 1
       })

       console.log(result)
       if(!result.canceled){
           updateInput('profileImage', {
                uri: result.assets[0].uri,
                name: result.assets[0].fileName,
                type: result.assets[0].mimeType
           })
           console.log(profileImage)
       }
    }
    return(
        <ScrollView style={{maxHeight: logging? 220 : 500}} contentContainerStyle={{gap: 10}}> 
            {
                logging? '':
                <>
                    <View className="items-center w-full">
                        {
                            profileImage?
                            <View>
                                <Image className="rounded-full" style={{width: 120, height: 120}} source={{uri: profileImage.uri}}/>
                                <Pressable onPress={pickImages} className="absolute bottom-0 right-0 bg-slate-900 rounded-full p-1">
                                    <AntDesign name="plus" size={24} color="white" />
                                </Pressable>
                            </View> : 
                            <Pressable className="bg-[#E6E8EA] rounded-full p-5" onPress={pickImages}>
                                <Entypo name="camera" size={70} color="#878E91" />
                            </Pressable>
                        }
                        {errors.profile_image? 
                            <Text className="w-full self-start text-center text-red-700">{ errors.profile_image }</Text>
                            : ''
                        }
                    </View>
                    <Input 
                        label={"Nombre"}
                        password={false}
                        state={name}
                        nameState={'name'}
                        errors={errors.name}
                        inputMode={'text'}
                        updateInput={updateInput}
                    />
                </>
            }
            <Input 
                label={"Correo electronico"}
                password={false}
                state={email}
                nameState={'email'}
                errors={errors.email}
                inputMode={'email'}
                updateInput={updateInput}
            />
                    
            <View className={`w-full ${logging? '': 'gap-4'}`}>
                <Input 
                    label={"Contraseña"}
                    password={true}
                    state={password}
                    nameState={'password'}
                    errors={errors.password}
                    inputMode={'text'}
                    updateInput={updateInput}
                />
                {logging?
                    <Pressable className="self-end pr-7 pt-2 text-gray-500"><Text>Olvidaste tu contraseña?</Text></Pressable>
                    :
                    <>
                    <Input 
                        label={"Confirmar contraseña"}
                        password={true}
                        state={confirmPassword}
                        nameState={'confirmPassword'}
                        errors={errors.password_confirmation}
                        inputMode={'text'}
                        updateInput={updateInput}

                    />
                    <View className="w-full justify-center items-center">
                        <Text>Selecciona como te desempeñas:</Text>
                        <View className="flex-row gap-2">
                            <AdvancedCheckbox 
                                label="Atleta"
                                value={isAthlete}
                                onValueChange={() => updateInput('isAthlete', !isAthlete)}
                                disabled={isNutritionist || isTrainer}
                            />
                            <AdvancedCheckbox 
                                label="Nutricionista"
                                value={isNutritionist}
                                onValueChange={() => updateInput('isNutritionist', !isNutritionist)}
                                disabled={isAthlete}
                            />
                            <AdvancedCheckbox 
                                label="Entrenador"
                                value={isTrainer}
                                onValueChange={() => updateInput('isTrainer', !isTrainer)}
                                disabled={isAthlete}
                            />
                        </View>
                        {errors.is_athlete? 
                            <Text className="self-start pl-8 text-red-700">{ errors.is_athlete }</Text>
                            : ''
                        }
                    </View>
                    </>
                }
            </View>
        </ScrollView>
    )
}