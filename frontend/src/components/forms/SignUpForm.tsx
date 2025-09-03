// src/components/forms/SignUpForm.tsx

import React, { useState } from 'react';
import { getOtp, verifyOtp } from '../../services/UserServices';
import './SignUpForm.css';

const SignUpForm = () => {
  const [name, setName] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const handleGetOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');
    try {
      await getOtp(name, email, dateOfBirth);
      setIsOtpSent(true);
      setMessage('OTP has been sent to your email.');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to send OTP.');
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');
    try {
      const response = await verifyOtp(email, otp);
      setMessage(response.data.message);
      // In a real app, you would redirect the user or save the token here
      console.log('Login successful, token:', response.data.token);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Sign up failed.');
    }
  };

  return (
    <div className="signup-form">
      <div className="form-header">
        <h1>Sign up</h1>
        <p>Sign up to enjoy the feature of HD</p>
      </div>
      <form onSubmit={isOtpSent ? handleSignUp : handleGetOtp}>
        {!isOtpSent && (
          <>
            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="dob">Date of Birth</label>
              <input
                type="date"
                id="dob"
                value={dateOfBirth}
                onChange={(e) => setDateOfBirth(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </>
        )}

        {isOtpSent && (
          <div className="form-group">
            <label htmlFor="otp">OTP</label>
            <input
              type="text"
              id="otp"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              required
            />
          </div>
        )}

        {error && <p className="error-message">{error}</p>}
        {message && <p className="success-message">{message}</p>}

        <button type="submit" className="submit-btn">
          {isOtpSent ? 'Sign up' : 'Get OTP'}
        </button>
      </form>
      <div className="form-footer">
        <p>Already have an account? <a href="/signin">Sign in</a></p>
      </div>
    </div>
  );
};

export default SignUpForm;