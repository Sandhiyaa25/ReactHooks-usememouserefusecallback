import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePatient } from '../Context/PatientContext';  
import './Login.css';

function Login() {  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { setUser } = usePatient();  

  const handleLogin = () => {
    if (!email) return setError('Email is required');
    if (!password) return setError('Password is required');
    if (email === 'patient@test.com' && password === '123456') {
      setUser({ name: 'John', email });
      localStorage.setItem("user", JSON.stringify({ name: 'John', email }));
      navigate('/dashboard');
    } else {
      setError('Wrong credentials.');
    }
  };

  return (
    <div className="login-container">
      <h2>Patient Login</h2>
      {error && <p className="error">{error}</p>}
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;