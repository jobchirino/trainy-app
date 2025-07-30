import { ActivityIndicator, Image, Pressable, Text, TextInput, View } from "react-native";
import { useAuthStore } from "../../../store/authStore";
import { editProfileStore } from "../../../store/editProfileStore";
import { useEffect } from "react";
import Input from "../../../components/input";
import editFormService from "./editProfileService";


export default function Profile(){

    const dataUser = useAuthStore(state => state.dataUser)
    const name = editProfileStore(state => state.name)
    const password = editProfileStore(state => state.password)
    const confirmPassword = editProfileStore(state => state.confirmPassword)
    const errors = editProfileStore(state => state.errors)
    const loading = editProfileStore(state => state.loading)
    const updateInput = editProfileStore(state => state.updateInput)
    const clearInputs    = editProfileStore(state => state.clearInputs)

    useEffect(() => {
        updateInput('name', dataUser.user.name)
        console.log('desde el effect', dataUser)
    }, [])

    const { editData } = editFormService(dataUser.user.id ,name, password, confirmPassword)
    const handleEditData = () => {
        editData()
    }

    const handleClearInputs = () => {
        clearInputs()
    }

    return(
        <>
            {
                loading?
                    <View className="flex-1 justify-center items-center">
                        <ActivityIndicator size={30} color={'black'}/>
                    </View>
                :
                    <View className="flex-1">
                        <View className="w-full items-center mb-5 gap-3">
                            <Text className="text-2xl font-semibold">Actualizar datos</Text>
                            <Image 
                                source={{uri: 'http://167.172.138.59/storage/' + dataUser.user.profile_image}}
                                style={{width: 140, height: 140}} 
                                className="rounded-full"
                            />
                        </View>
                        <View className="gap-4">
                            <Input 
                                label={'Nombre'}
                                state={name}
                                nameState={'name'}
                                updateInput={updateInput}
                                select={true}
                                errors={errors.name}
                            />
                            <Input 
                                label={'Contraseña'}
                                password={true}
                                state={password}
                                nameState={'password'}
                                updateInput={updateInput}
                                errors={errors.password}
                            />
                            <Input 
                                label={'Confirmar contraseña'}
                                password={true}
                                state={confirmPassword}
                                nameState={'confirmPassword'}
                                updateInput={updateInput}
                                errors={errors.password_confirmation}
                            />
                        </View>
                        <View className="w-full flex-row-reverse justify-around pt-5">
                            <Pressable className="px-3 py-2 rounded-lg bg-[#177EE5]" onPress={handleEditData}>
                                <Text className="text-white">Guardar datos</Text>
                            </Pressable>
                            <Pressable className="px-3 py-2 rounded-lg border border-[#177EE5]" onPress={handleClearInputs}>
                                <Text className="text-[#177EE5]">Limpiar</Text>
                            </Pressable>
                        </View>
                    </View>
            }
        </>
    )
}