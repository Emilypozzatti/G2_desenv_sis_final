"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorMiddleware = errorMiddleware;
const client_1 = require("@prisma/client");
const zod_1 = require("zod");
const AppError_1 = require("../errors/AppError");
function errorMiddleware(error, _req, res, _next) {
    if (error instanceof AppError_1.AppError) {
        return res.status(error.statusCode).json({ message: error.message });
    }
    if (error instanceof zod_1.ZodError) {
        return res.status(400).json({
            message: 'Erro de validação.',
            issues: error.flatten().fieldErrors
        });
    }
    if (error instanceof client_1.Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2002') {
            return res.status(409).json({ message: 'Registro duplicado.' });
        }
        if (error.code === 'P2025') {
            return res.status(404).json({ message: 'Registro não encontrado.' });
        }
    }
    console.error(error);
    return res.status(500).json({ message: 'Erro interno do servidor.' });
}
