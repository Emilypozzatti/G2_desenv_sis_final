import { RescueStatus } from '@prisma/client';
import { Request, Response } from 'express';
import { z } from 'zod';
import { AppError } from '../errors/AppError';
import { rescueReportService } from '../services/rescueReportService';

const createSchema = z.object({
  description: z.string().min(1),
  location: z.string().min(1)
});

const statusSchema = z.object({
  status: z.nativeEnum(RescueStatus)
});

export const rescueReportController = {
  async create(req: Request, res: Response) {
    if (!req.user) {
      throw new AppError('Usuário não autenticado.', 401);
    }

    const data = createSchema.parse(req.body);
    const report = await rescueReportService.create(req.user.id, data);
    return res.status(201).json(report);
  },

  async listMine(req: Request, res: Response) {
    if (!req.user) {
      throw new AppError('Usuário não autenticado.', 401);
    }

    const reports = await rescueReportService.listByUser(req.user.id);
    return res.json(reports);
  },

  async listAll(_req: Request, res: Response) {
    const reports = await rescueReportService.listAll();
    return res.json(reports);
  },

  async updateStatus(req: Request, res: Response) {
    const { status } = statusSchema.parse(req.body);
    const report = await rescueReportService.updateStatus(req.params.id, status);
    return res.json(report);
  }
};
