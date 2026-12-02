import { StyleSheet, TextInput,type TextInputProps as RNTextInputProps } from "react-native";

type TextInputProps = {
    onChange: RNTextInputProps['onChange'];
}

export default function FormInput({onChange}:TextInputProps){
    return(
        <TextInput style={styles.TextInput} onChange={onChange}/>
    )
}

const styles = StyleSheet.create({
    TextInput:{
        color:'#fff',
        backgroundColor:'#1c1c36',
    }
})