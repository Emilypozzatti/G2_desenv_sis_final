"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.animalService = void 0;
const prisma_1 = require("../lib/prisma");
const AppError_1 = require("../errors/AppError");
exports.animalService = {
    async create(data) {
        return prisma_1.prisma.animal.create({ data });
    },
    async list(filters) {
        const where = {};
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
            prisma_1.prisma.animal.findMany({
                where,
                orderBy: { createdAt: 'desc' },
                skip: (page - 1) * limit,
                take: limit
            }),
            prisma_1.prisma.animal.count({ where })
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
    async findById(id) {
        const animal = await prisma_1.prisma.animal.findUnique({ where: { id } });
        if (!animal) {
            throw new AppError_1.AppError('Animal não encontrado.', 404);
        }
        return animal;
    },
    async update(id, data) {
        await this.findById(id);
        return prisma_1.prisma.animal.update({ where: { id }, data });
    },
    async remove(id) {
        await this.findById(id);
        await prisma_1.prisma.animal.delete({ where: { id } });
    }
};
