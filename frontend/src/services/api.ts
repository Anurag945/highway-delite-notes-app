// src/services/api.ts

import axios from 'axios';

// This will use the Vercel URL in production and localhost for development
const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api';

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default apiClient;