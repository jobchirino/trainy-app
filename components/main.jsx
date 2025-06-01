import Login from "../pages/src/Auth/login";
import { useEffect } from "react";
import HomeScreen from "../pages/src/Auth/home";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useAuthStore } from "../store/authStore";
import Constants from "expo-constants"
import FlashMessage from "react-native-flash-message";
import TrainerForm from "../pages/src/trainerForm/trainerForm";

export default function Main(){
    const { token, updateToken, dataUser, isTrainer, logging } = useAuthStore()
    useEffect(() => {
        async function getToken(){
            const tokenAuth = await AsyncStorage.getItem('token')
            if(tokenAuth){
                updateToken(true)
            }
        }
        getToken()
    }, [])
    return(
        <>
            {
                token && isTrainer && !logging? 
                    <TrainerForm />
                    :
                    token && !isTrainer?
                    <HomeScreen/>
                    : 
                    // <TrainerForm />
                    <Login/>
            }
            <FlashMessage position="top" hideStatusBar style={{height: 60}} duration={3850}/>
        </>
    )
}