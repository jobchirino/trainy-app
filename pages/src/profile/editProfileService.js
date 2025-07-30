import { showMessage } from "react-native-flash-message";
import { axiosInstance } from "../../../globalAxios";
import { useAuthStore } from "../../../store/authStore";
import { editProfileStore } from "../../../store/editProfileStore";

export default function editFormService(id, name, password, confirmPassword){
    const token          = useAuthStore(state => state.token)
    const updateDataUser = useAuthStore(state => state.updateProfileUser)
    const dataUser       = useAuthStore(state => state.dataUser)
    const updateInput    = editProfileStore(state => state.updateInput)
    const clearInputs    = editProfileStore(state => state.clearInputs)

    const editData = () => {
        updateInput('loading', true)
        axiosInstance.put(`api/users/${id}`, {
            name: name,
            password: password,
            password_confirmation: confirmPassword
        },
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }).then((response) => {
            console.log(response)
            updateDataUser(response.data.data)
            clearInputs()
            showMessage({
                message: "Datos actualizados correctamente",
                type: "success" 
            })
        }).catch((error) => {
            console.log(error.response)
            if(error.response.status !== 422 && error.response.status !== 200){
                showMessage({
                    message: 'Ocurrió un error desconocido',
                    type: "danger" 
                })
            }else{
                updateInput('errors', error.response.data.errors)
            }
        }).finally(() => {
            updateInput('loading', false)
            console.log('data del usuario', dataUser)
        })

    }

    return { editData }
}