// src/routes/user.routes.ts

import express from 'express';
import { getOTP, verifyOTP, googleSignIn } from '../controllers/user.controller';

const router = express.Router();

// OTP Flow
router.post('/get-otp', getOTP);
router.post('/verify-otp', verifyOTP);

// Google OAuth Flow
router.post('/auth/google', googleSignIn);

export default router;