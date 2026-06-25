import { AdoptionStatus } from '@prisma/client';
import { Request, Response } from 'express';
import { z } from 'zod';
import { AppError } from '../errors/AppError';
import { adoptionService } from '../services/adoptionService';

const createSchema = z.object({
  animalId: z.string().uuid(),
  message: z.string().optional()
});

const statusSchema = z.object({
  status: z.enum([AdoptionStatus.APPROVED, AdoptionStatus.REJECTED])
});

export const adoptionController = {
  async create(req: Request, res: Response) {
    if (!req.user) {
      throw new AppError('Usuário não autenticado.', 401);
    }

    const data = createSchema.parse(req.body);
    const adoption = await adoptionService.create(req.user.id, data);
    return res.status(201).json(adoption);
  },

  async listMine(req: Request, res: Response) {
    if (!req.user) {
      throw new AppError('Usuário não autenticado.', 401);
    }

    const adoptions = await adoptionService.listByUser(req.user.id);
    return res.json(adoptions);
  },

  async listAll(_req: Request, res: Response) {
    const adoptions = await adoptionService.listAll();
    return res.json(adoptions);
  },

  async updateStatus(req: Request, res: Response) {
    const { status } = statusSchema.parse(req.body);
    const adoption = await adoptionService.updateStatus(req.params.id, status);
    return res.json(adoption);
  }
};
