import { Entity,Property,Enum, ManyToOne } from "@mikro-orm/decorators/legacy";

import { baseSchema } from "../common/base.entity.js";
import { TrapLineSchema } from "../TrapLine/trapLine.entity.js";
import { TrapCategory } from "@trappermap/types";

@Entity()
export class TrapMarkerSchema extends baseSchema{
 
 @Enum(() => TrapCategory)
    trapCategory!:TrapCategory;

    @Property({type:'boolean'})
    isChecked!:boolean;
    
     @Property({type:'boolean'})
     offTrapLine!:boolean;

    @Property({type:'decimal',precision: 10, scale: 2})
    latitude!:number;
    @Property({type:'decimal',precision: 10, scale: 2})
    longitude!:number;
    @ManyToOne(() => TrapLineSchema)
    TrapLine!:TrapLineSchema
}