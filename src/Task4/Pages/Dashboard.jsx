import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import PatientCard from '../Components/PatientCard';
import { fetchPatients } from '../Services/api';
import './Dashboard.css';

const PATIENTS_PER_PAGE = 4;

function Dashboard({ onSelectPatient }) {
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [lastRefreshed, setLastRefreshed] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const searchRef = useRef(null);
  const renderCount = useRef(0);
  renderCount.current += 1;

  useEffect(() => {
    searchRef.current.focus();
  }, []);

  const loadPatients = async () => {
    setLoading(true);
    try {
      const data = await fetchPatients();
      setPatients(data);
      setLastRefreshed(new Date().toLocaleTimeString());
      setCurrentPage(1);
    } catch (err) {
      console.error('Error:', err);
    }
    setLoading(false);
  };

  useEffect(() => { loadPatients(); }, []);

  const refreshPatients = useCallback(() => {
    loadPatients();
  }, []);

  // useCallback - now navigates to detail page
  const handleSelect = useCallback((patient) => {
    onSelectPatient(patient);
  }, [onSelectPatient]);

  const filteredPatients = useMemo(() => {
    setCurrentPage(1);
    return patients.filter(
      (p) =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.email.toLowerCase().includes(search.toLowerCase())
    );
  }, [patients, search]);

  const totalPatients = useMemo(() => filteredPatients.length, [filteredPatients]);

  const paginatedPatients = useMemo(() => {
    const start = (currentPage - 1) * PATIENTS_PER_PAGE;
    return filteredPatients.slice(start, start + PATIENTS_PER_PAGE);
  }, [filteredPatients, currentPage]);

  const totalPages = Math.ceil(totalPatients / PATIENTS_PER_PAGE);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>🏥 Healthcare Patient Dashboard</h1>
        <p>Patient Records Optimization System</p>
      </div>

      {/* Section 1 */}
      <div className="section section-controls">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            ref={searchRef}
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <button className="btn btn-refresh" onClick={refreshPatients}>
          🔄 Refresh Patients
        </button>
        <div className="render-count">
          🖥️ Render Count: <strong>{renderCount.current}</strong>
        </div>
      </div>

      {lastRefreshed && (
        <div className="last-refreshed">Last Refreshed: {lastRefreshed}</div>
      )}

      {/* Section 2 */}
      <div className="section section-stats">
        <div className="stat-card">
          <span className="stat-icon">👥</span>
          <div>
            <p>Total Patients</p>
            <h2>{totalPatients}</h2>
          </div>
        </div>
      </div>

      {/* Section 3 */}
      <div className="section">
        <h2 className="section-title">Patient Records</h2>
        {loading ? (
          <div className="loading">Loading patients...</div>
        ) : paginatedPatients.length === 0 ? (
          <div className="no-results">No patients found.</div>
        ) : (
          <div className="cards-grid">
            {paginatedPatients.map((patient) => (
              <PatientCard
                key={patient.id}
                patient={patient}
                handleSelect={handleSelect}
                search={search}
              />
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div className="pagination">
            <button
              className="page-btn"
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
            >◀ Prev</button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                className={`page-btn ${currentPage === page ? 'active-page' : ''}`}
                onClick={() => setCurrentPage(page)}
              >{page}</button>
            ))}

            <button
              className="page-btn"
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
            >Next ▶</button>
          </div>
        )}
      </div>

      {/* Section 4 */}
      <div className="scroll-top-container">
        <button className="btn btn-scroll" onClick={scrollToTop}>
          ⬆ Scroll To Top
        </button>
      </div>
    </div>
  );
}

export default Dashboard;