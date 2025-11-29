import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { patientAPI } from '../services/api';
import type { Patient } from '../types';
import './PatientsList.css';

const PatientsList = () => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    diagnosis: '',
    gender: '',
  });

  const loadPatients = useCallback(async () => {
    try {
      setLoading(true);
      const data = await patientAPI.getAll(filters);
      setPatients(data);
    } catch (err) {
      setError('Failed to load patients');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadPatients();
  }, [loadPatients]);

  if (loading) return <div className="loading">Loading patients...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="patients-list">
      <div className="header">
        <h2>Patients Database</h2>
        <div className="filters">
          <select
            aria-label="Filter by diagnosis"
            value={filters.diagnosis}
            onChange={(e) => setFilters({ ...filters, diagnosis: e.target.value })}
          >
            <option value="">All Diagnoses</option>
            <option value="Glioblastoma">Glioblastoma</option>
            <option value="Astrocytoma">Astrocytoma</option>
            <option value="Meningioma">Meningioma</option>
            <option value="Metastatic">Metastatic</option>
            <option value="Oligodendroglioma">Oligodendroglioma</option>
          </select>

          <select
            aria-label="Filter by gender"
            value={filters.gender}
            onChange={(e) => setFilters({ ...filters, gender: e.target.value })}
          >
            <option value="">All Genders</option>
            <option value="M">Male</option>
            <option value="F">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      <div className="patients-grid">
        {patients.map((patient) => (
          <Link
            key={patient.patient_id}
            to={`/patients/${patient.patient_id}`}
            className="patient-card"
          >
            <div className="patient-header">
              <h3>{patient.name}</h3>
              <span className="patient-id">{patient.patient_id}</span>
            </div>
            <div className="patient-info">
              <p><strong>Age:</strong> {patient.age}</p>
              <p><strong>Gender:</strong> {patient.gender}</p>
              <p><strong>Diagnosis:</strong> {patient.diagnosis}</p>
              <p><strong>Tumor Type:</strong> {patient.tumor_type}</p>
              <p><strong>Grade:</strong> {patient.tumor_grade}</p>
            </div>
            <div className="patient-footer">
              <span>Diagnosed: {new Date(patient.date_diagnosed).toLocaleDateString()}</span>
            </div>
          </Link>
        ))}
      </div>

      {patients.length === 0 && (
        <div className="no-results">No patients found matching the criteria.</div>
      )}
    </div>
  );
};

export default PatientsList;
