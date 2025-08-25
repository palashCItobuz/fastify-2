import { type FastifyInstance } from 'fastify';
import fp from 'fastify-plugin';
import knex, { Knex } from "knex";

let db: Knex | null = null;

async function dbConnector(fastify: FastifyInstance, opts: any) {
  if (!db) {
    //const environment = process.env.NODE_ENV || "development";
    db = knex({
      client: "pg",
      connection: {
        host: fastify.config.DB_HOST,
        port: Number(fastify.config.DB_PORT),
        user: fastify.config.DB_USER,
        password: fastify.config.DB_PASSWORD,
        database: fastify.config.DB_NAME
      },
      pool: { min: 2, max: 10 },
      migrations: { tableName: "pgmigrations" },
    } as Knex.Config<any>);

    try {
      await db.raw("SELECT 1+1 AS result");
      fastify.log.info("✅ Connected to PostgreSQL via Knex");
    } catch (err) {
      fastify.log.error({ err }, "❌ Knex connection failed");
      throw err;
    }

    fastify.log.info('✅ PostgreSQL decorated fastify');
    fastify.decorate("knex", db);

    fastify.addHook("onClose", async () => {
      if (db) {
        await db.destroy();
        fastify.log.info("🛑 Knex connection closed");
        db = null;
      }
    });
  } else {
    fastify.log.info('♻️ Reusing existing PostgreSQL pool');
  }
}

export default fp(dbConnector, {
  name: 'pg-connector',
  dependencies: ['envs-setup']
});