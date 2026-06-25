import { AnimalSex, AnimalStatus, Prisma } from '@prisma/client';
import { prisma } from '../lib/prisma';
import { AppError } from '../errors/AppError';

type AnimalInput = {
  name: string;
  species: string;
  breed?: string;
  age?: number;
  size: string;
  sex?: AnimalSex;
  description?: string;
  status: AnimalStatus;
  imageUrl?: string;
};

export const animalService = {
  async create(data: AnimalInput) {
    return prisma.animal.create({ data });
  },

  async list(filters: { name?: string; species?: string; size?: string; status?: AnimalStatus; page?: number; limit?: number }) {
    const where: Prisma.AnimalWhereInput = {};
    const page = filters.page || 1;
    const limit = filters.limit || 8;

    if (filters.name) {
      where.name = { contains: filters.name, mode: 'insensitive' };
    }

    if (filters.species) {
      where.species = { contains: filters.species, mode: 'insensitive' };
    }

    if (filters.size) {
      where.size = { equals: filters.size, mode: 'insensitive' };
    }

    if (filters.status) {
      where.status = filters.status;
    }

    const [animals, total] = await Promise.all([
      prisma.animal.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit
      }),
      prisma.animal.count({ where })
    ]);

    return {
      data: animals,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit) || 1
      }
    };
  },

  async findById(id: string) {
    const animal = await prisma.animal.findUnique({ where: { id } });

    if (!animal) {
      throw new AppError('Animal não encontrado.', 404);
    }

    return animal;
  },

  async update(id: string, data: Partial<AnimalInput>) {
    await this.findById(id);
    return prisma.animal.update({ where: { id }, data });
  },

  async remove(id: string) {
    await this.findById(id);
    await prisma.animal.delete({ where: { id } });
  }
};
