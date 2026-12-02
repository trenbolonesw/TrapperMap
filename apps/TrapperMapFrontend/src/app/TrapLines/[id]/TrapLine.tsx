import { View } from "react-native";
import { useLocalSearchParams } from "expo-router";
import TrapLineCard from "@/components/ui/Trapping/TrapLineCard";
import { useState,useEffect } from "react";
import { useHttpClient } from "@/hooks/http-hook";
import { TrapLineProps } from "@trappermap/types";
export default function TrapLineScreen(){



const {id} = useLocalSearchParams()

   const numericId = Number(id);


const [trapLines,setTrapLines] = useState<TrapLineProps[]>([])

const {sendRequest} = useHttpClient()

    const TRAPLINES_API = process.env.EXPO_PUBLIC_TRAPLINES_API


 useEffect(() => {
   async function getTraps(){

     try{

     
      const resp = await sendRequest(`${TRAPLINES_API}trapLines/${id}`)
     
      

      setTrapLines([resp.data])

      }catch(e){
      console.log('could not fetch resource')
     }
   }
   

      getTraps()

    

},[setTrapLines])
 console.log(trapLines)


    return(
        <TrapLineCard id={numericId} data={trapLines}/>
    )
}