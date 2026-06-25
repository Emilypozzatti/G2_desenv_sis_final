import { AdoptionStatus, AnimalStatus } from '@prisma/client';
import { prisma } from '../lib/prisma';
import { AppError } from '../errors/AppError';

export const adoptionService = {
  async create(userId: string, data: { animalId: string; message?: string }) {
    const animal = await prisma.animal.findUnique({ where: { id: data.animalId } });

    if (!animal) {
      throw new AppError('Animal não encontrado.', 404);
    }

    if (animal.status === AnimalStatus.ADOPTED) {
      throw new AppError('Animais adotados não podem receber novas solicitações.', 400);
    }

    const exists = await prisma.adoptionRequest.findUnique({
      where: {
        userId_animalId: {
          userId,
          animalId: data.animalId
        }
      }
    });

    if (exists) {
      throw new AppError('Você já solicitou a adoção deste animal.', 409);
    }

    return prisma.adoptionRequest.create({
      data: {
        userId,
        animalId: data.animalId,
        message: data.message
      },
      include: {
        animal: true,
        user: { select: { id: true, name: true, email: true, role: true, createdAt: true, updatedAt: true } }
      }
    });
  },

  async listByUser(userId: string) {
    return prisma.adoptionRequest.findMany({
      where: { userId },
      include: { animal: true },
      orderBy: { createdAt: 'desc' }
    });
  },

  async listAll() {
    return prisma.adoptionRequest.findMany({
      include: {
        animal: true,
        user: { select: { id: true, name: true, email: true, role: true, createdAt: true, updatedAt: true } }
      },
      orderBy: { createdAt: 'desc' }
    });
  },

  async updateStatus(id: string, status: AdoptionStatus) {
    const request = await prisma.adoptionRequest.findUnique({
      where: { id },
      include: { animal: true }
    });

    if (!request) {
      throw new AppError('Solicitação não encontrada.', 404);
    }

    if (request.status !== AdoptionStatus.PENDING) {
      throw new AppError('Esta solicitação já foi analisada e não pode ser alterada.', 400);
    }

    if (status === AdoptionStatus.APPROVED && request.animal.status === AnimalStatus.ADOPTED) {
      throw new AppError('Este animal já foi adotado.', 400);
    }

    return prisma.$transaction(async (tx) => {
      const updated = await tx.adoptionRequest.update({
        where: { id },
        data: { status },
        include: {
          animal: true,
          user: { select: { id: true, name: true, email: true, role: true, createdAt: true, updatedAt: true } }
        }
      });

      if (status === AdoptionStatus.APPROVED) {
        await tx.animal.update({
          where: { id: request.animalId },
          data: { status: AnimalStatus.ADOPTED }
        });
      }

      return updated;
    });
  }
};
