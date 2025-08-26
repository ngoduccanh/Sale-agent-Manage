import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDataBase from './Src/Confic/Data.js';
import authRoutes from "./Src/Routes/authRoutes.js";
import adminRouter from './Src/Routes/adminRoutes.js';
import userRouter from './Src/Routes/userRoutes.js';
dotenv.config();
const app = express();
connectDataBase(); 
app.use(cors());
app.use(express.json());
app.use('/auth', authRoutes);
app.use('/admin', adminRouter);
app.use('/user', userRouter)
app.use('/uploads', express.static('Src/uploads'));
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});