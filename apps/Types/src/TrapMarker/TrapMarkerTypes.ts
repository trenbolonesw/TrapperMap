

export enum TrapCategory {
   CONNIBEAR = 'connibear',
  FLOAT = 'float',
 POWERSNARE = 'powersnare'
}

export interface TrapMarkerType {
  id:number,
   name:string,
   description:string,
}



 export type TrapMarkerPropsType = {
    id:number,
     trapCategory:TrapCategory,
   latitude:number,
   longitude:number,
   isChecked:boolean,
   offTrapLine:boolean,
}
