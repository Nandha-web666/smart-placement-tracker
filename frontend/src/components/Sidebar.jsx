import React from 'react';
import { LayoutDashboard, Compass, UploadCloud, Briefcase, TrendingUp, LogOut } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const navItems = [
  { icon: LayoutDashboard, label: 'Overview', path: '/dashboard/overview' },
  { icon: Compass, label: 'AI Roadmap', path: '/dashboard/roadmap' },
  { icon: UploadCloud, label: 'Resume Analyzer', path: '/dashboard/resume' },
  { icon: Briefcase, label: 'Job Matches', path: '/dashboard/jobs' },
  { icon: TrendingUp, label: 'Skill Gap', path: '/dashboard/skills' },
];

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="glass-panel" style={{ width: '260px', height: 'calc(100vh - 40px)', margin: '20px 0 20px 20px', display: 'flex', flexDirection: 'column', borderRadius: '16px' }}>
      <div style={{ padding: '30px 20px', borderBottom: '1px solid var(--panel-border)' }}>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 700 }}>Nexus<span className="glow-text" style={{ color: 'var(--primary)' }}>Coach</span></h2>
      </div>

      <nav style={{ flex: 1, padding: '20px 0' }}>
        <ul style={{ listStyle: 'none' }}>
          {navItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = location.pathname.includes(item.path);
            
            return (
              <li key={index} style={{ padding: '0 15px', marginBottom: '8px' }}>
                <button 
                  onClick={() => navigate(item.path)}
                  style={{ 
                    width: '100%', 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '12px', 
                    padding: '12px 20px', 
                    background: isActive ? 'linear-gradient(90deg, rgba(69, 243, 255, 0.15), transparent)' : 'transparent',
                    border: 'none',
                    borderLeft: isActive ? '3px solid var(--primary)' : '3px solid transparent',
                    color: isActive ? 'var(--primary)' : 'var(--text-muted)',
                    borderRadius: '0 8px 8px 0',
                    cursor: 'pointer',
                    transition: 'var(--transition)',
                    textAlign: 'left',
                    fontWeight: isActive ? 600 : 400
                  }}
                  onMouseOver={(e) => {
                    if (!isActive) e.currentTarget.style.color = '#fff';
                  }}
                  onMouseOut={(e) => {
                    if (!isActive) e.currentTarget.style.color = 'var(--text-muted)';
                  }}
                >
                  <Icon size={20} />
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div style={{ padding: '20px', borderTop: '1px solid var(--panel-border)' }}>
        <button 
          onClick={() => navigate('/')}
          style={{ 
            width: '100%', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '10px', 
            background: 'none', 
            border: 'none', 
            color: 'var(--text-muted)', 
            cursor: 'pointer',
            padding: '10px',
            transition: 'var(--transition)'
          }}
          onMouseOver={(e) => { e.currentTarget.style.color = '#ff2a70'; }}
          onMouseOut={(e) => { e.currentTarget.style.color = 'var(--text-muted)'; }}
        >
          <LogOut size={20} />
          Sign Out
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
