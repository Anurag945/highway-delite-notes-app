// src/index.ts

import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors'; // <-- Import the cors package
import connectDB from './config/db';
import userRoutes from './routes/user.routes';
import noteRoutes from './routes/note.routes';

dotenv.config();

connectDB();

const app = express();
const PORT = process.env.PORT || 3001;

// Middlewares
app.use(cors()); // <-- Use the cors middleware
app.use(express.json());

// API Routes
app.use('/api/users', userRoutes);
app.use('/api/notes', noteRoutes);

app.get('/', (req, res) => {
  res.send('API is running...');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});