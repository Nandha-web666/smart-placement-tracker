import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import Overview from './pages/Overview';
import RoadmapView from './pages/RoadmapView';
import JobMatches from './pages/JobMatches';
import SkillGap from './pages/SkillGap';

import './index.css';

function App() {
  return (
    <Router>
      <div className="app-wrapper">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/auth" element={<AuthPage />} />
          
          {/* Dashboard Nested Routing */}
          <Route path="/dashboard" element={<Dashboard />}>
            <Route index element={<Navigate to="overview" replace />} />
            <Route path="overview" element={<Overview />} />
            <Route path="roadmap" element={<RoadmapView />} />
            {/* Future stubs */}
            <Route path="resume" element={<Overview forceUpload={true} />} />
            <Route path="jobs" element={<JobMatches />} />
            <Route path="skills" element={<SkillGap />} />
          </Route>
        </Routes>
      </div>
    </Router>
  );
}

export default App;
