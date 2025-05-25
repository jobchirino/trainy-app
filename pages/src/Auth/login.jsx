import { ActivityIndicator, Pressable, ScrollView, Text, TextInput, View, KeyboardAvoidingView, KeyboardAvoidingViewBase } from "react-native";
import Constants from "expo-constants"
import Feather from '@expo/vector-icons/Feather';
import SimpleLineIcons from '@expo/vector-icons/SimpleLineIcons';
import AntDesign from '@expo/vector-icons/AntDesign';
import { useAuthStore } from "../../../store/authStore";
import logingFetching from "./authService";
import { showMessage } from "react-native-flash-message";
import { Platform } from "react-native";
import { AdvancedCheckbox } from "react-native-advanced-checkbox";

export default function Login(){
    const { 
        logging, 
        toggleLogging,
        loading, 
        name, 
        email, 
        password, 
        confirmPassword,
        isAthlete,
        isNutritionist,
        isTrainer, 
        seePassword,
        errors,
        updateInput,
        toggleSeePassword,
        clearInputs
    } = useAuthStore()

    const { auth } = logingFetching(name, email, password, confirmPassword, isAthlete, isNutritionist, isTrainer)

    const handleAuth = () => {
        auth()
    }

    const handleToggleLogging = () => {
        toggleLogging()
        clearInputs()
    }

    return(
        <>
        {
            loading? 
            <View className="flex-1 justify-center items-center">
                <ActivityIndicator size={30} color={"black"}/>
            </View>
    
            :

            <KeyboardAvoidingView style={{marginTop: Constants.statusBarHeight}} className="pt-4">
                {/* <View className="w-full h-16 justify-end flex-row pt-7 pr-10" 
                    style={{marginTop: Constants.statusBarHeight}}
                >
                    <Pressable>
                        <Text>skip</Text>
                    </Pressable>
                </View> */}
                <View className="w-full pl-3 gap-1 mb-4">
                    <Text>TrainyApp</Text>
                    <Text className="font-semibold text-3xl">Bienvenido de vuelta!</Text>
                    <Text className="text-gray-500">Inicia sesión para continuar tu viaje.</Text>
                </View>
                
                <ScrollView contentContainerStyle={{gap: 10, marginBottom: 20}}> 
                    {
                        logging? '':
                        <View className="w-full justify-center items-center gap-1">
                            <Text className="self-start pl-5">Nombre</Text>
                            <TextInput
                                className="bg-white outline-none rounded-xl w-[90%] h-11 pl-6"
                                placeholder="Nombre" 
                                value={name}
                                onChangeText={(text) => updateInput('name', text)}
                            />
                            {errors.name? 
                                <Text className="self-start pl-8 text-red-700">{ errors.name }</Text>
                                : ''
                            }
                        </View>
                    }
                    <View className="w-full justify-center items-center gap-1" >
                        <Text className="self-start pl-5">Correo electronico</Text>
                        <TextInput
                            className={`bg-white outline-none rounded-xl w-[90%] h-11 pl-6`}
                            placeholder="Correo"
                            inputMode="email"
                            value={email}
                            onChangeText={(text) => updateInput('email', text)} 
                        />
                        {errors.email? 
                            <Text className="self-start pl-8 text-red-700">{ errors.email }</Text>
                            : ''
                        }
                    </View>
                    
                    <View className={`w-full ${logging? '': 'gap-4'}`}>
                        <View className="w-full justify-center items-center gap-1">
                            <Text className="self-start pl-5">Contraseña</Text>
                            <TextInput
                                className="bg-white outline-none rounded-xl w-[90%] h-11 pl-6"
                                placeholder="Contraseña" 
                                secureTextEntry={seePassword}
                                value={password}
                                onChangeText={(text) => updateInput('password', text)}
                            />
                            {errors.password? 
                                <Text className="self-start pl-8 text-red-700">{ errors.password }</Text>
                                : ''
                            }

                            <Pressable className="absolute right-10 top-8" onPress={toggleSeePassword}>
                                <AntDesign name="eyeo" size={24} color={seePassword? "black": 'gray'} />
                            </Pressable>

                        </View>
                        {logging?
                            <Pressable className="self-end pr-7 text-gray-500"><Text>Olvidaste tu contraseña?</Text></Pressable>
                            :
                            <>
                            <View behavior={'padding'} className="w-full justify-center items-center gap-1">
                                <Text className="self-start pl-5">Confirmar contraseña</Text>
                                <TextInput
                                    className={`bg-white outline-none rounded-xl w-[90%] h-11 pl-6 ${password == confirmPassword?'':  'border border-red-600'}`}
                                    placeholder="Confirmar contraseña"
                                    secureTextEntry={seePassword}
                                    value={confirmPassword}
                                    onChangeText={(text) => updateInput('confirmPassword', text)}
                                />
                                {errors.password_confirmation? 
                                    <Text className="self-start pl-8 text-red-700">{ errors.password_confirmation }</Text>
                                    : ''
                                }
                            </View>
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
                
                <View className="w-full gap-2 items-center mb-7">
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
                <View className="flex-row gap-2 items-end justify-center">
                    <Text className="text-gray-500 text-xl">
                        {logging? "¿No tienes una cuenta?" : "¿Ya tienes una cuenta?"}
                    </Text>
                    <Pressable onPress={handleToggleLogging}>
                        <Text className="font-bold text-xl">{logging? 'Registrarse' : 'Iniciar sesión'}</Text>
                    </Pressable>
                </View>
            </KeyboardAvoidingView>
        }
        </>
    )
}