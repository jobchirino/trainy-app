import { ActivityIndicator, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import Constants from "expo-constants"
import Feather from '@expo/vector-icons/Feather';
import SimpleLineIcons from '@expo/vector-icons/SimpleLineIcons';
import AntDesign from '@expo/vector-icons/AntDesign';
import { useAuthStore } from "../../../store/authStore";
import logingFetching from "./authService";

export default function Login(){
    const { 
        logging, 
        toggleLogging,
        loading, 
        name, 
        email, 
        password, 
        confirmPassword, 
        seePassword,
        errors,
        updateInput,
        toggleSeePassword
    } = useAuthStore()

    const { auth } = logingFetching(name, email, password, confirmPassword)

    const handleAuth = () => {
        auth()
    }

    return(
        <>
        {
            loading? 
            <View className="flex-1 justify-center items-center">
                <ActivityIndicator size={30} color={"black"}/>
            </View>
    
            :

            <View style={{marginTop: Constants.statusBarHeight}} className="flex-1 bg-gray-100 pt-3">
                {/* <View className="w-full h-16 justify-end flex-row pt-7 pr-10" 
                    style={{marginTop: Constants.statusBarHeight}}
                >
                    <Pressable>
                        <Text>skip</Text>
                    </Pressable>
                </View> */}
                <View className="w-full pl-3 gap-3 mb-6">
                    <Text>TrainyApp</Text>
                    <Text className="font-semibold text-3xl">Bienvenido de vuelta!</Text>
                    <Text className="text-gray-500">Inicia sesión para continuar tu viaje.</Text>
                </View>
                
                <ScrollView contentContainerStyle={{gap: 15, marginBottom: -100}}>
                    {
                        logging? '':
                        <View className="w-full justify-center items-center gap-1">
                            <Text className="self-start pl-5">Nombre</Text>
                            <TextInput
                                className="bg-white outline-none rounded-2xl w-[90%] h-14 pl-6"
                                placeholder="Nombre" 
                                value={name}
                                onChangeText={(text) => updateInput('name', text)}
                            />
                            {errors.name? 
                                <Text className="self-start pl-10 text-red-700">{ errors.name }</Text>
                                : ''
                            }
                        </View>
                    }
                    <View className="w-full justify-center items-center gap-1">
                        <Text className="self-start pl-5">Correo electronico</Text>
                        <TextInput
                            className={`bg-white outline-none rounded-2xl w-[90%] h-14 pl-6`}
                            placeholder="Correo"
                            inputMode="email"
                            value={email}
                            onChangeText={(text) => updateInput('email', text)} 
                        />
                        {errors.email? 
                            <Text className="self-start pl-10 text-red-700">{ errors.email }</Text>
                            : ''
                        }
                    </View>
                    
                    <View className={`w-full ${logging? '': 'gap-6'}`}>
                        <View className="w-full justify-center items-center gap-1">
                            <Text className="self-start pl-5">Contraseña</Text>
                            <TextInput
                                className="bg-white outline-none rounded-2xl w-[90%] h-14 pl-6"
                                placeholder="Contraseña" 
                                secureTextEntry={seePassword}
                                value={password}
                                onChangeText={(text) => updateInput('password', text)}
                            />
                            {errors.email? 
                                <Text className="self-start pl-10 text-red-700">{ errors.email }</Text>
                                : ''
                            }

                            <Pressable className="absolute right-10 top-10" onPress={toggleSeePassword}>
                                <AntDesign name="eyeo" size={24} color={seePassword? "black": 'gray'} />
                            </Pressable>

                        </View>
                        {logging?
                            <Pressable className="self-end pr-7 text-gray-500"><Text>Olvidaste tu contraseña?</Text></Pressable>
                            :
                            <View className="w-full justify-center items-center gap-1">
                                <Text className="self-start pl-5">Confirmar contraseña</Text>
                                <TextInput
                                    className={`bg-white outline-none rounded-2xl w-[90%] h-14 pl-6 ${password == confirmPassword?'':  'border border-red-600'}`}
                                    placeholder="Confirmar contraseña"
                                    secureTextEntry={seePassword}
                                    value={confirmPassword}
                                    onChangeText={(text) => updateInput('confirmPassword', text)}
                                />
                            </View>
                        }
                    </View>
                </ScrollView>
                
                <View className="w-full h-56 justify-around items-center">
                    <Pressable className="w-[90%] bg-[#1B48F9] disabled:bg-gray-600 py-3 rounded-3xl" onPress={handleAuth}>
                        <Text className="text-center text-white text-lg">{logging? 'Iniciar sesión': 'Registrarse'}</Text>
                    </Pressable>
                    <Text>o</Text>
                    <View className="flex-row gap-5">
                        <AntDesign name="apple-o" size={24} color="black" className="bg-white p-5 rounded-full"/>
                        <SimpleLineIcons name="social-google" size={24} color="black" className="bg-white p-5 rounded-full"/>
                        <Feather name="facebook" size={24} color="black" className="bg-white p-5 rounded-full"/>
                    </View>
                </View>
                <View className="flex-1 flex-row gap-2 items-end justify-center">
                    <Text className="text-gray-500 text-xl">
                        {logging? "¿No tienes una cuenta?" : "¿Ya tienes una cuenta?"}
                    </Text>
                    <Pressable onPress={toggleLogging}>
                        <Text className="font-bold text-xl">{logging? 'Registrarse' : 'Iniciar sesión'}</Text>
                    </Pressable>
                </View>
            </View>
        }
        </>
    )
}