import { ColumnDefinitions, MigrationBuilder } from 'node-pg-migrate';

export const shorthands: ColumnDefinitions | undefined = undefined;

export async function up(pgm: MigrationBuilder): Promise<void> {
  pgm.createTable('users', {
    id: 'id',
    name: { type: 'varchar(1000)', notNull: true },
    email: { type: 'varchar(1000)', notNull: true, unique: true },
    password_hash: { type: 'text', notNull: true },
    created_at: { type: 'timestamp', default: pgm.func('current_timestamp'), notNull: true }
  });
};

export async function down(pgm: MigrationBuilder): Promise<void> {
  pgm.dropTable('users');
};