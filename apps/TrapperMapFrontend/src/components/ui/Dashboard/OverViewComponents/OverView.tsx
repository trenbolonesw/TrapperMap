import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import DashBoardCard from "./DashboardCard";
import { DashLayoutstyles } from "../styles";
import { Link } from "expo-router";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";


export enum TrapCategory {
   CONNIBEAR = 'connibear',
  FLOAT = 'float',
 POWERSNARE = 'powersnare'
}




export default function OverView(){


    //overview will consist of multiple components

    return(
        <>
        <View style={styles.view}>
          
          <DashBoardCard iconName="square" iconStyle={DashLayoutstyles.iconStyle} dataStyle={DashLayoutstyles.DataTextStyle} title="total traps" textStyle={DashLayoutstyles.DashBoardCardText} viewStyle={DashLayoutstyles.DashBoardCardLarge} data={{}}/>
           <DashBoardCard iconName="star" iconStyle={DashLayoutstyles.iconStyle} dataStyle={DashLayoutstyles.DataTextStyle}  title="set traps" textStyle={DashLayoutstyles.DashBoardCardText} viewStyle={DashLayoutstyles.DashBoardCardLarge} data={{}}/>
            <DashBoardCard iconName="check" iconStyle={DashLayoutstyles.iconStyle} dataStyle={DashLayoutstyles.DataTextStyle}  title="checked traps" textStyle={DashLayoutstyles.DashBoardCardText} viewStyle={DashLayoutstyles.DashBoardCardLarge} data={{}}/>
             <DashBoardCard iconName="alert" iconStyle={DashLayoutstyles.iconStyle} dataStyle={DashLayoutstyles.DataTextStyle}  title="unchecked traps" textStyle={DashLayoutstyles.DashBoardCardText} viewStyle={DashLayoutstyles.DashBoardCardLarge} data={{}}/>
               <DashBoardCard iconName="cloud-off-outline" iconStyle={DashLayoutstyles.iconStyle} dataStyle={DashLayoutstyles.DataTextStyle}  title="Off TrapLine" textStyle={DashLayoutstyles.DashBoardCardText} viewStyle={DashLayoutstyles.DashBoardCardLarge} data={{}}/>
             <Link style={DashLayoutstyles.DashBoardCardSmall} href={'/Dashboard'}><Text style={DashLayoutstyles.DashBoardCardText}><MaterialCommunityIcons style={{fontSize:20}} name="plus"/>Create TrapLine</Text></Link>
        </View>
        </>
    )
}

const styles = StyleSheet.create({
  view:{
    padding:5,
     display:'flex',
    flexDirection:'row',
    flexWrap:'wrap',
    alignItems:'center',
    justifyContent:'space-between',
    gap:8,
    
  }
})