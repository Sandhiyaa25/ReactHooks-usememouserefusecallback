import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import api from '../Services/api';
import Navbar from '../Components/Navbar';
import './Patients.css';

function Patients() {
  const [patients, setPatients] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/users')
    .then(res => setPatients(res.data));
  }, []);

  return (
    <div>
      <Navbar />
      <div className="patients">
        <h2>Patient List</h2>
        {patients.map(p => (
          <div key={p.id} className="patient-card">
            <span>{p.name}</span>
            <span>{p.email}</span>
            {/* navigate to detail page with patient id */}
            <button onClick={() => navigate(`/patient-details/${p.id}`)}>View</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Patients;