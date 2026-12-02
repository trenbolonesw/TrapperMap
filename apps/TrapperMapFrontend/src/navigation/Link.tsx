import { Link,usePathname, RelativePathString, ExternalPathString, Href } from "expo-router"
import { StyleSheet } from "react-native"

type NavLinkType = {
    pathName:string,
    href:Href
}

export default function NavLink({href,pathName}:NavLinkType){

 const path = usePathname()

console.log("Current path:", path);
  console.log("Link href:", href);

 
    return(
        <Link style={path === href ? styles.Active :styles.Link} href={href}>{pathName}</Link>
    )
}

const styles = StyleSheet.create({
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
        borderWidth:1,
        borderColor:'#1e83c7',
        padding:4,
        borderRadius:10,
        backgroundColor:'#1d1d2b',
        color:'#FFFF',
        fontWeight:600,
        fontFamily:'sans-serif',
        fontSize:20 
    }
})
    

