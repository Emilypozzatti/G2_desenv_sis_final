"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rescueReportService = void 0;
const prisma_1 = require("../lib/prisma");
const AppError_1 = require("../errors/AppError");
exports.rescueReportService = {
    async create(userId, data) {
        return prisma_1.prisma.rescueReport.create({
            data: {
                userId,
                description: data.description,
                location: data.location
            }
        });
    },
    async listByUser(userId) {
        return prisma_1.prisma.rescueReport.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' }
        });
    },
    async listAll() {
        return prisma_1.prisma.rescueReport.findMany({
            include: {
                user: { select: { id: true, name: true, email: true, role: true, createdAt: true, updatedAt: true } }
            },
            orderBy: { createdAt: 'desc' }
        });
    },
    async updateStatus(id, status) {
        const report = await prisma_1.prisma.rescueReport.findUnique({ where: { id } });
        if (!report) {
            throw new AppError_1.AppError('Registro de resgate não encontrado.', 404);
        }
        return prisma_1.prisma.rescueReport.update({
            where: { id },
            data: { status },
            include: {
                user: { select: { id: true, name: true, email: true, role: true, createdAt: true, updatedAt: true } }
            }
        });
    }
};
