import { FastifyInstance } from 'fastify';
import fp from 'fastify-plugin';
import { AppError } from '../utils/errors';

export default fp(async function errorHandler(fastify: FastifyInstance) {
  fastify.setErrorHandler((error, request, reply) => {
    if (error instanceof AppError) {
      return reply.code(error.statusCode).send({
        error: error.message,
        details: error.details,
      });
    }

    // Postgres unique violation (example: email already registered)
    if ((error as any).code === '23505') {
      return reply.code(409).send({
        error: 'Duplicate key',
        details: (error as any).detail,
      });
    }

    // Validation errors (from Fastify)
    if ((error as any).validation) {
      return reply.code(400).send({
        error: 'Validation failed',
        details: (error as any).validation,
      });
    }

    // Fallback
    fastify.log.error(error);
    return reply.code(500).send({ error: 'Internal Server Error' });
  });
}, {
  name: 'error-handler',
});
