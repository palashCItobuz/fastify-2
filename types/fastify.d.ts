import 'fastify';
import { type Pool } from 'pg';

declare module 'fastify' {
  interface FastifyInstance {
    knex: any;
    config: Knex.Config<any>;
  }
}