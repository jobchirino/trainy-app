import { useAuthStore } from "../../../store/authStore"
import { axiosInstance } from "../../../globalAxios";
import Constants from "expo-constants"
import { showMessage } from "react-native-flash-message";

export default function logingFetching(name, email, password, confirmPassword, isAthlete, isNutritionist, isTrainer){
    const { logging, updateLoading, updateToken, updateErrors, updateInput, updateDataUser, login } = useAuthStore()
    const clearInputs = () => {
        updateInput('name', '')
        updateInput('email', '')
        updateInput('password', '')
        updateInput('confirmPassword', '')
    }

    const auth = () => { 
        updateLoading(true)
            
        axiosInstance.post(logging? '/api/login' : '/api/register', logging? {
            email: email,
            password: password,
            device_name: Constants.deviceName
        } : 
        {
            name: name,
            email: email,
            password: password,
            password_confirmation: confirmPassword,
            is_athlete: isAthlete,
            is_nutritionist: isNutritionist,
            is_trainer: isTrainer
        })
        .then((response) => {
            console.log(response)
            
            if(!logging && (isTrainer || isAthlete)){
                updateToken(response.data.data.token)
            }else{
                login(response.data.data.token)
            }
            updateErrors('')
            updateDataUser(response.data.data)
            clearInputs()
            setTimeout(() => {
                showMessage({
                    message: response.data.message,
                    type: "success"
                })
            }, 500);
        }).catch((error) => {
            if(error.response.status !== 422 && error.response.status !== 200){
                showMessage({
                    message: error.response.data.message,
                    type: "danger" 
                })
            }
            updateErrors(error.response.data.errors)
        })
        .finally(() => {
            updateLoading(false)
        })
    }

    return { auth }
}