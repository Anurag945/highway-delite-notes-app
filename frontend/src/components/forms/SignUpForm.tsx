// src/components/forms/SignUpForm.tsx

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Import for navigation
import { useAuth } from '../../context/AuthContext'; // Import our custom hook
import { getOtp, verifyOtp } from '../../services/UserService'
import './SignUpForm.css';

const SignUpForm = () => {
  const [name, setName] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [error, setError] = useState('');
  
  const { login } = useAuth(); // Get the login function from context
  const navigate = useNavigate(); // Hook for programmatic navigation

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
      // Use the login function from context to save user data and token
      login(response.data.user, response.data.token);
      // Redirect to the dashboard page after successful login
      navigate('/'); 
    } catch (err: any) {
      setError(err.response?.data?.message || 'Sign up failed.');
    }
  };

  // ... the JSX part of the component remains the same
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