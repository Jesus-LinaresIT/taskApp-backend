import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv'
import authRoutes from './routes/auth.js';
import taskRoutes from './routes/tasks.js';

dotenv.config();

const app = express();

//Middlewares
app.use(cors({
   origin: process.env.CLIENT_URL || "*",
   credentials: true,
}));

app.use(express.json());

//Routes
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

export default app;