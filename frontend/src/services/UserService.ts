// src/services/userService.ts

import apiClient from './api';

export const getOtp = (name: string, email: string, dateOfBirth: string) => {
  return apiClient.post('/users/get-otp', { name, email, dateOfBirth });
};

export const verifyOtp = (email: string, otp: string) => {
  return apiClient.post('/users/verify-otp', { email, otp });
};

// New function for Google Sign-In
export const googleSignIn = (token: string) => {
  return apiClient.post('/users/auth/google', { token });
};