import { useState,useEffect,useCallback } from "react";

export function useCoords(){

const [coords, setCoords] = useState<{lat: number, lon: number} | null>(null);


const sendRequest = useCallback(
async () => {
if ("geolocation" in navigator) {
  /* geolocation is available */


 
navigator.geolocation.getCurrentPosition((position) => {
setCoords({lat:position.coords.latitude,lon:position.coords.longitude})
 

});
} else {
  /* geolocation IS NOT available */
  console.log('cant get coords')
}

},[])


  useEffect(() => {
     sendRequest()
  },[sendRequest])

return {coords}


}