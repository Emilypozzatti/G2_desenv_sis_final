import { Role } from '@prisma/client';
import { Router } from 'express';
import { adoptionController } from '../controllers/adoptionController';
import { authMiddleware } from '../middlewares/authMiddleware';
import { roleMiddleware } from '../middlewares/roleMiddleware';
import { asyncHandler } from '../utils/asyncHandler';

export const adoptionRoutes = Router();

adoptionRoutes.post('/', authMiddleware, asyncHandler(adoptionController.create));
adoptionRoutes.get('/me', authMiddleware, asyncHandler(adoptionController.listMine));
adoptionRoutes.get('/', authMiddleware, roleMiddleware(Role.ADMIN), asyncHandler(adoptionController.listAll));
adoptionRoutes.patch('/:id/status', authMiddleware, roleMiddleware(Role.ADMIN), asyncHandler(adoptionController.updateStatus));
