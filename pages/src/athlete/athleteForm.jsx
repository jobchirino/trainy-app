import { View,Text, ActivityIndicator, Image, Pressable, Modal} from "react-native"
import AuthHeader from "../../../components/authHeader"
import Input from "../../../components/input"
import Constants from "expo-constants"
import { useAthleteFormStore } from "../../../store/athleteFormStore"
import { useAuthStore } from "../../../store/authStore"
import athleteFormService from "./atheleteFormService"
import SelectModal from "../../../components/selectModal"

export default function AthleteForm(){
    const {
        age,
        weight,
        heigth,
        objective,
        activityLevel,
        updateInput,
        objectiveModal,
        activityLevelModal,
        updateModal
    } = useAthleteFormStore()

    const {
        loading,
        errors,
    } = useAuthStore()

    const { sendData } = athleteFormService(age, weight, heigth, objective, activityLevel)
    const handleSendData = () => {
        sendData()
    }

    const objectiveOptions = [
        {label: 'Aumentar', value: 'aumentar'},
        {label: 'Disminuir', value: 'disminuir'},
        {label: 'Mantener', value: 'mantener'}
        
    ]

    const activityLevelOptions = [
        {label: 'Sedentario', value: 'sedentario'},
        {label: 'Ligero', value: 'ligero'},
        {label: 'Moderado', value: 'moderado'},
        {label: 'Intenso', value: 'intenso'}
        
    ]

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
                        <SelectModal 
                            label={'Objetivo'}
                            updateModal={updateModal}
                            state={objective}
                            modal={objectiveModal}
                            data={objectiveOptions}
                            updateInput={updateInput}
                            error={errors.objective}
                            modalName={'objectiveModal'}
                            stateName={'objective'}
                        />
                        <SelectModal 
                            label={'Nivel de actividad'}
                            updateModal={updateModal}
                            state={activityLevel}
                            modal={activityLevelModal}
                            data={activityLevelOptions}
                            updateInput={updateInput}
                            error={errors.activity_level}
                            modalName={'activityLevelModal'}
                            stateName={'activityLevel'}
                        />
                        
                        <View className="w-full justify-center items-center">
                            <Pressable className="w-[90%] bg-[#1B48F9] py-3 rounded-3xl">
                                <Text className="text-white text-center" onPress={handleSendData}>Completar registro</Text>
                            </Pressable>
                        </View>
                    </View>
                </View>
            }
        </>
    )
}