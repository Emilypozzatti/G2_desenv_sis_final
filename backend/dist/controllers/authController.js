"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authController = void 0;
const zod_1 = require("zod");
const authService_1 = require("../services/authService");
const AppError_1 = require("../errors/AppError");
const registerSchema = zod_1.z.object({
    name: zod_1.z.string().min(2),
    email: zod_1.z.string().email(),
    password: zod_1.z.string().min(6)
});
const loginSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    password: zod_1.z.string().min(6)
});
exports.authController = {
    async register(req, res) {
        const data = registerSchema.parse(req.body);
        const user = await authService_1.authService.register(data);
        return res.status(201).json(user);
    },
    async login(req, res) {
        const data = loginSchema.parse(req.body);
        const result = await authService_1.authService.login(data);
        return res.json(result);
    },
    async me(req, res) {
        if (!req.user) {
            throw new AppError_1.AppError('Usuário não autenticado.', 401);
        }
        const user = await authService_1.authService.me(req.user.id);
        return res.json(user);
    }
};
