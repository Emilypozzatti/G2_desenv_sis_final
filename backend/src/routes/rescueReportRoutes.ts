import { Role } from '@prisma/client';
import { Router } from 'express';
import { rescueReportController } from '../controllers/rescueReportController';
import { authMiddleware } from '../middlewares/authMiddleware';
import { roleMiddleware } from '../middlewares/roleMiddleware';
import { asyncHandler } from '../utils/asyncHandler';

export const rescueReportRoutes = Router();

rescueReportRoutes.post('/', authMiddleware, asyncHandler(rescueReportController.create));
rescueReportRoutes.get('/me', authMiddleware, asyncHandler(rescueReportController.listMine));
rescueReportRoutes.get('/', authMiddleware, roleMiddleware(Role.ADMIN), asyncHandler(rescueReportController.listAll));
rescueReportRoutes.patch('/:id/status', authMiddleware, roleMiddleware(Role.ADMIN), asyncHandler(rescueReportController.updateStatus));
