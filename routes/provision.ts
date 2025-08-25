import { FastifyInstance } from 'fastify';
import { provisionController } from '../controllers/provisionController';

export default async function provisionRoutes(fastify: FastifyInstance) {
  fastify.get('/provision', provisionController);
}