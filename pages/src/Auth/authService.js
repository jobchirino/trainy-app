import { useAuthStore } from "../../../store/authStore"
import AsyncStorage from "@react-native-async-storage/async-storage";
import { axiosInstance } from "../../../globalAxios";
import Constants from "expo-constants"
import { Alert } from "react-native";
import { showMessage } from "react-native-flash-message";

export default function logingFetching(name, email, password, confirmPassword, isAthlete, isNutritionist, isTrainer){
    const { logging, updateLoading, updateToken, updateErrors, updateInput, updateDataUser } = useAuthStore()
    const clearInputs = () => {
        updateInput('name', '')
        updateInput('email', '')
        updateInput('password', '')
        updateInput('confirmPassword', '')
    }
    const addToken = async (value) => {
        try {
            await AsyncStorage.setItem('token', value)
            updateToken(true)
        } catch (error) {
            alert(error)
        }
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
            addToken(response.data.data.token)
            updateErrors('')
            // if(logging && isAthlete){
            //     null
            // }
            updateDataUser(response.data.data)
            clearInputs()
            showMessage({
                message: response.data.message,
                type: "success"
            })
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