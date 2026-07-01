import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Auth from './pages/Auth';
import RoleSelection from './pages/RoleSelection';
import UserDashboard from './pages/UserDashboard';
import DepartmentDashboard from './pages/DepartmentDashboard';
import SettingsDashboard from './pages/SettingsDashboard';
import AdminDashboard from './pages/AdminDashboard';
import AudioPlayer from './components/AudioPlayer';
import ProtectedRoute from './components/ProtectedRoute';
import Footer from './components/Footer';
import { SettingsContext } from './context/SettingsContext';

function App() {
  const { settings, loading } = React.useContext(SettingsContext);

  if (loading) return null;
  return (
    <Router>
      <div className="app-layout">
        <div style={{ backgroundColor: 'var(--purple)', color: 'white', padding: '0.4rem 1rem', fontSize: '0.8rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: '500' }}>
          <div className="container" style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
            <div style={{ display: 'flex', gap: '1.5rem' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>✉ {settings?.contactEmail || 'info@vignanits.ac.in'}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>📞 {settings?.contactPhone || '9866399776'}</span>
            </div>
            <div style={{ fontWeight: 'bold', letterSpacing: '0.05em' }}>NIRF-2025</div>
          </div>
        </div>
        <Navbar />
        
        <Routes>
          <Route path="/" element={<UserDashboard />} />
          <Route path="/department/:deptName" element={<DepartmentDashboard />} />
          <Route path="/login" element={<RoleSelection />} />
          <Route path="/login/admin" element={<Auth defaultRole="ADMIN" />} />
          <Route path="/login/user" element={<Auth defaultRole="USER" />} />
          
          <Route 
            path="/admin" 
            element={
              <ProtectedRoute requiredRole="ADMIN">
                <AdminDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/settings" 
            element={
              <ProtectedRoute requiredRole="ADMIN">
                <SettingsDashboard />
              </ProtectedRoute>
            } 
          />
        </Routes>
        
        <AudioPlayer />
      </div>
      <Footer />
    </Router>
  );
}

export default App;
