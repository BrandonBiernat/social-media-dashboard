import express from 'express';
import dotenv from 'dotenv';
import userRoutes from './routes/user.routes';
import { errorHandler } from './middlewares/error.middleware';

dotenv.config();

const app = express();

app.use(express.json());
app.use('/api', userRoutes);
app.use(errorHandler);

export default app;