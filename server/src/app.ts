import express, { urlencoded } from 'express';
import dotenv from 'dotenv';
import userRoutes from './routes/user.routes';
import cors from 'cors';
import { errorHandler } from './middlewares/error.middleware';
dotenv.config();

const app = express();

// CORS Policy
const corsOptions = {
    origin: ['http://localhost:3000']
}

app.use(urlencoded({ extended: true }));
app.use(express.json());
app.use(cors(corsOptions))
app.use('/api', userRoutes);
app.use(errorHandler);

export default app;