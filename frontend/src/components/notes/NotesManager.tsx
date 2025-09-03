// src/components/notes/NotesManager.tsx

import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getNotes, createNote, deleteNote } from '../../services/noteService';
import './NotesManager.css';

// Define the shape of a note object
interface Note {
  _id: string;
  content: string;
}

const NotesManager = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [newNoteContent, setNewNoteContent] = useState('');
  const [error, setError] = useState('');
  const { token } = useAuth();

  // Fetch notes when the component loads
  useEffect(() => {
    if (token) {
      getNotes(token)
        .then((response) => {
          setNotes(response.data);
        })
        .catch(() => {
          setError('Failed to fetch notes.');
        });
    }
  }, [token]);

  const handleCreateNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteContent.trim() || !token) return;

    try {
      const response = await createNote(newNoteContent, token);
      setNotes([...notes, response.data]); // Add new note to the list
      setNewNoteContent(''); // Clear the input field
    } catch (err) {
      setError('Failed to create note.');
    }
  };

  const handleDeleteNote = async (noteId: string) => {
    if (!token) return;

    try {
      await deleteNote(noteId, token);
      setNotes(notes.filter((note) => note._id !== noteId)); // Remove note from the list
    } catch (err) {
      setError('Failed to delete note.');
    }
  };

  return (
    <div className="notes-manager">
      <h2>My Notes</h2>
      <form onSubmit={handleCreateNote} className="note-form">
        <input
          type="text"
          value={newNoteContent}
          onChange={(e) => setNewNoteContent(e.target.value)}
          placeholder="Create a new note..."
          className="note-input"
        />
        <button type="submit" className="add-note-btn">Create Note</button>
      </form>

      {error && <p className="error-message">{error}</p>}

      <div className="notes-list">
        {notes.map((note) => (
          <div key={note._id} className="note-item">
            <p>{note.content}</p>
            <button onClick={() => handleDeleteNote(note._id)} className="delete-note-btn">
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotesManager;