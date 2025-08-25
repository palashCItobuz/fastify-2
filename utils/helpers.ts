import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export function generateAccessToken(user: { id: number; email: string }) {
  return jwt.sign(
    { userId: user.id, email: user.email },
    process.env.JWT_SECRET || '67175eb51ff67f53259176d223',
    { expiresIn: '1h' }
  );
}

export function generateRefreshToken(user: { id: number; email: string }) {
  return jwt.sign(
    { userId: user.id, email: user.email },
    process.env.REFRESH_SECRET || '4mVt8hOT97mQq39cEcMUHR4AjA',
    { expiresIn: '30d' }
  );
}