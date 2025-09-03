// src/utils/mail.ts

import otpGenerator from 'otp-generator';
import nodemailer from 'nodemailer';

export const generateOTP = () => {
  // Generate a 6-digit numeric OTP
  const otp = otpGenerator.generate(6, {
    upperCaseAlphabets: false,
    lowerCaseAlphabets: false,
    specialChars: false,
  });
  return otp;
};


export const sendOTPEmail = async (email: string, otp: string) => {
  try {
    
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER, 
        pass: process.env.EMAIL_PASS, 
      },
    });

    
    const mailOptions = {
      from: `"Highway Delite" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: 'Your OTP for Login',
      html: `
        <div style="font-family: sans-serif; text-align: center; padding: 20px;">
          <h2>Here is your One-Time Password</h2>
          <p>Please use the following OTP to complete your sign-in process.</p>
          <h1 style="font-size: 48px; letter-spacing: 8px; margin: 20px 0; color: #0d6efd;">${otp}</h1>
          <p>This OTP is valid for 10 minutes.</p>
        </div>
      `,
    };

    
    await transporter.sendMail(mailOptions);
    console.log('OTP email sent successfully to', email);

  } catch (error) {
    console.error('Error sending OTP email:', error);
    throw new Error('Failed to send OTP email.');
  }
};