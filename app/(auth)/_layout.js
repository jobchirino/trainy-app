import Main from "../../components/main";
import FlashMessage from "react-native-flash-message";

export default function Layout(){
    return(
        <>
            <Main />
            <FlashMessage position="top" hideStatusBar style={{height: 60}} duration={3850}/>
        </>
    )
}