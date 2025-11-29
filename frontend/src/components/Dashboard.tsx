import { useEffect, useState } from 'react';
import { statsAPI } from '../services/api';
import type { DatabaseStats } from '../types';
import './Dashboard.css';

const Dashboard = () => {
  const [stats, setStats] = useState<DatabaseStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      setLoading(true);
      const data = await statsAPI.getAll();
      setStats(data);
    } catch (err) {
      setError('Failed to load statistics');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading dashboard...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!stats) return null;

  return (
    <div className="dashboard">
      <h2>Dashboard Overview</h2>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>{stats.totalPatients}</h3>
          <p>Total Patients</p>
        </div>
        <div className="stat-card">
          <h3>{stats.totalScans}</h3>
          <p>Brain Scans</p>
        </div>
        <div className="stat-card">
          <h3>{stats.totalSegmentations}</h3>
          <p>Segmentations</p>
        </div>
      </div>

      <div className="charts-container">
        <div className="chart-card">
          <h3>Diagnosis Distribution</h3>
          <div className="chart-list">
            {stats.diagnosisStats.map((item) => (
              <div key={item.diagnosis} className="chart-item">
                <span className="chart-label">{item.diagnosis}</span>
                <div className="chart-bar-container">
                  <div
                    className="chart-bar"
                    style={{
                      width: `${(item.count / stats.totalPatients) * 100}%`,
                    }}
                  />
                  <span className="chart-value">{item.count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="chart-card">
          <h3>Tumor Type Distribution</h3>
          <div className="chart-list">
            {stats.tumorTypeStats.map((item) => (
              <div key={item.tumor_type} className="chart-item">
                <span className="chart-label">{item.tumor_type}</span>
                <div className="chart-bar-container">
                  <div
                    className="chart-bar tumor"
                    style={{
                      width: `${(item.count / stats.totalPatients) * 100}%`,
                    }}
                  />
                  <span className="chart-value">{item.count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
