"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.roleMiddleware = roleMiddleware;
const AppError_1 = require("../errors/AppError");
function roleMiddleware(role) {
    return (req, _res, next) => {
        if (!req.user) {
            throw new AppError_1.AppError('Usuário não autenticado.', 401);
        }
        if (req.user.role !== role) {
            throw new AppError_1.AppError('Acesso negado.', 403);
        }
        return next();
    };
}
