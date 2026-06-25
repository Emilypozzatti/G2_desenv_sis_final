import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { Role } from '@prisma/client';
import { prisma } from '../lib/prisma';
import { AppError } from '../errors/AppError';

function sanitizeUser<T extends { password: string }>(user: T) {
  const { password: _password, ...safeUser } = user;
  return safeUser;
}

export const authService = {
  async register(data: { name: string; email: string; password: string }) {
    const exists = await prisma.user.findUnique({ where: { email: data.email } });

    if (exists) {
      throw new AppError('E-mail já cadastrado.', 409);
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = await prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        password: hashedPassword,
        role: Role.USER
      }
    });

    return sanitizeUser(user);
  },

  async login(data: { email: string; password: string }) {
    const user = await prisma.user.findUnique({ where: { email: data.email } });

    if (!user) {
      throw new AppError('E-mail ou senha inválidos.', 401);
    }

    const passwordMatches = await bcrypt.compare(data.password, user.password);

    if (!passwordMatches) {
      throw new AppError('E-mail ou senha inválidos.', 401);
    }

    const token = jwt.sign(
      { role: user.role },
      process.env.JWT_SECRET || 'dev-secret',
      {
        subject: user.id,
        expiresIn: '7d'
      }
    );

    return {
      token,
      user: sanitizeUser(user)
    };
  },

  async me(userId: string) {
    const user = await prisma.user.findUnique({ where: { id: userId } });

    if (!user) {
      throw new AppError('Usuário não encontrado.', 404);
    }

    return sanitizeUser(user);
  }
};
