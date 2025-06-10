import { View, ScrollView, Text, Pressable} from "react-native"
import { AdvancedCheckbox } from "react-native-advanced-checkbox";
import { useAuthStore } from "../../../store/authStore";
import Input from "../../../components/input";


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
        errors,
        updateInput,
    } = useAuthStore()
    return(
        <ScrollView contentContainerStyle={{gap: 10, marginBottom: 20}}> 
            {
                logging? '':
                <Input 
                    label={"Nombre"}
                    password={false}
                    state={name}
                    nameState={'name'}
                    errors={errors.name}
                    inputMode={'text'}
                    updateInput={updateInput}
                />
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