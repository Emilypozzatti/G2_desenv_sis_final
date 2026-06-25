import { NextFunction, Request, Response } from 'express';
import { Role } from '@prisma/client';
import { AppError } from '../errors/AppError';

export function roleMiddleware(role: Role) {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) {
      throw new AppError('Usuário não autenticado.', 401);
    }

    if (req.user.role !== role) {
      throw new AppError('Acesso negado.', 403);
    }

    return next();
  };
}
