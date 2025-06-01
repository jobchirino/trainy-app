import { View, ScrollView, Text, Pressable, TextInput } from "react-native"
import { AdvancedCheckbox } from "react-native-advanced-checkbox";
import { useAuthStore } from "../../../store/authStore";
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
        seePassword,
        errors,
        updateInput,
        toggleSeePassword,
    } = useAuthStore()
    return(
        <ScrollView contentContainerStyle={{gap: 10, marginBottom: 20}}> 
            {
                logging? '':
                <View className="w-full justify-center items-center gap-2">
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
            <View className="w-full justify-center items-center gap-2" >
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
                <View className="w-full justify-center items-center gap-2">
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
                    <Pressable className="absolute right-10 top-10" onPress={toggleSeePassword}>
                        <AntDesign name="eyeo" size={24} color={seePassword? "black": 'gray'} />
                    </Pressable>
                </View>
                {logging?
                    <Pressable className="self-end pr-7 text-gray-500"><Text>Olvidaste tu contraseña?</Text></Pressable>
                    :
                    <>
                    <View behavior={'padding'} className="w-full justify-center items-center gap-2">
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
    )
}