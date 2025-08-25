import bcrypt from 'bcrypt';
import { generateAccessToken, generateRefreshToken } from '../utils/helpers';

interface RegisterInput {
  email: string;
  password: string;
  name: string;
}

interface LoginInput {
  email: string;
  password: string;
}

export const authService = {
  async register(knex: any, { email, password, name }: RegisterInput) {
    const hash = await bcrypt.hash(password, 10);
    const [user] = await knex("users")
      .insert({
        email,
        password_hash: hash,
        name
      })
      .returning(["id", "email", "name"]);

    return user;
  },

  async login(knex: any, { email, password }: LoginInput) {
    const user = await knex('users').first('id','email','password_hash').where('email', email);

    if (!user) return { error: 'Invalid email or password' };

    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) return { error: 'Invalid email or password' };

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    return { accessToken, refreshToken };
  }
}