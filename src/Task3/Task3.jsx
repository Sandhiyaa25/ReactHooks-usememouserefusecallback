import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { PatientProvider } from './Context/PatientContext';
import Login from './Pages/Login';
import Dashboard from './Pages/Dashboard';
import Patients from './Pages/Patients';
import PatientDetails from './Pages/PatientDetails';
import PerformanceTest from './Pages/PerformanceTest';

function Task3() {
  return (
    <PatientProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/patients" element={<Patients />} />
          <Route path="/patient-details/:id" element={<PatientDetails />} />
          <Route path="/performance-test" element={<PerformanceTest />} />
        </Routes>
      </BrowserRouter>
    </PatientProvider>
  );
}

export default Task3;