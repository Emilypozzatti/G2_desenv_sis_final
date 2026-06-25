"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rescueReportController = void 0;
const client_1 = require("@prisma/client");
const zod_1 = require("zod");
const AppError_1 = require("../errors/AppError");
const rescueReportService_1 = require("../services/rescueReportService");
const createSchema = zod_1.z.object({
    description: zod_1.z.string().min(1),
    location: zod_1.z.string().min(1)
});
const statusSchema = zod_1.z.object({
    status: zod_1.z.nativeEnum(client_1.RescueStatus)
});
exports.rescueReportController = {
    async create(req, res) {
        if (!req.user) {
            throw new AppError_1.AppError('Usuário não autenticado.', 401);
        }
        const data = createSchema.parse(req.body);
        const report = await rescueReportService_1.rescueReportService.create(req.user.id, data);
        return res.status(201).json(report);
    },
    async listMine(req, res) {
        if (!req.user) {
            throw new AppError_1.AppError('Usuário não autenticado.', 401);
        }
        const reports = await rescueReportService_1.rescueReportService.listByUser(req.user.id);
        return res.json(reports);
    },
    async listAll(_req, res) {
        const reports = await rescueReportService_1.rescueReportService.listAll();
        return res.json(reports);
    },
    async updateStatus(req, res) {
        const { status } = statusSchema.parse(req.body);
        const report = await rescueReportService_1.rescueReportService.updateStatus(req.params.id, status);
        return res.json(report);
    }
};
