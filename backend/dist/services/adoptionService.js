"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.adoptionService = void 0;
const client_1 = require("@prisma/client");
const prisma_1 = require("../lib/prisma");
const AppError_1 = require("../errors/AppError");
exports.adoptionService = {
    async create(userId, data) {
        const animal = await prisma_1.prisma.animal.findUnique({ where: { id: data.animalId } });
        if (!animal) {
            throw new AppError_1.AppError('Animal não encontrado.', 404);
        }
        if (animal.status === client_1.AnimalStatus.ADOPTED) {
            throw new AppError_1.AppError('Animais adotados não podem receber novas solicitações.', 400);
        }
        const exists = await prisma_1.prisma.adoptionRequest.findUnique({
            where: {
                userId_animalId: {
                    userId,
                    animalId: data.animalId
                }
            }
        });
        if (exists) {
            throw new AppError_1.AppError('Você já solicitou a adoção deste animal.', 409);
        }
        return prisma_1.prisma.adoptionRequest.create({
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
    async listByUser(userId) {
        return prisma_1.prisma.adoptionRequest.findMany({
            where: { userId },
            include: { animal: true },
            orderBy: { createdAt: 'desc' }
        });
    },
    async listAll() {
        return prisma_1.prisma.adoptionRequest.findMany({
            include: {
                animal: true,
                user: { select: { id: true, name: true, email: true, role: true, createdAt: true, updatedAt: true } }
            },
            orderBy: { createdAt: 'desc' }
        });
    },
    async updateStatus(id, status) {
        const request = await prisma_1.prisma.adoptionRequest.findUnique({
            where: { id },
            include: { animal: true }
        });
        if (!request) {
            throw new AppError_1.AppError('Solicitação não encontrada.', 404);
        }
        if (request.status !== client_1.AdoptionStatus.PENDING) {
            throw new AppError_1.AppError('Esta solicitação já foi analisada e não pode ser alterada.', 400);
        }
        if (status === client_1.AdoptionStatus.APPROVED && request.animal.status === client_1.AnimalStatus.ADOPTED) {
            throw new AppError_1.AppError('Este animal já foi adotado.', 400);
        }
        return prisma_1.prisma.$transaction(async (tx) => {
            const updated = await tx.adoptionRequest.update({
                where: { id },
                data: { status },
                include: {
                    animal: true,
                    user: { select: { id: true, name: true, email: true, role: true, createdAt: true, updatedAt: true } }
                }
            });
            if (status === client_1.AdoptionStatus.APPROVED) {
                await tx.animal.update({
                    where: { id: request.animalId },
                    data: { status: client_1.AnimalStatus.ADOPTED }
                });
            }
            return updated;
        });
    }
};
