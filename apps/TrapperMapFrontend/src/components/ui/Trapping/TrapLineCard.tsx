import { ScrollView, StyleSheet, Text, View } from "react-native";
import { TrapLineProps } from "@trappermap/types";
import { Link } from "expo-router";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
type TrapLineCardProps = {
    id:number;
    data:TrapLineProps[]
}

export default function TrapLineCard({id,data}:TrapLineCardProps){





 
 
    return(
        <View style={styles.container}>

          <Text>trapline here</Text>
          <Text>Total Traps:{data.map((trap) => (
            <Text key={trap.id}>{trap.trapMarker.length}</Text>
          ))}</Text> 

                         { data.map((trapLine:TrapLineProps) => (
                          <View key={id} style={styles.innerContainer} >
          
                                <Text>{trapLine.name}</Text>
                                <Text> {trapLine.description}</Text>

                                {trapLine.trapMarker.length > 0 ? trapLine.trapMarker.map((trap) => (
                                  <Link href={`/Traps/${trap.id}`} style={styles.Link} key={trap.id}>
                                    <Text>Id: {trap.id}</Text>
                                   <Text>Type: {trap.trapCategory}</Text>
                                  <MaterialCommunityIcons name="alert"size={30}/>
                                  
                                </Link>
                                )) :<Text>No traps yet</Text>}
            
                              </View>
                              
                              ))}
                               
               </View>
    )
}

const styles = StyleSheet.create({
  container:{
    display:'flex',
      flexDirection:'column',
      gap:10,
      padding:10,
  },
  innerContainer:{
    
    display:'flex',
    flexDirection:'column',
    gap:20,
    
  },

   Link:{
    width:'fit-content',
    display:'flex',
    alignItems:'center',
    gap:10,

   borderRadius:10,
   borderStyle:'solid',
   borderColor:'#000000',
   borderWidth:3,
   padding:10,
   color:'#FFF',
   backgroundColor:'#161629',
   
  }
})