// src/utils/token.ts

import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';

const generateToken = (userId: mongoose.Types.ObjectId) => {
  const token = jwt.sign({ id: userId }, process.env.JWT_SECRET as string, {
    expiresIn: '30d', // The token will be valid for 30 days
  });
  return token;
};

export default generateToken;