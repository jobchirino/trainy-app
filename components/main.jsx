import { Text, View } from "react-native";
import Login from "../pages/login";
import { useEffect, useState } from "react";
import HomeScreen from "../pages/home";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Main(){
    const [token, setToken] = useState(null)
    // useEffect(async () => {
    //     try {
    //         await AsyncStorage.setItem('token', token)
    //     } catch (error) {
    //         alert(error)
    //     }

    // }, [token])
    return(
        token? <HomeScreen setToken={setToken}/> :  <Login setToken={setToken}/>
    )
}