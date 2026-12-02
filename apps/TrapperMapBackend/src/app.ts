import {  PopulateHint, RequestContext } from '@mikro-orm/core';
import { fastify } from 'fastify';
import { initORM } from './db.js';
import cors from '@fastify/cors'
import {  TrapMarkerSchema } from './modules/TrapMarker/trapMarker.entity.js';
import { TrapCategory } from '@trappermap/types';
import { TrapLineSchema } from './modules/TrapLine/trapLine.entity.js';
export async function bootstrap(port = 3001) {
  const db = await initORM();
  
  const app = fastify();

  await app.register(cors, {
  origin: true,
});
  // register request context hook
  app.addHook('onRequest', (request, reply, done) => {
    RequestContext.create(db.em, done);
  });

  // shut down the connection when closing the app
  app.addHook('onClose', async () => {
    await db.orm.close();
  });

  // register routes here
  app.get('/traps', async request => {
    const { limit, offset } = request.query as { limit?: number; offset?: number };
     
   

    const [items, total] = await db.TrapMarker.findAndCount({}, {
      limit, offset,
    });

    return { items, total };
  });

  type trapReqBody = {
   
    trapCategory:TrapCategory,
   latitude:number,
   longitude:number,
   isChecked:boolean,
   offTrapLine:boolean,
   TrapLine:number
  }


  app.get('/trapLines',async request => {


  


   const TrapLines = await db.em.find(TrapLineSchema,{trapMarker:{}},{
    populate:['trapMarker'],
    populateWhere:PopulateHint.INFER
   })
  

    
   return {
  
    data:TrapLines
   }
  })




  app.get<{ Params: { id: number } }>('/trapLines/:id', async request => {

    const {id} = request.params
         
     const TrapLines = await db.em.findOneOrFail( TrapLineSchema,{id:id },{
    populate:['trapMarker'],
    
    populateWhere:PopulateHint.INFER
   })
  

    
   return {
  
    data:TrapLines,
   
   }

  })



  app.get<{ Params: { id: number } }>('/trap/:id', async request => {

    const {id} = request.params
         
     const Trap = await db.em.findOneOrFail( TrapMarkerSchema,{
   id:id
   })
  

    
   return {
  
    data:Trap
   }
  })

  app.post('/newTrap', async request => {
    const {trapCategory,
          latitude,
            longitude,isChecked,offTrapLine,TrapLine:trapLineId} = request.body as trapReqBody

   

        const trapline = await db.em.findOneOrFail(TrapLineSchema,{id:trapLineId})

            const newTrap =  db.TrapMarker.create({
             trapCategory:trapCategory,
             latitude:latitude,
             longitude:longitude,
             isChecked:isChecked,
             offTrapLine:offTrapLine,
             TrapLine:trapline
            })
              await db.em.flush()
            return newTrap
  })


  type trapLineReqBody = {
   
    name:string,
    description:string,
    offTrapLine:boolean
  }

    app.post('/newTrapLine', async request => {
    const {name,
          description,
          offTrapLine
            } = request.body as trapLineReqBody

            const newTrapLine =  db.TrapLine.create({
             name:name,
             description:description,
            })
              await db.em.flush()
            return newTrapLine
  })

  

  app.put<{ Params: { id: number } }>('/editTrap/:id',async request => {
     const {
      
      trapCategory,
          latitude,
            longitude,
          isChecked
          } = request.body as trapReqBody

              const {id} = request.params

          db.TrapMarker.findOneOrFail({id:id})  

          const updatedTrap = db.em.nativeUpdate(
            TrapMarkerSchema,
            {id},
            {
            trapCategory:trapCategory,
            latitude:latitude,
            longitude:longitude,
            isChecked:isChecked
          })

          await db.em.flush()
          return updatedTrap
  })


  app.delete<{ Params: { id: number } }>(('/:id'),async request => {
         const {id} = request.params

          const trap = db.TrapMarker.findOneOrFail({id:id})  
           
          db.em.nativeDelete(
            TrapMarkerSchema,
            id,
          
          )
          return trap
          
  })

  const url = await app.listen({ port,host: '0.0.0.0'});

  return { app, url };
}