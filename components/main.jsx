import Login from "../pages/src/Auth/login";
import { useAuthStore } from "../store/authStore";
import FlashMessage from "react-native-flash-message";
import TrainerForm from "../pages/src/trainer/trainerForm";
import AthleteForm from "../pages/src/athlete/athleteForm";

export default function Main(){
    const { registerToken, isTrainer, isAthlete } = useAuthStore()
    return(
        <>
            {
                registerToken && isTrainer? 
                    <TrainerForm />
                    :
                    registerToken && isAthlete?
                    <AthleteForm />
                    :
                    // <TrainerForm />
                    <Login/>
            }
            <FlashMessage position="top" hideStatusBar style={{height: 60}} duration={3850}/>
        </>
    )
}