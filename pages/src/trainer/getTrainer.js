import { useEffect } from "react";
import { axiosInstance } from "../../../globalAxios";
import { useAuthStore } from "../../../store/authStore";
import { showMessage } from "react-native-flash-message";
import { trainerListStore } from "../../../store/trainerListStore";

export default function useFetchTrainer(){
    const { dataUser } = useAuthStore()
    const { updateTrainers, updateInput, page } = trainerListStore()

    useEffect(() => {
        updateInput('loading', true)
        axiosInstance.get(`api/trainers?page=${page}`, {
            headers: {
                Authorization: `Bearer ${dataUser.token}`,
            }
        }).then((response) => {
            updateTrainers(response.data.data.data)
            console.log('se hizo el fetch')
            if(response.data.data.last_page > page){
                updateInput('hasMore', true)
            }else{
                updateInput('hasMore', false)
            }
            console.log(response)
        }).catch((error) => {
            showMessage({
                message: error.response.message,
                type: "danger"
            })
        }).finally(() => {
            updateInput('loading', false)
        })

    }, [page])
}