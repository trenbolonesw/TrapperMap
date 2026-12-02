
import { TrapCategory } from "@trappermap/types";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { TrapMarkerPropsType } from "@trappermap/types";
import { Link } from "expo-router";

type TrapLineCardProps = {
    id:number;
    data:TrapMarkerPropsType[]
}


export default function TrapCard({id,data}:TrapLineCardProps){

 


    return(
        <View>

   
   
                                   {data.map((trap:TrapMarkerPropsType) => (
                                     <View style={styles.trapCard} key={trap.id}>
                                      <Text>{trap.trapCategory}</Text>
                                      <Text>{trap.longitude}</Text>
                                      <Text>{trap.latitude}</Text>
                                      <Text>{String(trap.isChecked)}</Text>
                                   </View>
                                   ))}
                                  
                               
                                 
                                
        </View>
    )
}

const styles = StyleSheet.create({
  trapCard:{
    display:'flex',
    flexDirection:'column',
    gap:6
    
  },
  stats:{
    marginTop:10,
    width:'100%',
    height:40,
      backgroundColor:'#0d0d0e',
    fontWeight:600,
   color:'#FFF',
   display:'flex',
   justifyContent:'center',
   alignItems:'center'
  },

  Link:{
    display:'flex',
    alignItems:'center',
    gap:10,
   borderRadius:10,
   borderStyle:'solid',
   borderColor:'#000000',
   borderWidth:3,
   padding:10,
   color:'#FFF',
   backgroundColor:'#0d0d0e',
   
  }
})

