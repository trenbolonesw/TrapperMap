import { EntityManager, EntityRepository, MikroORM} from '@mikro-orm/postgresql';
import { type Options } from '@mikro-orm/postgresql';
import { TrapMarkerSchema } from './modules/TrapMarker/trapMarker.entity.js';
import { TrapLineSchema } from './modules/TrapLine/trapLine.entity.js';
import config from './mikro-orm.config.js'


export interface Services {
    orm:MikroORM,
    em:EntityManager,
    TrapMarker:EntityRepository<TrapMarkerSchema>
    TrapLine:EntityRepository<TrapLineSchema>
}

let cache: Services;

export async function initORM(options?: Partial<Options>): Promise<Services> {
  if (cache) {
    return cache;
  }

  const orm = await MikroORM.init({
    ...config,
    ...options,
  });

  
  return (cache = {
    orm,
    em:orm.em,
    TrapMarker:orm.em.getRepository(TrapMarkerSchema),
    TrapLine:orm.em.getRepository(TrapLineSchema)
  })

}