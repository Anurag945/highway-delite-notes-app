// src/controllers/user.controller.ts

import { Request, Response } from 'express';
import { OAuth2Client } from 'google-auth-library';
import User from '../models/user.model';
import { generateOTP, sendOTPEmail } from '../utils/mail';
import generateToken from '../utils/token';

// Initialize the Google Auth client
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// ... (The getOTP function remains exactly the same)
export const getOTP = async (req: Request, res: Response) => {
  try {
    const { email, name, dateOfBirth } = req.body;
    if (!email) {
      return res.status(400).json({ message: 'Email is required' });
    }
    let user = await User.findOne({ email });
    const otp = generateOTP();
    const otpExpires = new Date(new Date().getTime() + 10 * 60 * 1000);
    if (user) {
      user.otp = otp;
      user.otpExpires = otpExpires;
      await user.save();
    } else {
      if (!name || !dateOfBirth) {
        return res.status(400).json({ message: 'Name and Date of Birth are required for sign-up' });
      }
      user = await User.create({ email, name, dateOfBirth, otp, otpExpires });
    }
    await sendOTPEmail(email, otp);
    res.status(200).json({ message: 'OTP sent successfully. Please check your email.' });
  } catch (error) {
    if (error instanceof Error) { res.status(500).json({ message: error.message }); }
    else { res.status(500).json({ message: 'An unknown error occurred' }); }
  }
};

// UPDATED verifyOTP function
export const verifyOTP = async (req: Request, res: Response) => {
  try {
    const { email, otp } = req.body;
    if (!email || !otp) {
      return res.status(400).json({ message: 'Email and OTP are required' });
    }
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    if (user.otp !== otp || (user.otpExpires && user.otpExpires < new Date())) {
      return res.status(400).json({ message: 'Invalid or expired OTP' });
    }
    user.otp = null;
    user.otpExpires = null;
    await user.save();

    // *** Generate and send JWT ***
    const token = generateToken(user._id);
    res.status(200).json({
      message: 'Login successful!',
      token, // <-- The new token
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    if (error instanceof Error) { res.status(500).json({ message: error.message }); }
    else { res.status(500).json({ message: 'An unknown error occurred' }); }
  }
};

// UPDATED googleSignIn function
export const googleSignIn = async (req: Request, res: Response) => {
  try {
    const { token } = req.body;
    if (!token) {
      return res.status(400).json({ message: 'Google token is required' });
    }
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    const payload = ticket.getPayload();
    if (!payload || !payload.email || !payload.sub || !payload.name) {
      return res.status(400).json({ message: 'Invalid Google token' });
    }
    const { sub: googleId, email, name, picture: profilePicture } = payload;
    let user = await User.findOne({ email });
    if (user) {
      user.googleId = googleId;
      user.profilePicture = profilePicture || user.profilePicture;
      await user.save();
    } else {
      user = await User.create({ email, name, googleId, profilePicture, dateOfBirth: null });
    }

    // *** Generate and send JWT ***
    const authToken = generateToken(user._id);
    res.status(200).json({
      message: 'Google Sign-In successful!',
      token: authToken, // <-- The new token
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    if (error instanceof Error) { res.status(500).json({ message: 'Google Sign-In failed', details: error.message }); }
    else { res.status(500).json({ message: 'An unknown error occurred' }); }
  }
};