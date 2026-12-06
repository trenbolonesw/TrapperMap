import { useState, useCallback, useEffect } from 'react';
import { TrapMarkerPropsType } from '@trappermap/types';


const url = process.env.EXPO_PUBLIC_TRAPS_API

export const useTraps = () => {


 const [traps,setTraps] = useState<TrapMarkerPropsType[]>([])



  const sendRequest = useCallback(
    async () => {
    
    

      try {
        const response = await fetch(`${url}`);
       
        const res = await response.json()
        


        setTraps(res.items)
        
        

       

    
        return response;
      } catch (err) {
        console.log('could not fetch data')
        throw err;
      }
    },
    []
  );
   
  useEffect(() => {
     sendRequest()
  },[sendRequest])



 

  return {traps};
};