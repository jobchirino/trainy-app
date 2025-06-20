import { useAuthStore } from "../../../store/authStore"
import { axiosInstance } from "../../../globalAxios";
import Constants from "expo-constants"
import { showMessage } from "react-native-flash-message";

export default function logingFetching(name, email, password, confirmPassword, isAthlete, isNutritionist, isTrainer, profileImage){
    const { logging, updateLoading, updateToken, updateErrors, updateInput, updateDataUser, login } = useAuthStore()
    const clearInputs = () => {
        updateInput('name', '')
        updateInput('email', '')
        updateInput('password', '')
        updateInput('confirmPassword', '')
    }

    const formDataRegister = new FormData()

    formDataRegister.append('name', name)
    formDataRegister.append('email', email,)
    formDataRegister.append('password', password)
    formDataRegister.append('password_confirmation', confirmPassword)
    formDataRegister.append('is_athlete', isAthlete? 1 : 0)
    formDataRegister.append('is_nutritionist', isNutritionist? 1 : 0)
    formDataRegister.append('is_trainer', isTrainer? 1 : 0)
    formDataRegister.append('profile_image', profileImage)

    const auth = () => { 
        updateLoading(true)
        // console.log(profileImage)
        console.log(formDataRegister)
        console.log(name, email, password, confirmPassword, isAthlete, isNutritionist, isTrainer, profileImage)
        axiosInstance.post(logging? '/api/login' : '/api/register', logging? {
            email: email,
            password: password,
            device_name: Constants.deviceName
        } : 
        formDataRegister,
        {
            headers:{
                "Content-Type": 'multipart/form-data',
            }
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
            }else{
                updateErrors(error.response.data.errors)
            }
            console.log(error.response)
        })
        .finally(() => {
            updateLoading(false)
        })
    }

    return { auth }
}