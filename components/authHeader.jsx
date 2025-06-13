import { View, Text } from "react-native"
import { useAuthStore } from "../store/authStore"

export default function AuthHeader(){
    const { dataUser } = useAuthStore()
    return(
        <>
            {/* <View className="w-full h-16 justify-end flex-row pt-7 pr-10" 
                    style={{marginTop: Constants.statusBarHeight}}
                >
                    <Pressable>
                        <Text>skip</Text>
                    </Pressable>
            </View> */}
            <View className="w-full pl-3 gap-1 mb-4">
                <Text>TrainyApp</Text>
                <Text className="font-semibold text-3xl">Bienvenido de vuelta!</Text>
                <Text className="text-gray-500">{
                    dataUser? 'Completa tus datos' :
                    'Inicia sesión para continuar tu viaje.'    
                }</Text>
            </View>
        </>
    )
}