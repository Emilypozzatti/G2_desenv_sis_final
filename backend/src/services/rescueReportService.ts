import { RescueStatus } from '@prisma/client';
import { prisma } from '../lib/prisma';
import { AppError } from '../errors/AppError';

export const rescueReportService = {
  async create(userId: string, data: { description: string; location: string }) {
    return prisma.rescueReport.create({
      data: {
        userId,
        description: data.description,
        location: data.location
      }
    });
  },

  async listByUser(userId: string) {
    return prisma.rescueReport.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' }
    });
  },

  async listAll() {
    return prisma.rescueReport.findMany({
      include: {
        user: { select: { id: true, name: true, email: true, role: true, createdAt: true, updatedAt: true } }
      },
      orderBy: { createdAt: 'desc' }
    });
  },

  async updateStatus(id: string, status: RescueStatus) {
    const report = await prisma.rescueReport.findUnique({ where: { id } });

    if (!report) {
      throw new AppError('Registro de resgate não encontrado.', 404);
    }

    return prisma.rescueReport.update({
      where: { id },
      data: { status },
      include: {
        user: { select: { id: true, name: true, email: true, role: true, createdAt: true, updatedAt: true } }
      }
    });
  }
};
