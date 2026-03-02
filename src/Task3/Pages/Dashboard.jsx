import React, { useState, useEffect } from 'react';
import api from '../Services/api';
import { usePatient } from '../Context/PatientContext';
import Navbar from '../Components/Navbar';
import './Dashboard.css';

function Dashboard() {
  const [patients, setPatients] = useState([]);
const { user } = usePatient();


useEffect(() => {
  api.get('/users')
    .then(res => setPatients(res.data));
}, []);

  return (
    <div>
      <Navbar />
      <div className="dashboard">
        <h2>Patient Appointments</h2>
        <h3>Welcome {user.name}</h3>
        <table>
          <thead>
            <tr><th>Name</th><th>Email</th><th>Phone</th></tr>
          </thead>
          <tbody>
            {patients.map(p => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{p.email}</td>
                <td>{p.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Dashboard;