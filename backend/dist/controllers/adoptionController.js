"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.adoptionController = void 0;
const client_1 = require("@prisma/client");
const zod_1 = require("zod");
const AppError_1 = require("../errors/AppError");
const adoptionService_1 = require("../services/adoptionService");
const createSchema = zod_1.z.object({
    animalId: zod_1.z.string().uuid(),
    message: zod_1.z.string().optional()
});
const statusSchema = zod_1.z.object({
    status: zod_1.z.enum([client_1.AdoptionStatus.APPROVED, client_1.AdoptionStatus.REJECTED])
});
exports.adoptionController = {
    async create(req, res) {
        if (!req.user) {
            throw new AppError_1.AppError('Usuário não autenticado.', 401);
        }
        const data = createSchema.parse(req.body);
        const adoption = await adoptionService_1.adoptionService.create(req.user.id, data);
        return res.status(201).json(adoption);
    },
    async listMine(req, res) {
        if (!req.user) {
            throw new AppError_1.AppError('Usuário não autenticado.', 401);
        }
        const adoptions = await adoptionService_1.adoptionService.listByUser(req.user.id);
        return res.json(adoptions);
    },
    async listAll(_req, res) {
        const adoptions = await adoptionService_1.adoptionService.listAll();
        return res.json(adoptions);
    },
    async updateStatus(req, res) {
        const { status } = statusSchema.parse(req.body);
        const adoption = await adoptionService_1.adoptionService.updateStatus(req.params.id, status);
        return res.json(adoption);
    }
};
