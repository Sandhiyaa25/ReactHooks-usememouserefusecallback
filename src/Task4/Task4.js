import React, { useState } from 'react';
import Dashboard from './Pages/Dashboard';
import PatientDetail from './Pages/PatientDetail';
import './Task4.css';

function Task4() {
  const [selectedPatient, setSelectedPatient] = useState(null);

  return (
    <div className="task4-wrapper">
      {selectedPatient ? (
        <PatientDetail
          patient={selectedPatient}
          onBack={() => setSelectedPatient(null)}
        />
      ) : (
        <Dashboard onSelectPatient={setSelectedPatient} />
      )}
    </div>
  );
}

export default Task4;