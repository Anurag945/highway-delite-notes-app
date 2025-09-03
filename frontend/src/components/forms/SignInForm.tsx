// src/components/forms/SignInForm.tsx

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getOtp, verifyOtp } from '../../services/UserService';
import './SignUpForm.css'; // Reusing the same styles

const SignInForm = () => {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [error, setError] = useState('');

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleGetOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      // For sign-in, we don't need name or DOB
      await getOtp('', email, '');
      setIsOtpSent(true);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to send OTP.');
    }
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const response = await verifyOtp(email, otp);
      login(response.data.user, response.data.token);
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Sign in failed.');
    }
  };

  return (
    <div className="signup-form">
      <div className="form-header">
        <h1>Sign in</h1>
        <p>Please login to continue to your account.</p>
      </div>
      <form onSubmit={isOtpSent ? handleSignIn : handleGetOtp}>
        {!isOtpSent && (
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

        <button type="submit" className="submit-btn">
          {isOtpSent ? 'Sign in' : 'Get OTP'}
        </button>
      </form>
      <div className="form-footer">
        <p>Need an account? <a href="/signup">Create one</a></p>
      </div>
    </div>
  );
};

export default SignInForm;