import { Entity,OneToMany,ManyToOne,Property, } from "@mikro-orm/decorators/legacy";
import { baseSchema } from "../common/base.entity.js";
import { TrapMarkerSchema } from "../TrapMarker/trapMarker.entity.js";
import { Collection } from "@mikro-orm/core";
@Entity()
export class TrapLineSchema extends baseSchema{
 
  @Property({type:'string'})
  name!:string;

  @Property({type:'string'})
 description?:string;


  @OneToMany(() =>  TrapMarkerSchema,trapline => trapline.TrapLine)
  trapMarker = new Collection<TrapMarkerSchema>(this)    

}