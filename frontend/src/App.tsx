import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import { ThemeProvider, CssBaseline } from '@mui/material'
import { AppBar, Toolbar, Typography, Box, Button } from '@mui/material'
import PatientsList from './components/PatientsList'
import PatientDetails from './components/PatientDetails'
import Dashboard from './components/Dashboard' 
import { theme } from './theme'
import './App.css'

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Box className="app" sx={{ minHeight: '100vh', background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 100%)' }}>
          <AppBar 
            position="sticky" 
            sx={{ 
              background: 'rgba(26, 26, 26, 0.8)',
              backdropFilter: 'blur(20px)',
              boxShadow: '0 4px 30px rgba(0, 0, 0, 0.3)',
              borderBottom: '1px solid rgba(102, 126, 234, 0.2)',
            }}
          >
            <Toolbar>
              <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700 }}>
                🧠 Brain Scan Analysis
              </Typography>
              <Button component={Link} to="/" color="inherit" sx={{ mx: 1 }}>
                Dashboard
              </Button>
              <Button component={Link} to="/patients" color="inherit" sx={{ mx: 1 }}>
                Patients
              </Button>
            </Toolbar>
          </AppBar>

          <Box sx={{ px: 4, py: 4, width: '100%' }}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/patients" element={<PatientsList />} />
              <Route path="/patients/:id" element={<PatientDetails />} />
            </Routes>
          </Box>

          <Box 
            component="footer" 
            sx={{ 
              py: 3, 
              textAlign: 'center',
              background: 'rgba(26, 26, 26, 0.6)',
              backdropFilter: 'blur(10px)',
              borderTop: '1px solid rgba(102, 126, 234, 0.1)',
            }}
          >
            <Typography variant="body2" color="text.secondary">
              Brain Scan Analysis System - Neuroscience Research Database
            </Typography>
          </Box>
        </Box>
      </Router>
    </ThemeProvider>
  )
}

export default App
