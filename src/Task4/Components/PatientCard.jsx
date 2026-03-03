import React, { memo } from 'react';
import './PatientCard.css';

function PatientCard({ patient, handleSelect, search, isSelected }) {
  console.log('Child Rendered');

  // Highlight matched text
  const highlight = (text) => {
    if (!search) return text;
    const parts = text.split(new RegExp(`(${search})`, 'gi'));
    return parts.map((part, i) =>
      part.toLowerCase() === search.toLowerCase()
        ? <mark key={i}>{part}</mark>
        : part
    );
  };

  return (
    <div className={`patient-card ${isSelected ? 'selected' : ''}`}>
      <div className="card-avatar">
        {patient.name.charAt(0)}
      </div>
      <div className="card-body">
        <h3>{highlight(patient.name)}</h3>
        <p>{highlight(patient.email)}</p>
        <p>{patient.phone}</p>
        <p>{patient.company.name}</p>
      </div>
      <button
        className={`btn-select ${isSelected ? 'active' : ''}`}
        onClick={() => handleSelect(patient)}
      >
        {isSelected ? '✔ Selected' : 'View'}
      </button>
    </div>
  );
}

export default memo(PatientCard);