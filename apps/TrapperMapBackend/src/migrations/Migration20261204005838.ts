import { Migration } from '@mikro-orm/migrations';

export class Migration20261204005838 extends Migration {

  override name = 'Migration20261204005838';

  override up(): void | Promise<void> {
    this.addSql(`alter table "trap_marker_schema" alter column "latitude" type numeric(10,0) using ("latitude"::numeric(10,0));`);
    this.addSql(`alter table "trap_marker_schema" alter column "longitude" type numeric(10,0) using ("longitude"::numeric(10,0));`);
  }

  override down(): void | Promise<void> {
    this.addSql(`alter table "trap_marker_schema" alter column "latitude" type int using ("latitude"::int);`);
    this.addSql(`alter table "trap_marker_schema" alter column "longitude" type int using ("longitude"::int);`);
  }

}
