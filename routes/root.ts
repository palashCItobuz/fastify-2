import { FastifyInstance } from 'fastify';
export default async function rootRoutes(fastify: FastifyInstance) {
  fastify.get('/', async () => {
    const result = await fastify.knex.raw('SELECT 1');
    return {
      hello: 'world',
      dbConnected: result.rowCount, // Just to show connection is available
    };
  });

  fastify.get('/health', async () => {
    return { status: 'ok', uptime: process.uptime() };
  });
}