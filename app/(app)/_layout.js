import { Tabs } from "expo-router";
import AntDesign from '@expo/vector-icons/AntDesign';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import FlashMessage from "react-native-flash-message";

export default function TabsLayout(){
    return(
        <>
        <Tabs>
            <Tabs.Screen 
                name="index"
                options={{
                    title: "Dashboard",
                    tabBarIcon: () => <AntDesign name="home" size={24} color="black" />,
                    headerShown: false,
                }}
            />
            <Tabs.Screen 
                name="athlete"
                options={{
                    title: "Atletas",
                    tabBarIcon: () => <MaterialCommunityIcons name="dumbbell" size={24} color="black" />,
                    headerShown: false,
                }}
            />
            <Tabs.Screen 
                name="account"
                options={{
                    title: "Cuenta",
                    tabBarIcon: () => <MaterialCommunityIcons name="account" size={24} color="black" />,
                    headerShown: false,
                }}
            />
            <Tabs.Screen 
                name="notification"
                options={{
                    title: "Notificaciones",
                    tabBarIcon: () => <MaterialCommunityIcons name="bell" size={24} color="black" />,
                    headerShown: false,
                }}
            />
        </Tabs>
        <FlashMessage position="top" hideStatusBar style={{height: 60}} duration={3850}/>
        </>
    )
}