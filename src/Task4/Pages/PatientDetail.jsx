import React from 'react';
import './PatientDetail.css';

function PatientDetail({ patient, onBack }) {
  const { name, email, phone, company, address, website } = patient;

  return (
    <div className="detail-page">

      {/* Back Button */}
      <button className="back-btn" onClick={onBack}>
        ← Back to Dashboard
      </button>

      {/* Profile Header */}
      <div className="detail-header">
        <div className="detail-avatar">{name.charAt(0)}</div>
        <div>
          <h1>{name}</h1>
          <span className="badge">🏥 {company.name}</span>
        </div>
      </div>

      {/* Info Cards */}
      <div className="detail-grid">

        <div className="detail-card">
          <h3>📞 Contact Info</h3>
          <div className="detail-row">
            <span className="label">Email</span>
            <span className="value">{email}</span>
          </div>
          <div className="detail-row">
            <span className="label">Phone</span>
            <span className="value">{phone}</span>
          </div>
          <div className="detail-row">

          
  <span className="label">Website</span>
  <a
    className="value link"
    href={`https://${website}`}
    target="_blank"
    rel="noreferrer"
  >
    {website}
  </a>
</div>
           
            
  
        </div>

        <div className="detail-card">
          <h3>📍 Address</h3>
          <div className="detail-row">
            <span className="label">Street</span>
            <span className="value">{address.street}, {address.suite}</span>
          </div>
          <div className="detail-row">
            <span className="label">City</span>
            <span className="value">{address.city}</span>
          </div>
          <div className="detail-row">
            <span className="label">Zipcode</span>
            <span className="value">{address.zipcode}</span>
          </div>
        </div>

        <div className="detail-card">
          <h3>🏥 Hospital Info</h3>
          <div className="detail-row">
            <span className="label">Hospital</span>
            <span className="value">{company.name}</span>
          </div>
          <div className="detail-row">
            <span className="label">Department</span>
            <span className="value">{company.catchPhrase}</span>
          </div>
        </div>

      </div>
    </div>
    
  );
}

export default PatientDetail;