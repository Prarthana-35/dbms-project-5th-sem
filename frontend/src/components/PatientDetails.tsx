import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { patientAPI } from '../services/api';
import type { CompletePatientData, SimilarityScore } from '../types';
import './PatientDetails.css';

const PatientDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [data, setData] = useState<CompletePatientData | null>(null);
  const [similarPatients, setSimilarPatients] = useState<SimilarityScore[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (id) {
      loadPatientData(id);
      loadSimilarPatients(id);
    }
  }, [id]);

  const loadPatientData = async (patientId: string) => {
    try {
      setLoading(true);
      const patientData = await patientAPI.getComplete(patientId);
      setData(patientData);
    } catch (err) {
      setError('Failed to load patient data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loadSimilarPatients = async (patientId: string) => {
    try {
      const similar = await patientAPI.getSimilar(patientId, 5);
      setSimilarPatients(similar);
    } catch (err) {
      console.error('Failed to load similar patients:', err);
    }
  };

  if (loading) return <div className="loading">Loading patient details...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!data) return null;

  const { patient, scans } = data;

  return (
    <div className="patient-details">
      <Link to="/patients" className="back-link">← Back to Patients</Link>

      <div className="patient-header-section">
        <h2>{patient.name}</h2>
        <span className="patient-id-badge">{patient.patient_id}</span>
      </div>

      <div className="details-grid">
        <div className="info-card">
          <h3>Patient Information</h3>
          <div className="info-list">
            <div className="info-item">
              <span className="label">Age:</span>
              <span className="value">{patient.age} years</span>
            </div>
            <div className="info-item">
              <span className="label">Gender:</span>
              <span className="value">{patient.gender === 'M' ? 'Male' : patient.gender === 'F' ? 'Female' : 'Other'}</span>
            </div>
            <div className="info-item">
              <span className="label">Diagnosis:</span>
              <span className="value diagnosis">{patient.diagnosis}</span>
            </div>
            <div className="info-item">
              <span className="label">Tumor Type:</span>
              <span className="value">{patient.tumor_type}</span>
            </div>
            <div className="info-item">
              <span className="label">Tumor Grade:</span>
              <span className="value grade">{patient.tumor_grade}</span>
            </div>
            <div className="info-item">
              <span className="label">Date Diagnosed:</span>
              <span className="value">{new Date(patient.date_diagnosed).toLocaleDateString()}</span>
            </div>
          </div>
        </div>

        <div className="info-card">
          <h3>Brain Scans ({scans.length})</h3>
          <div className="scans-list">
            {scans.map((scan) => (
              <div key={scan.id} className="scan-item">
                <div className="scan-header">
                  <strong>{scan.scan_filename}</strong>
                  <span className="quality-badge">Quality: {scan.quality_score}/10</span>
                </div>
                <p className="scan-date">Scanned: {new Date(scan.scan_date).toLocaleDateString()}</p>
                <p className="scan-modality">Modality: {scan.modality}</p>
                {scan.notes && <p className="scan-notes">Notes: {scan.notes}</p>}
                
                {scan.segmentations && scan.segmentations.length > 0 && (
                  <div className="segmentations">
                    <strong>Segmentations:</strong>
                    {scan.segmentations.map((seg) => (
                      <div key={seg.id} className="segmentation-info">
                        <p>Model: {seg.model_used}</p>
                        <p>Confidence: {(seg.confidence_score * 100).toFixed(1)}%</p>
                        <p>Volume: {seg.total_volume_cm3} cm³</p>
                        {seg.regions && seg.regions.length > 0 && (
                          <div className="regions">
                            <strong>Regions:</strong>
                            {seg.regions.map((region) => (
                              <div key={region.id} className="region-item">
                                <span style={{ color: region.region_color }}>●</span>
                                {region.region_name} ({region.region_volume_cm3} cm³)
                                {region.has_tumor === 1 && (
                                  <span className="tumor-badge">Tumor: {region.tumor_volume_cm3} cm³</span>
                                )}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {similarPatients.length > 0 && (
        <div className="similar-patients-section">
          <h3>Similar Patients (Top {similarPatients.length})</h3>
          <div className="similar-patients-grid">
            {similarPatients.map((similar) => (
              <Link
                key={similar.patient_id}
                to={`/patients/${similar.patient_id}`}
                className="similar-patient-card"
              >
                <div className="similarity-score">
                  {(similar.overall_similarity * 100).toFixed(0)}%
                </div>
                <h4>{similar.name}</h4>
                <p className="similar-info">{similar.age} yrs, {similar.gender}</p>
                <p className="similar-diagnosis">{similar.diagnosis}</p>
                <div className="similarity-details">
                  <span>Structural: {(similar.structural_similarity * 100).toFixed(0)}%</span>
                  <span>Tumor: {(similar.tumor_similarity * 100).toFixed(0)}%</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PatientDetails;
