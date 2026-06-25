"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authService = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const client_1 = require("@prisma/client");
const prisma_1 = require("../lib/prisma");
const AppError_1 = require("../errors/AppError");
function sanitizeUser(user) {
    const { password: _password, ...safeUser } = user;
    return safeUser;
}
exports.authService = {
    async register(data) {
        const exists = await prisma_1.prisma.user.findUnique({ where: { email: data.email } });
        if (exists) {
            throw new AppError_1.AppError('E-mail já cadastrado.', 409);
        }
        const hashedPassword = await bcryptjs_1.default.hash(data.password, 10);
        const user = await prisma_1.prisma.user.create({
            data: {
                name: data.name,
                email: data.email,
                password: hashedPassword,
                role: client_1.Role.USER
            }
        });
        return sanitizeUser(user);
    },
    async login(data) {
        const user = await prisma_1.prisma.user.findUnique({ where: { email: data.email } });
        if (!user) {
            throw new AppError_1.AppError('E-mail ou senha inválidos.', 401);
        }
        const passwordMatches = await bcryptjs_1.default.compare(data.password, user.password);
        if (!passwordMatches) {
            throw new AppError_1.AppError('E-mail ou senha inválidos.', 401);
        }
        const token = jsonwebtoken_1.default.sign({ role: user.role }, process.env.JWT_SECRET || 'dev-secret', {
            subject: user.id,
            expiresIn: '7d'
        });
        return {
            token,
            user: sanitizeUser(user)
        };
    },
    async me(userId) {
        const user = await prisma_1.prisma.user.findUnique({ where: { id: userId } });
        if (!user) {
            throw new AppError_1.AppError('Usuário não encontrado.', 404);
        }
        return sanitizeUser(user);
    }
};
