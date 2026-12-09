import { CircleLayerSpecification, FillLayerSpecification } from 'maplibre-gl';
import { StyleSpecification,GeoJSONSourceSpecification } from 'maplibre-gl';
import { StyleSheet } from 'react-native';

export const parkLayer: FillLayerSpecification = {
  id: 'landuse_park',
  type: 'fill',
  source: 'vector',
  'source-layer': 'landuse',
  filter: ['==', 'class', 'park'],
  paint: {
    'fill-color': '#4E3FC8'
  }
};

const API_KEY = process.env.EXPO_PUBLIC_ARGIS_API_KEY

//           tiles: [
//     'https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
//   ],

export const MAP_STYLE: StyleSpecification = {
  version: 8,
  projection:{type:'globe'},
  sources: {
 
    satelliteSource:{
       'type': 'raster',
            tiles: [
                
    `https://ibasemaps-api.arcgis.com/arcgis/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}?token=${API_KEY}`
  ],
            'tileSize': 512,
            maxzoom:21,
            minzoom:0
        
    },
    terrainSource: {
        maxzoom:12,
                    type: 'raster-dem',
                    url: 'https://tiles.mapterhorn.com/tilejson.json',
                  
                },
                hillshadeSource: {
                    maxzoom:12,
                    type: 'raster-dem',
                    url: 'https://tiles.mapterhorn.com/tilejson.json',
                    
                },
                'urban-areas':{
                    type:'geojson',
                    'data':
            'https://d2ad6b4ur7yvpq.cloudfront.net/naturalearth-3.3.0/ne_50m_urban_areas.geojson'

                }

  },
   terrain: {
    source: 'terrainSource',
    exaggeration: 1,
  },

 
  
  sky: {
    
 'atmosphere-blend': [
                    'interpolate',
                    ['linear'],
                    ['zoom'],
                    0, 1,
                    2, 0
                    
                ],
  },
 

  layers: [
    {

        
      id: 'satellite',
                type: 'raster',
                source: 'satelliteSource',
                layout: { visibility: 'visible' },
                paint: { 'raster-opacity': 1 },
              
                minzoom:0
                
                
    },

    {
                id: 'hills',
                type: 'hillshade',
                source: 'hillshadeSource',
                layout: {visibility: 'visible'},
                paint: {'hillshade-shadow-color': '#473B24'},
             
                
            },
            {
             id:'urban-areas-fill',
             type:'fill',
             source: 'urban-areas',
            layout: {},
             paint: {
                'fill-color': 'rgb(99, 98, 151)',
                'fill-opacity': 0.4
            },

            
            }

            
  ],
 
  
};

export const videoStyle:StyleSpecification = {
    'version': 8,
    
    'sources': {
        'satellite': {
            'type': 'raster',
            'url':'https://api.maptiler.com/tiles/satellite/tiles.json?key=LEsY4CuHdvfbZ7QFwQxa',
            'tileSize': 256,
             'minzoom': 0,
           'maxzoom': 18, 
            
            
        },
        'video': {
            'type': 'video',
            
            'urls': [
                'https://static-assets.mapbox.com/mapbox-gl-js/drone.mp4',
                'https://static-assets.mapbox.com/mapbox-gl-js/drone.webm'
            ],
            'coordinates': [
                [-122.51596391201019, 37.56238816766053],
                [-122.51467645168304, 37.56410183312965],
                [-122.51309394836426, 37.563391708549425],
                [-122.51423120498657, 37.56161849366671]
            ],
            
        }
    },
    'layers': [
        {
          
            'id': 'background',
            'type': 'background',
            'paint': {
                'background-color': 'rgb(4,7,14)'
                
            }
        },
        {
          
            'id': 'satellite',
            'type': 'raster',
            'source': 'satellite'
        },
        {
            'id': 'video',
            'type': 'raster',
            'source': 'video'
            
        }
    ]
};

export const mapStyles = StyleSheet.create({
    view:{
        display:'flex',
        justifyContent:'center',
        alignItems:'center'
    },
    map:{
     width: 300, 
     height: 400,
     borderStyle:'solid',
      borderColor:'#362b2b',
        padding:2,
        borderRadius:1,
        backgroundColor:'#1d1d2b',
        top:20
    },
    marker:{
      color:'#1b597e'
    }
})

export const polygon:GeoJSONSourceSpecification = {
   'type':'geojson',
   'data':{
    'type':'FeatureCollection',
    'features':[
        {'type':'Feature',
            'properties':{},
            'geometry':{
                'type':'Polygon',
            
                'coordinates':[
                       [
                                [-121.353637, 40.584978],
                                [-121.284551, 40.584758],
                                [-121.275349, 40.541646],
                                [-121.246768, 40.541017],
                                [-121.251343, 40.423383],
                                [-121.32687, 40.423768],
                                [-121.360619, 40.43479],
                                [-121.363694, 40.409124],
                                [-121.439713, 40.409197],
                                [-121.439711, 40.423791],
                                [-121.572133, 40.423548],
                                [-121.577415, 40.550766],
                                [-121.539486, 40.558107],
                                [-121.520284, 40.572459],
                                [-121.487219, 40.550822],
                                [-121.446951, 40.56319],
                                [-121.370644, 40.563267],
                                [-121.353637, 40.584978]
                            ]
                ]
                
            }
        },
         {
            'properties':{},
                    'type': 'Feature',
                    'geometry': {
                        'type': 'Point',
                        'coordinates': [-121.415061, 40.506229]
                    }
                },
                {
                    'properties':{},
                    'type': 'Feature',
                    'geometry': {
                        'type': 'Point',
                        'coordinates': [-121.505184, 40.488084]
                    }
                },
                {
                    'properties':{},
                    'type': 'Feature',
                    'geometry': {
                        'type': 'Point',
                        'coordinates': [-121.354465, 40.488737]
                    }
                }
    ]
   }
}