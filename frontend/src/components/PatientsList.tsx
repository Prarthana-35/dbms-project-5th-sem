import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { 
  Box, Grid, Card, CardContent, Typography, 
  Select, MenuItem, FormControl, InputLabel, Chip,
  LinearProgress 
} from '@mui/material';
import { Person, CalendarToday } from '@mui/icons-material';
import { patientAPI } from '../services/api';
import type { Patient } from '../types';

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

  if (loading) return <Box className="loading"><LinearProgress /></Box>;
  if (error) return <Box className="error"><Typography color="error">{error}</Typography></Box>;

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, flexWrap: 'wrap', gap: 2 }}>
        <Typography variant="h4" sx={{ fontWeight: 700 }}>
          Patients Database
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <FormControl size="small" sx={{ minWidth: 200 }}>
            <InputLabel>Diagnosis</InputLabel>
            <Select
              value={filters.diagnosis}
              label="Diagnosis"
              onChange={(e) => setFilters({ ...filters, diagnosis: e.target.value })}
              sx={{ 
                background: 'rgba(26, 26, 26, 0.6)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <MenuItem value="">All Diagnoses</MenuItem>
              <MenuItem value="Glioblastoma">Glioblastoma</MenuItem>
              <MenuItem value="Astrocytoma">Astrocytoma</MenuItem>
              <MenuItem value="Meningioma">Meningioma</MenuItem>
              <MenuItem value="Metastatic">Metastatic</MenuItem>
              <MenuItem value="Oligodendroglioma">Oligodendroglioma</MenuItem>
            </Select>
          </FormControl>

          <FormControl size="small" sx={{ minWidth: 150 }}>
            <InputLabel>Gender</InputLabel>
            <Select
              value={filters.gender}
              label="Gender"
              onChange={(e) => setFilters({ ...filters, gender: e.target.value })}
              sx={{ 
                background: 'rgba(26, 26, 26, 0.6)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <MenuItem value="">All Genders</MenuItem>
              <MenuItem value="M">Male</MenuItem>
              <MenuItem value="F">Female</MenuItem>
              <MenuItem value="Other">Other</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Box>

      <Grid container spacing={3} sx={{ flex: 1 }}>
        {patients.map((patient) => (
          <Grid item xs={12} sm={6} md={4} key={patient.patient_id}>
            <Card 
              component={Link}
              to={`/patients/${patient.patient_id}`}
              className="glass-card glass-card-hover"
              sx={{ 
                textDecoration: 'none',
                cursor: 'pointer',
                height: '100%',
              }}
            >
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 2 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600, color: '#667eea' }}>
                    {patient.name}
                  </Typography>
                  <Chip 
                    label={patient.patient_id} 
                    size="small"
                    sx={{ 
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      color: 'white',
                      fontWeight: 'bold',
                    }}
                  />
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Person fontSize="small" sx={{ color: '#888' }} />
                    <Typography variant="body2">
                      {patient.age} yrs, {patient.gender}
                    </Typography>
                  </Box>
                  <Typography variant="body2">
                    <Box component="span" sx={{ color: '#888', mr: 0.5 }}>Diagnosis:</Box>
                    <Box component="span" sx={{ color: '#f5576c', fontWeight: 'bold' }}>
                      {patient.diagnosis}
                    </Box>
                  </Typography>
                  <Typography variant="body2">
                    <Box component="span" sx={{ color: '#888', mr: 0.5 }}>Tumor:</Box>
                    {patient.tumor_type}
                  </Typography>
                  <Typography variant="body2">
                    <Box component="span" sx={{ color: '#888', mr: 0.5 }}>Grade:</Box>
                    <Chip 
                      label={patient.tumor_grade}
                      size="small"
                      sx={{ 
                        height: 20,
                        background: '#764ba2',
                        color: 'white',
                        fontWeight: 'bold',
                      }}
                    />
                  </Typography>
                </Box>

                <Box 
                  sx={{ 
                    pt: 2, 
                    borderTop: '1px solid rgba(102, 126, 234, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 0.5,
                  }}
                >
                  <CalendarToday fontSize="small" sx={{ color: '#888', fontSize: 14 }} />
                  <Typography variant="caption" color="text.secondary">
                    Diagnosed: {new Date(patient.date_diagnosed).toLocaleDateString()}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {patients.length === 0 && (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Typography variant="h6" color="text.secondary">
            No patients found matching the criteria.
          </Typography>
        </Box>
      )}
    </Box>
  );
};

export default PatientsList;
