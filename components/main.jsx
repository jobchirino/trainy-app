import Login from "../pages/src/Auth/login";
import { useEffect } from "react";
import HomeScreen from "../pages/src/Auth/home";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useAuthStore } from "../store/authStore";

export default function Main(){
    const { token, updateToken } = useAuthStore()
    useEffect(() => {
        async function getToken(){
            const tokenAuth = await AsyncStorage.getItem('token')
            if(tokenAuth){
                updateToken(true)
            }
            console.log('token desde el main', tok)
        }
        getToken()
    }, [])
    return(
        token? 
            <HomeScreen/> 
            :  
            <Login/>
    )
}