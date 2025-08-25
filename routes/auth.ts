import { FastifyInstance } from 'fastify';
import { registerController, loginController } from '../controllers/authController';

export default async function versionRoutes(fastify: FastifyInstance) {
  fastify.post('/login', loginController);
  fastify.post('/register', registerController);
}