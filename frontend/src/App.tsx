// src/App.tsx

import { Routes, Route } from 'react-router-dom';
import SignUpPage from './pages/SignUpPage';
// We will create these pages later
// import SignInPage from './pages/SignInPage';
// import DashboardPage from './pages/DashboardPage';

function App() {
  return (
    <Routes>
      <Route path="/signup" element={<SignUpPage />} />
      {/* <Route path="/signin" element={<SignInPage />} /> */}
      {/* <Route path="/" element={<DashboardPage />} /> */}
    </Routes>
  );
}

export default App;