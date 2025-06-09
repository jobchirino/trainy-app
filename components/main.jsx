import Login from "../pages/src/Auth/login";
import { useAuthStore } from "../store/authStore";
import FlashMessage from "react-native-flash-message";
import TrainerForm from "../pages/src/trainerForm/trainerForm";

export default function Main(){
    const { registerToken, isTrainer } = useAuthStore()
    return(
        <>
            {
                registerToken && isTrainer? 
                    <TrainerForm />
                    :
                    <Login/>
            }
            <FlashMessage position="top" hideStatusBar style={{height: 60}} duration={3850}/>
        </>
    )
}