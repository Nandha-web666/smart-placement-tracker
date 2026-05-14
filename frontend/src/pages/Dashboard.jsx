import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';

const Dashboard = () => {
  const [docId, setDocId] = useState(null);
  const [analysis, setAnalysis] = useState(null);

  const contextValue = { docId, setDocId, analysis, setAnalysis };

  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content" style={{ position: 'relative' }}>
        {/* Dynamic Background */}
        <div style={{ position: 'fixed', top: '0', right: '0', width: '50vw', height: '100vh', background: 'radial-gradient(ellipse at top right, rgba(69, 243, 255, 0.05), transparent 70%)', pointerEvents: 'none', zIndex: 0 }}></div>
        
        <div style={{ position: 'relative', zIndex: 10, maxWidth: '1200px', margin: '0 auto' }}>
          <Outlet context={contextValue} />
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
