// src/pages/DashboardPage.tsx

import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './DashboardPage.css';

const DashboardPage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = () => {
    logout();
    navigate('/signup');
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h2>Dashboard</h2>
        <button onClick={handleSignOut} className="signout-btn">
          Sign Out
        </button>
      </header>
      <main className="dashboard-content">
        <div className="welcome-card">
          <h3>Welcome, {user?.name}!</h3>
          <p>Email: {user?.email}</p>
        </div>
        {/* Note creation and list will go here later */}
      </main>
    </div>
  );
};

export default DashboardPage;