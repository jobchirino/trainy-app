import { Tabs } from "expo-router";
import AntDesign from '@expo/vector-icons/AntDesign';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import FlashMessage from "react-native-flash-message";
import { KeyboardAvoidingView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuthStore } from "../../../store/authStore";

export default function TabsLayout(){
    const insets = useSafeAreaInsets()
    const { dataUser } = useAuthStore()
    return(
        <KeyboardAvoidingView style={{flex: 1, paddingTop: insets.top}}>
        <Tabs>
            <Tabs.Screen 
                name="home/index"
                options={{
                    title: "Dashboard",
                    tabBarIcon: () => <AntDesign name="home" size={24} color="black" />,
                    headerShown: false,
                }}
            />
            <Tabs.Screen 
                name="trainers/index"
                options={{
                    title: "Entrenadores",
                    tabBarIcon: () => <MaterialCommunityIcons name="dumbbell" size={24} color="black" />,
                    headerShown: false,
                    href: dataUser?.user.roles[0].name == "athlete"? '/trainers' : null
                }}
            />
            <Tabs.Screen 
                name="athlete/index"
                options={{
                    title: "Atletas",
                    tabBarIcon: () => <MaterialCommunityIcons name="dumbbell" size={24} color="black" />,
                    headerShown: false,
                    href: dataUser?.user.roles[0].name == "trainer"? '/athlete' : null
                }}
            />
            <Tabs.Screen 
                name="account/index"
                options={{
                    title: "Cuenta",
                    tabBarIcon: () => <MaterialCommunityIcons name="account" size={24} color="black" />,
                    headerShown: false,
                }}
            />
            <Tabs.Screen 
                name="notification/index"
                options={{
                    title: "Notificaciones",
                    tabBarIcon: () => <MaterialCommunityIcons name="bell" size={24} color="black" />,
                    headerShown: false,
                }}
            />
            <Tabs.Screen 
                name="home/makingRoutine/index"
                options={{
                    title: "Notificaciones",
                    tabBarIcon: () => <MaterialCommunityIcons name="bell" size={24} color="black" />,
                    headerShown: false,
                    href: null
                }}
            />
            <Tabs.Screen 
                name="makingRoutine/index"
                options={{
                    title: "Notificaciones",
                    tabBarIcon: () => <MaterialCommunityIcons name="bell" size={24} color="black" />,
                    headerShown: false,
                    href: null
                }}
            />
        </Tabs>
        <FlashMessage position="top" hideStatusBar style={{height: 60}} duration={3850}/>
        </KeyboardAvoidingView>
    )
}