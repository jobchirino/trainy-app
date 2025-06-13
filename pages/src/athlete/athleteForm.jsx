import { View,Text, ActivityIndicator, Image, Pressable} from "react-native"
import AuthHeader from "../../../components/authHeader"
import Input from "../../../components/input"
import Constants from "expo-constants"
import { useAthleteFormStore } from "../../../store/athleteFormStore"
import { useAuthStore } from "../../../store/authStore"
import { Picker } from "@react-native-picker/picker"
import athleteFormService from "./atheleteFormService"

export default function AthleteForm(){
    const {
        age,
        weight,
        heigth,
        objective,
        activityLevel,
        updateInput
    } = useAthleteFormStore()

    const {
        loading,
        errors,
    } = useAuthStore()

    const { sendData } = athleteFormService(age, weight, heigth, objective, activityLevel)
    const handleSendData = () => {
        sendData()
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
                        
                        <Input 
                            label={'Edad'}
                            password={false}
                            state={age}
                            nameState={'age'}
                            errors={errors.age}
                            inputMode={'numeric'}
                            updateInput={updateInput}
                        />
                        
                        <Input 
                            label={'Peso'}
                            password={false}
                            state={weight}
                            nameState={'weight'}
                            errors={errors.weight}
                            inputMode={'numeric'}
                            updateInput={updateInput}
                        />

                        <Input
                            label={'Altura'}
                            password={false}
                            state={heigth}
                            nameState={'heigth'}
                            errors={errors.height}
                            inputMode={'numeric'}
                            updateInput={updateInput}
                        />
                        <View className="w-full justify-center items-center gap-2">
                            <Text className="self-start pl-5">Objetivo</Text>
                            <View className="bg-white outline-none rounded-xl w-[90%] h-14 pl-2">
                                <Picker
                                    selectedValue={objective}
                                    onValueChange={(item, index) => updateInput('objective', item)}
                                    style={{width: '90%', backgroundColor: "white", height: "100%"}}
                                    prompt="Selecciona tu objetivo"
                                >
                                    <Picker.Item label="Aumentar" value={"aumentar"}/>
                                    <Picker.Item label="Disminuir" value={"disminuir"}/>
                                    <Picker.Item label="Mantener" value={"mantener"}/>
                                </Picker>
                            </View>
                            {errors.objective? 
                                <Text className="self-start pl-8 text-red-700">{ errors.objective }</Text>
                                : ''
                            }
                        </View>
                        <View className="w-full justify-center items-center gap-2">
                            <Text className="self-start pl-5">Nivel de actvidad</Text>
                            <View className="bg-white outline-none rounded-xl w-[90%] h-14 pl-2">
                                <Picker
                                    selectedValue={activityLevel}
                                    onValueChange={(item, index) => {
                                        updateInput('activityLevel', item)
                                        console.log(activityLevel)
                                    }}
                                    style={{width: '90%', backgroundColor: "white", height: "100%"}}
                                    prompt="Selecciona tu nivel de actividad"
                                >
                                    <Picker.Item label="Sedentario" value={"sedentario"}/>
                                    <Picker.Item label="Ligero" value={"ligero"}/>
                                    <Picker.Item label="Moderado" value={"moderado"}/>
                                    <Picker.Item label="Intenso" value={"intenso"}/>
                                </Picker>
                            </View>
                            {errors.activity_level? 
                                <Text className="self-start pl-8 text-red-700">{ errors.activity_level }</Text>
                                : ''
                            }
                        </View>
                        
                        <View className="w-full justify-center items-center">
                            <Pressable className="w-[90%] bg-[#1B48F9] py-3 rounded-3xl">
                                <Text className="text-white text-center" onPress={handleSendData}>Completar registro</Text>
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