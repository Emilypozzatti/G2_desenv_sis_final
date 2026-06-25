import { Role } from '@prisma/client';
import { Router } from 'express';
import { animalController } from '../controllers/animalController';
import { authMiddleware } from '../middlewares/authMiddleware';
import { roleMiddleware } from '../middlewares/roleMiddleware';
import { asyncHandler } from '../utils/asyncHandler';

export const animalRoutes = Router();

animalRoutes.get('/', asyncHandler(animalController.list));
animalRoutes.get('/:id', asyncHandler(animalController.findById));
animalRoutes.post('/', authMiddleware, roleMiddleware(Role.ADMIN), asyncHandler(animalController.create));
animalRoutes.put('/:id', authMiddleware, roleMiddleware(Role.ADMIN), asyncHandler(animalController.update));
animalRoutes.delete('/:id', authMiddleware, roleMiddleware(Role.ADMIN), asyncHandler(animalController.remove));
