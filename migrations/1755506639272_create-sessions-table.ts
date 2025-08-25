import { ColumnDefinitions, MigrationBuilder } from 'node-pg-migrate';

export const shorthands: ColumnDefinitions | undefined = undefined;

export async function up(pgm: MigrationBuilder): Promise<void> {
  pgm.createTable('sessions', {
    id: 'id',
    user_id: { type: 'varchar(1000)', notNull: true },
    token: { type: 'varchar(1000)', notNull: true, unique: true },
    created_at: { type: 'timestamp', default: pgm.func('current_timestamp'), notNull: true },
    expires_at: { type: 'timestamp', notNull: false }
  });
}

export async function down(pgm: MigrationBuilder): Promise<void> {
  pgm.dropTable('sessions');
}
