import cors from 'cors';
import express from 'express';
import { routes } from './routes';
import { errorMiddleware } from './middlewares/errorMiddleware';

export const app = express();

app.use(cors());
app.use(express.json({ limit: '5mb' }));
app.use(routes);
app.use(errorMiddleware);
