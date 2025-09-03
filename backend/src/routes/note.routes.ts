// src/routes/note.routes.ts

import express from 'express';
import { getNotes, createNote, deleteNote } from '../controllers/note.controller';
import { protect } from '../middleware/auth.middleware';

const router = express.Router();

// All these routes are protected and require a valid JWT
router.route('/').get(protect, getNotes).post(protect, createNote);
router.route('/:id').delete(protect, deleteNote);

export default router;