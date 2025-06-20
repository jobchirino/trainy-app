import { useEffect } from "react";
import { axiosInstance } from "../../../globalAxios";
import { useAuthStore } from "../../../store/authStore";
import { useTrainerFormStore } from "../../../store/trainerFormStore";
import { showMessage } from "react-native-flash-message";

export default function useFetchTrainer(){
    const { dataUser } = useAuthStore()
    const { updateTrainers, updateInput } = useTrainerFormStore()

    useEffect(() => {
        console.log('se hizo el fetch')
        updateInput('loading', true)
        axiosInstance.get('api/trainers', {
            headers: {
                Authorization: `Bearer ${dataUser.token}`,
                
            }
        }).then((response) => {
            updateTrainers(response.data.data)
            console.log(response)
        }).catch((error) => {
            showMessage({
                message: error.response.message,
                type: "danger"
            })
        }).finally(() => {
            updateInput('loading', false)
        })

    }, [])
}