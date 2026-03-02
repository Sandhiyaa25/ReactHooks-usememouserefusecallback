import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../Services/api';
import Navbar from '../Components/Navbar';
import './PatientDetails.css';

function PatientDetails() {
  const [patient, setPatient] = useState(null);
  const { id } = useParams();     
  const navigate = useNavigate();

  useEffect(() => {
  
    api.get(`/users/${id}`)
    .then(res => setPatient(res.data));
  }, [id]);

  if (!patient) return <p>Loading...</p>;

  return (
    <div>
      <Navbar />
      <div className="details">
        <button onClick={() => navigate('/dashboard')}>Back</button>
        <h2>{patient.name}</h2>
        <p>{patient.email}</p>
        <p>{patient.phone}</p>
        <p>{patient.address.street}, {patient.address.city}</p>
      </div>
    </div>
  );
}

export default PatientDetails;