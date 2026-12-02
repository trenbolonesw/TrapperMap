import { Text, View } from "react-native";
import { DashLayoutstyles } from "./styles";
import { Mapping } from "@/components/map/map";
import TrapLines from "./OverViewComponents/TrapLines";
import TopBarNav from "@/navigation/TopBarNav";
import OverView from "./OverViewComponents/OverView";
import { ScrollView } from "react-native";
import { useLocalSearchParams,useRouter } from "expo-router";
import Map from "./OverViewComponents/Map";

export function DashLayout(){

 type RouteParams = {
    
    tab?: 'overview' | 'map' | 'traplines';
 };
 
 
 
 const router = useRouter();
 
 
 const {tab = 'overview'} = useLocalSearchParams<RouteParams>();

    return(
        <View style={DashLayoutstyles.container}>
            <ScrollView style={DashLayoutstyles.scrollview}>
      
         {tab === 'overview' &&  <OverView/>}
           {tab === 'traplines' &&  <TrapLines/>}
           {tab === 'map' && <Map/>}
             </ScrollView>
         <TopBarNav tab={tab} router={router}/>
        
        </View>
    )
}

