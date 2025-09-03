// src/components/layouts/AuthLayout.tsx

import React from 'react';
import './AuthLayout.css';
import rightColumnImage from '../../assets/right-column.png'; // We'll add this image soon

type AuthLayoutProps = {
  children: React.ReactNode;
};

const AuthLayout: React.FC<AuthLayoutProps> = ({ children }) => {
  return (
    <div className="auth-container">
      <div className="auth-left-column">
        <div className="auth-form-container">
          {/* The form (e.g., Sign Up or Sign In) will go here */}
          {children}
        </div>
      </div>
      <div className="auth-right-column">
        <img src={rightColumnImage} alt="Abstract design" className="auth-image" />
      </div>
    </div>
  );
};

export default AuthLayout;