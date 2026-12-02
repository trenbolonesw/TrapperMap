import { StyleSheet } from "react-native";

export const DashLayoutstyles = StyleSheet.create({
  container: {
   
    backgroundColor: '#eff0f1',
    justifyContent: 'center',
    alignItems: 'center',
   
   flex:1,
  },
 
  title: {
    color:'#080808',
    textAlign: 'center',
    fontFamily:'sans-serif'
  },
  code: {
    textTransform: 'uppercase',
  },

  scrollview:{
        flex: 1,
  },

 DashBoardCardLarge:{
 
  backgroundColor:'#1d1d2b',
   width:'45%',
  
   borderStyle:'solid',
   borderWidth:2,
   borderColor:'#0000',
    padding:3,
    paddingBottom:20,
   alignItems:'center',
   borderRadius:50,
   overflow:'hidden'
   
 },

 DashBoardCardSmall:{
  backgroundColor:'#170c41',
   borderStyle:'solid',
   borderWidth:2,
   borderColor:'#0000',
    padding:10,
    justifyContent:'center',
   alignItems:'center',
   borderRadius:20,
   
 },

 DashBoardCardText:{
  
   fontSize:18,
   fontWeight:600,
   color:'#ffff',
   
   
 },
 
 DataTextStyle:{
  marginTop:25,
  fontSize:30,
   fontWeight:300,
   color:'#ffff',
   backgroundColor:'#333361',
   borderRadius:20,
   padding:10
 },
 iconStyle:{
  fontSize:40,
 color:'#d0d6e2'
 }
 
});