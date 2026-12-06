import { Migration } from '@mikro-orm/migrations';

export class Migration20261204010349 extends Migration {

  override name = 'Migration20261204010349';

  override up(): void | Promise<void> {
    this.addSql(`alter table "trap_marker_schema" alter column "latitude" type numeric(10,2) using ("latitude"::numeric(10,2));`);
    this.addSql(`alter table "trap_marker_schema" alter column "longitude" type numeric(10,2) using ("longitude"::numeric(10,2));`);
  }

  override down(): void | Promise<void> {
    this.addSql(`alter table "trap_marker_schema" alter column "latitude" type numeric(10,0) using ("latitude"::numeric(10,0));`);
    this.addSql(`alter table "trap_marker_schema" alter column "longitude" type numeric(10,0) using ("longitude"::numeric(10,0));`);
  }

}
