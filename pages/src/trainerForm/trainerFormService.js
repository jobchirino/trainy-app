import { showMessage } from "react-native-flash-message";
import { axiosInstance } from "../../../globalAxios";
import { useAuthStore } from "../../../store/authStore";
import { useTrainerFormStore } from "../../../store/trainerFormStore";

export default function trainerFormService (idNumber, address, certificationImg, gymName) {
    const { updateErrors, dataUser, updateLoading, updateInput, login } = useAuthStore()
    const { clearInputs } = useTrainerFormStore()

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
            login(dataUser.token)
            setTimeout(() => {
                showMessage({
                    message: response.data.message,
                    type: "success"
                })
            }, 1000);
            updateInput('isTrainer', false)
            updateErrors('')
            clearInputs()
        }).catch((error) => {
            console.log(error.response)
            if(error.response.status !== 422 && error.response.status !== 200){
                showMessage({
                    message: 'Ocurrió un error desconocido',
                    type: "danger" 
                })
            }else{
                updateErrors(error.response.data.errors)
            }
        }).finally(() => {
            updateLoading(false)
        })
        
    }

    return { sendData }
}