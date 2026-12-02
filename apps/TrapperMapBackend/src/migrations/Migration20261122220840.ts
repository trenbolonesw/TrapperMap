import { Migration } from '@mikro-orm/migrations';

export class Migration20261122220840 extends Migration {

  override name = 'Migration20261122220840';

  override up(): void | Promise<void> {
    this.addSql(`create table "trap_line_schema" ("id" serial primary key, "created_at" timestamptz not null, "updated_at" timestamptz not null, "name" varchar(255) not null, "description" varchar(255) not null);`);

    this.addSql(`create table "trap_marker_schema" ("id" serial primary key, "created_at" timestamptz not null, "updated_at" timestamptz not null, "trap_category" text not null, "is_checked" boolean not null, "off_trap_line" boolean not null, "latitude" int not null, "longitude" int not null, "trap_line_id" int not null);`);

    this.addSql(`alter table "trap_marker_schema" add constraint "trap_marker_schema_trap_line_id_foreign" foreign key ("trap_line_id") references "trap_line_schema" ("id");`);
    this.addSql(`alter table "trap_marker_schema" add constraint "trap_marker_schema_trap_category_check" check ("trap_category" in ('connibear', 'float', 'powersnare'));`);
  }

  override down(): void | Promise<void> {
    this.addSql(`alter table "trap_marker_schema" drop constraint "trap_marker_schema_trap_line_id_foreign";`);

    this.addSql(`drop table if exists "trap_line_schema" cascade;`);
    this.addSql(`drop table if exists "trap_marker_schema" cascade;`);
  }

}
