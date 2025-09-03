// src/components/forms/SignUpForm.tsx

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GoogleLogin, type CredentialResponse } from '@react-oauth/google';
import { useAuth } from '../../context/AuthContext';
import { getOtp, verifyOtp, googleSignIn } from '../../services/UserService';
import './SignUpForm.css';

const SignUpForm = () => {
  const [name, setName] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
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
      await getOtp(name, email, dateOfBirth);
      setIsOtpSent(true);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to send OTP.');
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const response = await verifyOtp(email, otp);
      login(response.data.user, response.data.token);
      navigate('/'); 
    } catch (err: any) {
      setError(err.response?.data?.message || 'Sign up failed.');
    }
  };

  const handleGoogleSuccess = async (credentialResponse: CredentialResponse) => {
    setError('');
    try {
      const idToken = credentialResponse.credential;
      if (idToken) {
        const response = await googleSignIn(idToken);
        login(response.data.user, response.data.token);
        navigate('/');
      } else {
        throw new Error("Google login failed: No ID token received.");
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Google Sign-In failed.');
    }
  };

  const handleGoogleError = () => {
    setError('Google Login Failed. Please try again.');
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
              <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div className="form-group">
              <label htmlFor="dob">Date of Birth</label>
              <input type="date" id="dob" value={dateOfBirth} onChange={(e) => setDateOfBirth(e.target.value)} required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
          </>
        )}
        {isOtpSent && (
          <div className="form-group">
            <label htmlFor="otp">OTP</label>
            <input type="text" id="otp" value={otp} onChange={(e) => setOtp(e.target.value)} required />
          </div>
        )}
        {error && <p className="error-message">{error}</p>}
        <button type="submit" className="submit-btn">{isOtpSent ? 'Sign up' : 'Get OTP'}</button>
      </form>
      
      <div className="divider">OR</div>
      
      <div className="google-login-container">
        <GoogleLogin onSuccess={handleGoogleSuccess} onError={handleGoogleError} />
      </div>
      
      <div className="form-footer">
        <p>Already have an account? <a href="/signin">Sign in</a></p>
      </div>
    </div>
  );
};

export default SignUpForm;