import { GestureResponderEvent,Pressable,StyleProp,StyleSheet, Text, ViewStyle } from "react-native";


type ButtonType = {
    Name:string,
    onPress: (event: GestureResponderEvent) => void,
    Style:StyleProp<ViewStyle>
}


export default function Button({Name,onPress,Style}:ButtonType){
    return(
        <>
        <Pressable onPress={onPress} style={Style}><Text style={styles.Text}>{Name}</Text></Pressable>
        </>
    )
}


const styles = StyleSheet.create({
   
    Text:{
        color:'#fcfcfc',
        fontSize:20
    }
})
    

