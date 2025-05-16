import { useAuthStore } from "../../../store/authStore"
import AsyncStorage from "@react-native-async-storage/async-storage";
import { axiosInstance } from "../../../globalAxios";
import Constants from "expo-constants"
import { Alert } from "react-native";

export default function logingFetching(name, email, password, confirmPassword){
    const { logging, updateLoading, updateToken, updateErrors, updateInput } = useAuthStore()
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
        if(logging){
            
            axiosInstance.post('/api/login', {
                email: email,
                password: password,
                device_name: Constants.deviceName
            })
            .then((response) => {
                console.log(response)
                addToken(response.data.data.token)
                updateErrors('')
                clearInputs()
                Alert.alert('Congratulation', response.data.message)
            }).catch((error) => {
                updateErrors(error.response.data.errors)
            })
            .finally(() => {
                updateLoading(false)
            })
        }

        if(!logging){
            if(password == confirmPassword){
                axiosInstance.post('/api/register', {
                    name: name,
                    email: email,
                    password: password
                })
                .then((response) => {
                    console.log(response)
                    addToken(response.data.data.token)
                    updateErrors('')
                    clearInputs()
                    Alert.alert('Bienvenido' ,response.data.message)
                })
                .catch((error) => {
                    updateErrors(error.response.data.errors)
                })
                .finally(() => {
                    updateLoading(false)
                })
            }
            updateLoading(false)
        }
    }

    return { auth }
}