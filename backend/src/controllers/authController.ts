import { Request, Response } from 'express';
import { z } from 'zod';
import { authService } from '../services/authService';
import { AppError } from '../errors/AppError';

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6)
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});

export const authController = {
  async register(req: Request, res: Response) {
    const data = registerSchema.parse(req.body);
    const user = await authService.register(data);
    return res.status(201).json(user);
  },

  async login(req: Request, res: Response) {
    const data = loginSchema.parse(req.body);
    const result = await authService.login(data);
    return res.json(result);
  },

  async me(req: Request, res: Response) {
    if (!req.user) {
      throw new AppError('Usuário não autenticado.', 401);
    }

    const user = await authService.me(req.user.id);
    return res.json(user);
  }
};
