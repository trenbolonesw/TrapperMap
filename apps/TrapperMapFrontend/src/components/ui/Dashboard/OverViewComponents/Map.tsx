import { Mapping } from "@/components/map/map"
import { View,Text } from "react-native"
import { useTraps } from "@/services/TrappingData/useTraps"
export default function Map(){

    
    const {traps} = useTraps()

      console.log('DASHBOARD TRAPS:', traps);

     return(
        <>
        <View>
         <Mapping data={traps}/>
        </View>
        </>
    )
}