import { Text, View } from "react-native";
import { useState,useEffect } from "react";
import { Link } from "expo-router";
import {TrapMarkerType} from '@trappermap/types'
import { StyleSheet } from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
export default function TrapLines(){

 

  const [trapLines,setTrapLines] = useState<TrapMarkerType[]>([])

   const TRAPS_API = process.env.EXPO_PUBLIC_TRAPLINES_API


 useEffect(() => {
   async function getTrapLines(){

console.log('Backend URL:', TRAPS_API);

     try{

     
      const resp = await fetch(`${TRAPS_API}trapLines`)
     
      const res = await resp.json()

      setTrapLines(res.data)

      }catch(e){
      console.log('could not fetch resource')
     }
   }

      getTrapLines()

     

},[setTrapLines])




 console.log(trapLines)
    return(
        <>
        <View style={styles.container}>
          
            <Text style={styles.stats}>Total Traplines:<Text>{trapLines.length}</Text> </Text>
                       {trapLines.map((traps:TrapMarkerType) => (
                       <View key={traps.id} >
                         <Link style={styles.Link}  href={`/TrapLines/${traps.id}`}>
                        <Text >{traps.name}</Text>
                        <MaterialCommunityIcons name="paw"size={30}/>
                        </Link>
                        </View>
                      ))}
        </View>
        </>
    )
}

const styles = StyleSheet.create({
  container:{
      display:'flex',
      flexDirection:'column',
      gap:10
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
