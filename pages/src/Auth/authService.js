import { useAuthStore } from "../../../store/authStore"
import AsyncStorage from "@react-native-async-storage/async-storage";
import { axiosInstance } from "../../../globalAxios";
import Constants from "expo-constants"

export default function logingFetching(name, email, password, confirmPassword){
    const { logging, updateLoading, updateToken } = useAuthStore()
    const addToken = async (value) => {
            try {
                await AsyncStorage.setItem('token', value)
                updateToken(true)
            } catch (error) {
                alert(error)
            }
        }
    
    const auth = () => {
        if(email.length == 0 || password.length == 0) return 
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
            }).catch((error) => {
                alert(error.response.data.message)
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
                    alert('exito')
                })
                .catch((error) => {
                    alert(error.response.data.message)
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