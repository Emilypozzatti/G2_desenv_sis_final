import { Router } from 'express';
import { adoptionRoutes } from './adoptionRoutes';
import { animalRoutes } from './animalRoutes';
import { authRoutes } from './authRoutes';
import { rescueReportRoutes } from './rescueReportRoutes';

export const routes = Router();

routes.get('/health', (_req, res) => res.json({ status: 'ok' }));
routes.use('/auth', authRoutes);
routes.use('/animals', animalRoutes);
routes.use('/adoptions', adoptionRoutes);
routes.use('/rescue-reports', rescueReportRoutes);
