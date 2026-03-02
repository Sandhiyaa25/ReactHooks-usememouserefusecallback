import React from 'react';
import { useNavigate } from 'react-router-dom';
import { usePatient } from '../Context/PatientContext';
import './Navbar.css';

function Navbar() {
  const { user, setUser } = usePatient();
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser({ name: '', email: '' });
    localStorage.removeItem("user");
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <span className="logo">🏥 HealthCare</span>
      <div className="nav-links">
        <button onClick={() => navigate('/dashboard')}>Dashboard</button>
        <button onClick={() => navigate('/patients')}>Patients</button>
        <button onClick={() => navigate('/performance-test')}>Performance</button>
      </div>
      {user.name && <span className="welcome">Welcome: {user.name}</span>}
      {user.name && <button className = "logout" onClick={handleLogout}>Logout</button>}
    </nav>
  );
}

export default Navbar;