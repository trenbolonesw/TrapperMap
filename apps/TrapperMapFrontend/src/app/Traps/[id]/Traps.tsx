import { View } from "react-native";
import TrapCard from "@/components/ui/Trapping/TrapCard";
import { useLocalSearchParams } from "expo-router"
import { useState,useEffect } from "react";
import { TrapMarkerPropsType } from "@trappermap/types";

export default function TrapScreen(){



    const [traps,setTrap] = useState<TrapMarkerPropsType[]>([])

   const TRAPS_API = process.env.EXPO_PUBLIC_TRAPS_API

  console.log({TRAPS_API})
 useEffect(() => {
   async function getTraps(){

     try{

     
      const resp = await fetch(`${TRAPS_API}${id}`)
     
      const res = await resp.json()

      setTrap([res.data])

      }catch(e){
      console.log('could not fetch resource')
     }
   }
   

      getTraps()

    

},[setTrap])
 console.log(traps)



    const {id} = useLocalSearchParams()
    
       const numericId = Number(id);

    return(
        <View>
           <TrapCard id={numericId} data={traps}/> 
        </View>
    )

}