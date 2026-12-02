import { IconProps } from "@expo/vector-icons/build/createIconSet"
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons"
import { View, ViewStyle,Text, TextStyle } from "react-native"






type DashBoardCardProps = {
    viewStyle:ViewStyle,
    textStyle:TextStyle
    data:{},
    title:string,
    dataStyle:TextStyle,
    iconStyle:TextStyle,
    iconName:keyof typeof MaterialCommunityIcons.glyphMap
}


export default function DashBoardCard({viewStyle,data,textStyle,dataStyle,title,iconStyle,iconName}:DashBoardCardProps){

    return(
   <View style={viewStyle}>
    <MaterialCommunityIcons name={iconName} style={iconStyle}/>
    <Text style={textStyle}>{title}</Text>
    <Text style={dataStyle}>10</Text>
   </View>
    )
}