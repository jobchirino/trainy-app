import { showMessage } from "react-native-flash-message";
import { axiosInstance } from "../../../globalAxios";
import { useAuthStore } from "../../../store/authStore";
import axios from "axios";

export default function trainerFormService (idNumber, address, certificationImg, gymName) {
    const { updateErrors, dataUser, updateLoading, updateInput } = useAuthStore()

    const formData = new FormData()
    formData.append('user_id', dataUser.user.id)
    formData.append('id_number', idNumber)
    formData.append('address', address)
    formData.append('certification', certificationImg)
    formData.append('gym_name', gymName)
    const sendData = () => {
        updateLoading(true)
        console.log(dataUser)
        axiosInstance.post('/api/trainers', formData, 
        {
            headers: {
                "Content-Type": 'multipart/form-data',
                Authorization: `Bearer ${dataUser.token}`
            }
            
        }).then((response) => {
            console.log(response)
            // console.log(response.data.data.user)
            showMessage({
                message: response.data.message,
                type: "success"
            })
            updateInput('isTrainer', false)
            updateErrors('')
    
        }).catch((error) => {
            console.log(error.response)
            if(error.response.status !== 422 && error.response.status !== 200){
                showMessage({
                    message: error.response.data.message,
                    type: "danger" 
                })
            }
            updateErrors(error.response.data.errors)
        }).finally(() => {
            updateLoading(false)
        })
        
    }

    return { sendData }
}