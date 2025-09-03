// src/utils/mail.ts

import otpGenerator from 'otp-generator';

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
  // In a real application, you would use nodemailer to send an email.
  // For this assignment, we will simulate it by logging to the console.
  console.log('--- OTP Email Simulation ---');
  console.log(`Sending OTP to ${email}`);
  console.log(`Your OTP is: ${otp}`);
  console.log('--------------------------');
  // This promise always resolves to simulate a successful email send.
  return Promise.resolve();
};