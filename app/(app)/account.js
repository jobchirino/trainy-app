import { GestureHandlerRootView } from "react-native-gesture-handler";
import DragAndDrop from "../../components/dragAndDrop";

export default function Account(){
    return(
        <GestureHandlerRootView>
            <DragAndDrop />
        </GestureHandlerRootView>
    )
}