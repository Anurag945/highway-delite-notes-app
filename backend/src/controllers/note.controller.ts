// src/controllers/note.controller.ts

import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import Note from '../models/note.model';

// @desc    Get all notes for a user
// @route   GET /api/notes
export const getNotes = async (req: AuthRequest, res: Response) => {
  const notes = await Note.find({ user: req.user?._id });
  res.json(notes);
};

// @desc    Create a new note
// @route   POST /api/notes
export const createNote = async (req: AuthRequest, res: Response) => {
  const { content } = req.body;
  if (!content) {
    return res.status(400).json({ message: 'Content cannot be empty' });
  }

  const note = new Note({
    content,
    user: req.user?._id,
  });

  const createdNote = await note.save();
  res.status(201).json(createdNote);
};

// @desc    Delete a note
// @route   DELETE /api/notes/:id
export const deleteNote = async (req: AuthRequest, res: Response) => {
  const note = await Note.findById(req.params.id);

  if (!note) {
    return res.status(404).json({ message: 'Note not found' });
  }

  // Make sure the logged-in user is the one who owns the note
  if (note.user.toString() !== req.user?._id.toString()) {
    return res.status(401).json({ message: 'User not authorized' });
  }

  await note.deleteOne();
  res.json({ message: 'Note removed' });
};