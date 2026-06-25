"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authMiddleware = authMiddleware;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const AppError_1 = require("../errors/AppError");
function authMiddleware(req, _res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        throw new AppError_1.AppError('Token não informado.', 401);
    }
    const [, token] = authHeader.split(' ');
    if (!token) {
        throw new AppError_1.AppError('Token inválido.', 401);
    }
    try {
        const decoded = jsonwebtoken_1.default.verify(token, process.env.JWT_SECRET || 'dev-secret');
        req.user = {
            id: decoded.sub,
            role: decoded.role
        };
        return next();
    }
    catch {
        throw new AppError_1.AppError('Token inválido.', 401);
    }
}
