// src/components/layouts/AuthLayout.tsx

import React from 'react';
import './AuthLayout.css';
import rightColumnImage from '../../assets/right-column.jpg';
import icon from '../../assets/icon.png'; // <-- Import the new icon

type AuthLayoutProps = {
  children: React.ReactNode;
};

const AuthLayout: React.FC<AuthLayoutProps> = ({ children }) => {
  return (
    <div className="auth-container">
      <div className="auth-left-column">
        {/* START: New Header */}
        <header className="auth-header">
          <img src={icon} alt="HD logo icon" className="auth-logo-icon" />
          <span className="auth-logo-text">HD</span>
        </header>
        {/* END: New Header */}

        <div className="auth-form-container">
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