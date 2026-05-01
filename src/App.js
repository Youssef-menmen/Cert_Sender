import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import { checkBackendHealth } from './services/api';
import Dashboard from './pages/Dashboard';
import UploadPage from './pages/UploadPage';
import HistoryPage from './pages/HistoryPage';
import GuidePage from './pages/GuidePage';
import './styles/global.css';

function App() {
  const [backendOnline, setBackendOnline] = useState(null);

  useEffect(() => {
    const checkHealth = async () => {
      const online = await checkBackendHealth();
      setBackendOnline(online);
    };
    checkHealth();
    const interval = setInterval(checkHealth, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Router>
      <div className="app-layout">

        <aside className="sidebar">
          <div className="sidebar-logo">
            <h1>🎓 CertSender</h1>
            <p>Envoi automatique de certificats</p>
          </div>

          <nav className="sidebar-nav">
            <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`} end>
              <span className="nav-icon">📊</span>
              <span>Tableau de bord</span>
            </NavLink>
            <NavLink to="/upload" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <span className="nav-icon">📤</span>
              <span>Envoyer certificats</span>
            </NavLink>
            <NavLink to="/history" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <span className="nav-icon">📋</span>
              <span>Historique</span>
            </NavLink>
            <NavLink to="/guide" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <span className="nav-icon">📖</span>
              <span>Guide configuration</span>
            </NavLink>
          </nav>

          <div className="sidebar-status">
            <div className="status-indicator">
              <div className={`status-dot ${backendOnline === null ? '' : backendOnline ? 'online' : 'offline'}`} />
              <span>
                {backendOnline === null ? 'Connexion...' :
                 backendOnline ? 'Backend connecté' : 'Backend hors ligne'}
              </span>
            </div>
          </div>
        </aside>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard backendOnline={backendOnline} />} />
            <Route path="/upload" element={<UploadPage backendOnline={backendOnline} />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/guide" element={<GuidePage />} />
          </Routes>
        </main>

      </div>
    </Router>
  );
}

export default App;
