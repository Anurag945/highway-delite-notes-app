// src/models/note.model.ts

import mongoose, { Schema, Document } from 'mongoose';
import { IUser } from './user.model';

export interface INote extends Document {
  content: string;
  user: IUser['_id']; // This links the note to a User
}

const NoteSchema: Schema = new Schema(
  {
    content: {
      type: String,
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User', // Creates the connection to the 'User' model
    },
  },
  {
    timestamps: true,
  }
);

const Note = mongoose.model<INote>('Note', NoteSchema);

export default Note;