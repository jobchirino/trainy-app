import { Pressable, Text, View } from "react-native";
import { useAuthStore } from "../../../store/authStore";
import TrainerHome from "../trainer/routines/trainerHome";
import { trainerListStore } from "../../../store/trainerListStore";
// import TrainerHome from "../../..pages/trainer/routines/trainerHome";

export default function HomeScreen(){
    const { logout, dataUser } = useAuthStore()
    const updateInput = trainerListStore(state => state.updateInput)
    const logOutAthlete = () => {
        updateInput('page', 1)
        updateInput('trainerList', [])
        logout()
    }
    
    return(
        <View className="flex-1 items-center">
            {
                dataUser.user.roles[0].name == "trainer"? 
                    <TrainerHome />
               :dataUser.user.roles[0].name == "athlete"?   
                    <View className="flex-1 items-center justify-center gap-4">
                        <Text className="text-3xl">Home</Text>
                        <Pressable className="bg-slate-500 p-2 rounded-xl" onPress={logOutAthlete}>
                            <Text>Log out</Text>
                        </Pressable>
                    </View>:
                    <View className="flex-1 items-center justify-center gap-4">
                        <Text className="text-3xl">Home</Text>
                        <Pressable className="bg-slate-500 p-2 rounded-xl" onPress={logout}>
                            <Text>Log out</Text>
                        </Pressable>
                    </View>
                
            }
            {/* <Pressable className="bg-slate-500 p-2 rounded-xl absolute top-0 left-4" onPress={logout}>
                <Text>Log out</Text>
            </Pressable> */}
        </View>
    )
}