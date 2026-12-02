import { TextInput, StyleSheet, Text, type TextInputProps as RNTextInputProps, View } from "react-native";

type FormProps = {
    buttonTitle:string,
    textStyle:string,
    onChange: RNTextInputProps['onChange'];
}

export default function FormInput({onChange}:FormProps){

 

  


    return(
        <>
        <View>
         <TextInput style={styles.formInput} onChange={onChange}/>
        </View>
        </>
    )
}

const styles = StyleSheet.create({
    deleteButton:{
       backgroundColor:'#6e1010',
       color:'#fff'
    },
    formInput:{
         backgroundColor:'#333361',
       color:'#fff'
    }
})