


import React, {  useState,useRef,useEffect } from 'react'
import { View,Text } from 'react-native'
import {  mapStyles } from '@/utils/mapstyles'
import { FeatureCollection} from 'geojson'
import {Map,Layer,Marker,
  FullscreenControl,
  GeolocateControl,
TerrainControl,
  useMap,
  Source,
  ScaleControl,



} from '@vis.gl/react-maplibre'
import * as turf from '@turf/turf'
import {MapProvider} from '@vis.gl/react-maplibre';
import {  setWorkerUrl } from 'maplibre-gl';


import 'maplibre-gl/dist/maplibre-gl.css'; // See notes below
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { LayerProps } from '@vis.gl/react-maplibre'
import { useCoords } from '@/utils/useCoords'

import { MAP_STYLE } from '@/utils/mapstyles';
import { TrapMarkerPropsType } from '@trappermap/types'

if (typeof window !== 'undefined') {
  setWorkerUrl('/maplibre/maplibre-gl-worker.mjs');
}


type mapProps = {
  data:TrapMarkerPropsType[]
}


export function Mapping({data}:mapProps){


useEffect(() => {
console.log('MAPPING DATA:', data);
},[data])

















const {coords} = useCoords()



 
type coords = {
  longitude:number,
  latitude:number,
  zoom:number
}



 const [viewState, setViewState] = useState({
   longitude: -100,
    latitude: 40,
    zoom: 3.5,
  
 })

  

 




return (
    <>
    <View style={mapStyles.view}>
       
 <MapProvider>

   <Map
  
    style={mapStyles.map}
    mapStyle={MAP_STYLE}
    
    {...viewState}
    onMove={evt => setViewState(evt.viewState)}
    
  >
   
    <FullscreenControl/>
    <GeolocateControl 
    positionOptions={{
    enableHighAccuracy: true,
    timeout: 15000,
    maximumAge: 0,
  }}
  trackUserLocation={true}
  showUserLocation={true}
  showAccuracyCircle={true}

    />
    <TerrainControl source='terrainSource'/>
   {data && 
    data.map((trap) => (
      <Marker latitude={trap.latitude} longitude={trap.longitude}><MaterialCommunityIcons size={20} style={mapStyles.marker} name='paw'/></Marker>
    ))
   }
   {coords && 
   <Marker latitude={coords?.lat} longitude={coords?.lon}/>
}
    <ScaleControl />
  </Map>
</MapProvider>
    </View>
    </>
)
}

