import { useEffect, useState } from 'react';
import { useParams, Link as RouterLink } from 'react-router-dom';
import { Box, Grid, Card, CardContent, Typography, Chip, LinearProgress, Button, Divider, List, ListItem, ListItemText, Tabs, Tab } from '@mui/material';
import { ArrowBack, Person, LocalHospital, Science, Straighten, ViewInAr } from '@mui/icons-material';
import { patientAPI } from '../services/api';
import type { CompletePatientData, SimilarityScore } from '../types';
import BrainScan3D from './charts/3d/BrainScan3D';

const PatientDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [data, setData] = useState<CompletePatientData | null>(null);
  const [similarPatients, setSimilarPatients] = useState<SimilarityScore[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedScanIndex, setSelectedScanIndex] = useState(0);
  const [viewTab, setViewTab] = useState(0); 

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
  if (loading) return <Box className="loading"><LinearProgress /></Box>;
  if (error) return <Box className="error"><Typography color="error">{error}</Typography></Box>;
  if (!data) return null;
  const { patient, scans } = data;
  return (
    <Box>
      <Button 
        component={RouterLink} 
        to="/patients" 
        startIcon={<ArrowBack />}
        sx={{ mb: 3 }}
      >
        Back to Patients
      </Button>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4, flexWrap: 'wrap' }}>
        <Typography variant="h4" sx={{ fontWeight: 700 }}>
          {patient.name}
        </Typography>
        <Chip 
          label={patient.patient_id}
          sx={{ 
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            fontWeight: 'bold',
            fontSize: '1em',
            px: 1,
          }}
        />
      </Box>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={6}>
          <Card className="glass-card">
            <CardContent>
              <Typography variant="h6" sx={{ mb: 3, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 1 }}>
                <Person /> Patient Information
              </Typography>
              <List>
                <ListItem>
                  <ListItemText 
                    primary="Age" 
                    secondary={`${patient.age} years`}
                    primaryTypographyProps={{ fontWeight: 600, color: '#888' }}
                  />
                </ListItem>
                <Divider />
                <ListItem>
                  <ListItemText 
                    primary="Gender" 
                    secondary={patient.gender}
                    primaryTypographyProps={{ fontWeight: 600, color: '#888' }}
                  />
                </ListItem>
                <Divider />
                <ListItem>
                  <ListItemText 
                    primary="Diagnosis" 
                    secondary={
                      <Typography sx={{ color: '#f5576c', fontWeight: 'bold' }}>
                        {patient.diagnosis}
                      </Typography>
                    }
                    primaryTypographyProps={{ fontWeight: 600, color: '#888' }}
                  />
                </ListItem>
                <Divider />
                <ListItem>
                  <ListItemText 
                    primary="Tumor Type" 
                    secondary={patient.tumor_type}
                    primaryTypographyProps={{ fontWeight: 600, color: '#888' }}
                  />
                </ListItem>
                <Divider />
                <ListItem>
                  <ListItemText 
                    primary="Tumor Grade" 
                    secondary={
                      <Chip 
                        label={patient.tumor_grade}
                        size="small"
                        sx={{ background: '#764ba2', color: 'white', fontWeight: 'bold' }}
                      />
                    }
                    primaryTypographyProps={{ fontWeight: 600, color: '#888' }}
                  />
                </ListItem>
                <Divider />
                <ListItem>
                  <ListItemText 
                    primary="Date Diagnosed" 
                    secondary={new Date(patient.date_diagnosed).toLocaleDateString()}
                    primaryTypographyProps={{ fontWeight: 600, color: '#888' }}
                  />
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card className="glass-card">
            <CardContent>
              <Typography variant="h6" sx={{ mb: 3, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 1 }}>
                <LocalHospital /> Brain Scans ({scans.length})
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {scans.map((scan) => (
                  <Card 
                    key={scan.id} 
                    sx={{ 
                      background: 'rgba(102, 126, 234, 0.05)',
                      borderLeft: '4px solid #667eea',
                    }}
                  >
                    <CardContent>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                        <Typography variant="subtitle2" fontWeight="bold">
                          Scan ID: {scan.id}
                        </Typography>
                        <Chip 
                          label={scan.quality_score}
                          size="small"
                          color="success"
                        />
                      </Box>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                        📅 {new Date(scan.scan_date).toLocaleDateString()}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                        🔬 {scan.modality}
                      </Typography>
                      {scan.notes && (
                        <Typography variant="body2" color="text.secondary">
                          📝 {scan.notes}
                        </Typography>
                      )}
                      
                      {scan.segmentations && scan.segmentations.length > 0 && (
                        <Box sx={{ mt: 2, pt: 2, borderTop: '1px solid rgba(102, 126, 234, 0.2)' }}>
                          <Typography variant="subtitle2" fontWeight="bold" sx={{ mb: 1, display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <Science fontSize="small" /> Segmentations
                          </Typography>
                          {scan.segmentations.map((seg) => (
                            <Box 
                              key={seg.id}
                              sx={{ 
                                mt: 1, 
                                p: 1.5, 
                                background: 'rgba(26, 26, 26, 0.4)',
                                borderRadius: 1,
                              }}
                            >
                              <Typography variant="caption" display="block">
                                Model: {seg.model_used}
                              </Typography>
                              <Typography variant="caption" display="block">
                                Date: {new Date(seg.created_at).toLocaleDateString()}
                              </Typography>
                              {seg.regions && (
                                <Box sx={{ mt: 1 }}>
                                  <Typography variant="caption" fontWeight="bold" display="flex" alignItems="center" gap={0.5}>
                                    <Straighten fontSize="small" /> Regions:
                                  </Typography>
                                  {seg.regions.map((region, idx) => (
                                    <Box key={idx} sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                                      <Typography variant="caption">
                                        {region.region_name}
                                      </Typography>
                                      {region.has_tumor === 1 && (
                                        <Chip 
                                          label="Tumor"
                                          size="small"
                                          sx={{ 
                                            height: 18,
                                            fontSize: '0.7em',
                                            background: '#ff4444',
                                            color: 'white',
                                          }}
                                        />
                                      )}
                                    </Box>
                                  ))}
                                </Box>
                              )}
                            </Box>
                          ))}
                        </Box>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {scans.length > 0 && scans[selectedScanIndex]?.segmentations && scans[selectedScanIndex].segmentations.length > 0 && (
        <Card className="glass-card" sx={{ mt: 3 }}>
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h5" sx={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: 1 }}>
                <ViewInAr /> 3D Brain Scan Visualization
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                <Tabs value={viewTab} onChange={(_e: React.SyntheticEvent, val: number) => setViewTab(val)}>
                  <Tab label="List View" />
                  <Tab label="3D View" />
                </Tabs>
              </Box>
            </Box>

            {viewTab === 1 ? (
              <Box sx={{ height: 600, width: '100%' }}>
                <BrainScan3D
                  segmentation={scans[selectedScanIndex].segmentations[0]}
                  regions={scans[selectedScanIndex].segmentations[0].regions || []}
                  showGrid={true}
                  showLabels={true}
                  onRegionClick={(region) => {
                    console.log('Clicked region:', region);
                  }}
                />
              </Box>
            ) : (
              <Box sx={{ p: 2 }}>
                <Typography variant="body2" color="text.secondary">
                  Switch to 3D View to see the brain scan visualization
                </Typography>
              </Box>
            )}

            {scans.length > 1 && (
              <Box sx={{ mt: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                <Typography variant="caption" color="text.secondary" sx={{ width: '100%', mb: 1 }}>
                  Select Scan:
                </Typography>
                {scans.map((scan, idx) => (
                  <Chip
                    key={scan.id}
                    label={`Scan ${idx + 1} - ${new Date(scan.scan_date).toLocaleDateString()}`}
                    onClick={() => setSelectedScanIndex(idx)}
                    color={selectedScanIndex === idx ? 'primary' : 'default'}
                    sx={{
                      background: selectedScanIndex === idx ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : undefined,
                    }}
                  />
                ))}
              </Box>
            )}
          </CardContent>
        </Card>
      )}

      {similarPatients.length > 0 && (
        <Card className="glass-card">
          <CardContent>
            <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
              Similar Patients (Top {similarPatients.length})
            </Typography>
            <Grid container spacing={2}>
              {similarPatients.map((similar) => (
                <Grid item xs={12} sm={6} md={4} lg={3} key={similar.patient_id}>
                  <Card 
                    component={RouterLink}
                    to={`/patients/${similar.patient_id}`}
                    className="glass-card-hover"
                    sx={{ 
                      textDecoration: 'none',
                      background: 'rgba(102, 126, 234, 0.05)',
                      border: '2px solid rgba(102, 126, 234, 0.2)',
                      position: 'relative',
                    }}
                  >
                    <CardContent>
                      <Chip 
                        label={`${Math.round(similar.overall_similarity * 100)}%`}
                        size="small"
                        sx={{ 
                          position: 'absolute',
                          top: 12,
                          right: 12,
                          background: 'linear-gradient(135deg, #4caf50 0%, #45a049 100%)',
                          color: 'white',
                          fontWeight: 'bold',
                        }}
                      />
                      <Typography variant="h6" sx={{ mb: 1, pr: 5 }}>
                        {similar.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {similar.age} yrs, {similar.gender}
                      </Typography>
                      <Typography variant="body2" sx={{ mt: 1, color: '#f5576c' }}>
                        {similar.diagnosis}
                      </Typography>
                      <Box sx={{ mt: 2, pt: 1, borderTop: '1px solid rgba(102, 126, 234, 0.2)' }}>
                        <Typography variant="caption" display="block">
                          Similarity: {Math.round(similar.overall_similarity * 100)}%
                        </Typography>
                        <Typography variant="caption" display="block">
                          Type: {similar.similarity_type}
                        </Typography>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </CardContent>
        </Card>
      )}
    </Box>
  );
};

export default PatientDetails;