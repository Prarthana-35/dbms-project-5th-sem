import { useEffect, useState } from 'react';
import { 
  Box, Grid, Card, CardContent, Typography, 
  ToggleButton, ToggleButtonGroup, LinearProgress 
} from '@mui/material';
import { BarChart, ThreeDRotation } from '@mui/icons-material';
import { Bar3DChart } from './charts/3d/Bar3DChart';
import { statsAPI } from '../services/api';
import type { DatabaseStats } from '../types';

const Dashboard = () => {
  const [stats, setStats] = useState<DatabaseStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [chartMode, setChartMode] = useState<'2d' | '3d'>('2d');
  const [animationKey, setAnimationKey] = useState(0);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      setLoading(true);
      const data = await statsAPI.getAll();
      setStats(data);
      setAnimationKey(prev => prev + 1); 
    } catch (err) {
      setError('Failed to load statistics');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChartModeChange = (
    _event: React.MouseEvent<HTMLElement>,
    newMode: '2d' | '3d' | null,
  ) => {
    if (newMode !== null) {
      setChartMode(newMode);
      setAnimationKey(prev => prev + 1); 
    }
  };

  if (loading) return <Box className="loading"><LinearProgress /></Box>;
  if (error) return <Box className="error"><Typography color="error">{error}</Typography></Box>;
  if (!stats) return null;

  const maxDiagnosisCount = Math.max(...stats.diagnosisStats.map(item => item.count));
  const maxTumorCount = Math.max(...stats.tumorTypeStats.map(item => item.count));

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700 }}>
          Dashboard Overview
        </Typography>
        <ToggleButtonGroup
          value={chartMode}
          exclusive
          onChange={handleChartModeChange}
          size="small"
          sx={{ 
            background: 'rgba(26, 26, 26, 0.6)',
            backdropFilter: 'blur(10px)',
            borderRadius: '8px',
          }}
        >
          <ToggleButton value="2d">
            <BarChart sx={{ mr: 1 }} /> 2D
          </ToggleButton>
          <ToggleButton value="3d">
            <ThreeDRotation sx={{ mr: 1 }} /> 3D
          </ToggleButton>
        </ToggleButtonGroup>
      </Box>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={4}>
          <Card 
            className="glass-card glass-card-hover glow-primary"
            sx={{ 
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
            }}
          >
            <CardContent sx={{ textAlign: 'center', py: 4 }}>
              <Typography variant="h2" sx={{ 
                fontWeight: 'bold',
                color: 'white !important',
                WebkitBackgroundClip: 'unset',
                WebkitTextFillColor: 'unset',
              }}>
                {stats.totalPatients}
              </Typography>
              <Typography variant="h6" sx={{ mt: 1, opacity: 0.9 }}>
                Total Patients
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card 
            className="glass-card glass-card-hover glow-primary"
            sx={{ 
              background: 'linear-gradient(135deg, #764ba2 0%, #f093fb 100%)',
              color: 'white',
            }}
          >
            <CardContent sx={{ textAlign: 'center', py: 4 }}>
              <Typography variant="h2" sx={{ 
                fontWeight: 'bold',
                color: 'white !important',
                WebkitBackgroundClip: 'unset',
                WebkitTextFillColor: 'unset',
              }}>
                {stats.totalScans}
              </Typography>
              <Typography variant="h6" sx={{ mt: 1, opacity: 0.9 }}>
                Brain Scans
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card 
            className="glass-card glass-card-hover glow-secondary"
            sx={{ 
              background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
              color: 'white',
            }}
          >
            <CardContent sx={{ textAlign: 'center', py: 4 }}>
              <Typography variant="h2" sx={{ 
                fontWeight: 'bold',
                color: 'white !important',
                WebkitBackgroundClip: 'unset',
                WebkitTextFillColor: 'unset',
              }}>
                {stats.totalSegmentations}
              </Typography>
              <Typography variant="h6" sx={{ mt: 1, opacity: 0.9 }}>
                Segmentations
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card className="glass-card" sx={{ height: chartMode === '3d' ? '500px' : 'auto' }}>
            <CardContent sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
                Diagnosis Distribution
              </Typography>
              {chartMode === '2d' ? (
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {stats.diagnosisStats.map((item, index) => (
                    <Box key={item.diagnosis}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                        <Typography variant="body2" fontWeight={500}>
                          {item.diagnosis}
                        </Typography>
                        <Typography variant="body2" fontWeight="bold">
                          {item.count}
                        </Typography>
                      </Box>
                      <Box sx={{ position: 'relative', height: 8, background: 'rgba(102, 126, 234, 0.1)', borderRadius: 4, overflow: 'hidden' }}>
                        <Box
                          key={`${animationKey}-${index}`}
                          className="bar-animated"
                          sx={{
                            height: '100%',
                            background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
                            borderRadius: 4,
                            width: `${(item.count / maxDiagnosisCount) * 100}%`,
                            boxShadow: '0 0 10px rgba(102, 126, 234, 0.5)',
                          }}
                        />
                      </Box>
                    </Box>
                  ))}
                </Box>
              ) : (
                <Box sx={{ flex: 1 }}>
                  <Bar3DChart
                    data={[stats.diagnosisStats.map(item => item.count)]}
                    zLabels={stats.diagnosisStats.map(item => item.diagnosis)}
                    colorScheme="purple"
                    showGrid={true}
                    showLabels={true}
                    yLabel="Count"
                    maxHeight={10}
                  />
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card className="glass-card" sx={{ height: chartMode === '3d' ? '500px' : 'auto' }}>
            <CardContent sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
                Tumor Type Distribution
              </Typography>
              {chartMode === '2d' ? (
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {stats.tumorTypeStats.map((item, index) => (
                    <Box key={item.tumor_type}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                        <Typography variant="body2" fontWeight={500}>
                          {item.tumor_type}
                        </Typography>
                        <Typography variant="body2" fontWeight="bold">
                          {item.count}
                        </Typography>
                      </Box>
                      <Box sx={{ position: 'relative', height: 8, background: 'rgba(240, 147, 251, 0.1)', borderRadius: 4, overflow: 'hidden' }}>
                        <Box
                          key={`${animationKey}-${index}`}
                          className="bar-animated"
                          sx={{
                            height: '100%',
                            background: 'linear-gradient(90deg, #f093fb 0%, #f5576c 100%)',
                            borderRadius: 4,
                            width: `${(item.count / maxTumorCount) * 100}%`,
                            boxShadow: '0 0 10px rgba(240, 147, 251, 0.5)',
                          }}
                        />
                      </Box>
                    </Box>
                  ))}
                </Box>
              ) : (
                <Box sx={{ flex: 1 }}>
                  <Bar3DChart
                    data={[stats.tumorTypeStats.map(item => item.count)]}
                    zLabels={stats.tumorTypeStats.map(item => item.tumor_type)}
                    colorScheme="orange"
                    showGrid={true}
                    showLabels={true}
                    yLabel="Count"
                    maxHeight={10}
                  />
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
