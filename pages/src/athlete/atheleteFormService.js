import { showMessage } from "react-native-flash-message";
import { axiosInstance } from "../../../globalAxios";
import { useAthleteFormStore } from "../../../store/athleteFormStore";
import { useAuthStore } from "../../../store/authStore";

export default function athleteFormService(age, weight, height, objective, activityLevel){
    const { updateErrors, dataUser, updateLoading, updateInput, login } = useAuthStore()
    const { clearInputs } = useAthleteFormStore()
    const sendData = () => {
        updateLoading(true)
        axiosInstance.post('api/athletes', {
            user_id: dataUser.user.id,
            age: age,
            weight: weight,
            height: height,
            objective: objective.value,
            activity_level: activityLevel.value
        },{
            headers: {
                Authorization: `Bearer ${dataUser.token}`            
            }
        }).then((response) => {
            console.log(response)
            login(dataUser.token)
            setTimeout(() => {
                showMessage({
                    message: response.data.message,
                    type: "success"
                })
            }, 1000);
            updateInput('isAthlete', false)
            updateErrors('')
            clearInputs()
        }).catch((error) => {
            console.log(error.response)
            if(error.response.status !== 422 && error.response.status !== 200){
                showMessage({
                    message: 'Ocurrió un error desconocido',
                    type: "danger" 
                })
            }else{
                updateErrors(error.response.data.errors)
            }
        }).finally(() => {
            updateLoading(false)
        })
    }
    
    return { sendData }
}