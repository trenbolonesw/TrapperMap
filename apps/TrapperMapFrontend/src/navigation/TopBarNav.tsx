import { View,StyleSheet } from "react-native";
import Button from "@/components/Common/Button";
import { ImperativeRouter } from "expo-router";

type NavProps = {
    router:ImperativeRouter,
    tab:string
}

export default function TopBarNav({router,tab}:NavProps){




const switchTab = (newTab:'overview' | 'map' | 'traplines') => {
    router.setParams({tab:newTab})
}


    return(
        <>
        <View style={styles.TabsContainer}>
        <Button Style={[tab === 'overview' ? styles.Active : styles.Button]} onPress={() => switchTab('overview')} Name="OverView"/>
        <Button Style={[tab === 'traplines' ? styles.Active : styles.Button]} onPress={() => switchTab('traplines')} Name="Trap Lines"/>
        <Button Style={[tab === 'map' ? styles.Active : styles.Button]} onPress={() => switchTab('map')} Name="Map"/>
        </View>
        </>
    )
}



const styles = StyleSheet.create({
    TabsContainer:{
        width:'100%',
        display:'flex',
        flexDirection:'row',
        justifyContent:'center',
        borderStyle:'solid',
        gap:5,
        borderWidth:1,
        borderColor:'#362b2b',
        padding:4,
        backgroundColor:'#1d1d2b',
      
    },
     Link:{
        borderStyle:'solid',
        borderWidth:1,
        borderColor:'#362b2b',
        padding:4,
        borderRadius:10,
        backgroundColor:'#1d1d2b',
        color:'#FFFF',
        fontWeight:600,
        fontFamily:'sans-serif',
        fontSize:20
    },
    Active:{
       borderStyle:'solid',
        borderColor:'#1d1d2b',
        padding:4,
        borderBottomWidth:2,
        borderBottomColor:'#1e83c7',
        backgroundColor:'#1d1d2b',
        color:'#FFFF',
        fontWeight:600,
        fontFamily:'sans-serif',
        fontSize:20, 
    },
     Button:{
        
        padding:4,
        borderRadius:10,
        
        fontWeight:600,
        
        fontFamily:'sans-serif'
    },
})
    