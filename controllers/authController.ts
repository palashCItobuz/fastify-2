import { FastifyReply, FastifyRequest } from 'fastify';
import { authService } from '../services/authService';
import { ConflictError } from '../utils/errors';

export const registerController = async (request: FastifyRequest, reply: FastifyReply) => {
  const { email, password, name } = request.body as { email: string; password: string; name: string };
  try {
    const user = await authService.register(request.server.knex, { email, password, name });
    return { user };
  } catch (err: any) {
    if (err.code === '23505') throw ConflictError('Email already registered');
    throw err;
  }
}

export const loginController = async (request: FastifyRequest, reply: FastifyReply) => {
  const { email, password } = request.body as { email: string; password: string };
  try {
    const { accessToken, refreshToken } = await authService.login(request.server.knex, { email, password });
    return {
      accessToken: accessToken,
      refreshToken: refreshToken,
    };
  } catch (err: any) {
    if (err.code === '23505') throw ConflictError('Email already registered');
    throw err;
  }
}