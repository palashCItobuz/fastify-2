import fp from 'fastify-plugin';
import fastifyEnv, { type FastifyEnvOptions } from '@fastify/env';
import { FastifyInstance } from 'fastify';

export default fp<FastifyEnvOptions>(async (fastify: FastifyInstance) => {
  const schema = {
    type: 'object',
    required: [
      'APP_PORT',
      'DB_HOST',
      'DB_PORT',
      'DB_USER',
      'DB_PASSWORD',
      'DB_NAME',
      'ATLAS_PROJECT_ID',
      'ATLAS_PROJECT_PRIVATE_KEY',
      'ATLAS_PROJECT_PUBLIC_KEY',
      'JWT_SECRET',
      'REFRESH_SECRET'
    ],
    properties: {
      APP_PORT: { type: 'number', default: 3000 },
      DB_HOST: { type: 'string', default: 'localhost' },
      DB_PORT: { type: 'number', default: 5432 },
      DB_USER: { type: 'string', default: 'root' },
      DB_PASSWORD: { type: 'string', default: 'password' },
      DB_NAME: { type: 'string', default: 'fightoflighthouse' },
      ATLAS_PROJECT_ID: { type: 'string', default: '' },
      ATLAS_PROJECT_PRIVATE_KEY: { type: 'string', default: '' },
      ATLAS_PROJECT_PUBLIC_KEY: { type: 'string', default: '' },
      JWT_SECRET: { type: 'string', default: '' },
      REFRESH_SECRET: { type: 'string', default: '' }
    }
  };

  const options = {
    confKey: 'config',
    schema,
    dotenv: true
  };

  fastify.register(fastifyEnv, options);
}, {
  name: 'envs-setup'
});