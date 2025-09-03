// src/services/noteService.ts

import apiClient from './api';

// Get all notes for the logged-in user
export const getNotes = (token: string) => {
  return apiClient.get('/notes', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

// Create a new note
export const createNote = (content: string, token: string) => {
  return apiClient.post(
    '/notes',
    { content },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};

// Delete a note by its ID
export const deleteNote = (noteId: string, token: string) => {
  return apiClient.delete(`/notes/${noteId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};