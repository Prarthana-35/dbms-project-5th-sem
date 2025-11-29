import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import PatientsList from './components/PatientsList'
import PatientDetails from './components/PatientDetails'
import Dashboard from './components/Dashboard'
import './App.css'

function App() {
  return (
    <Router>
      <div className="app">
        <nav className="navbar">
          <div className="nav-container">
            <h1 className="nav-title">🧠 Brain Scan Analysis</h1>
            <div className="nav-links">
              <Link to="/">Dashboard</Link>
              <Link to="/patients">Patients</Link>
            </div>
          </div>
        </nav>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/patients" element={<PatientsList />} />
            <Route path="/patients/:id" element={<PatientDetails />} />
          </Routes>
        </main>

        <footer className="footer">
          <p>Brain Scan Analysis System - Neuroscience Research Database</p>
        </footer>
      </div>
    </Router>
  )
}

export default App
