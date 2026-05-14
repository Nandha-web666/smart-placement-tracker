import React from 'react';
import { motion } from 'framer-motion';
import { Compass, CheckCircle, Circle, ArrowDown } from 'lucide-react';

const RoadmapView = () => {
  const roadmapData = [
    { week: 'Week 1', title: 'Data Structures Base', tasks: ['Arrays & Hashing', 'Two Pointers'], status: 'completed' },
    { week: 'Week 2', title: 'Core Algorithms', tasks: ['Sliding Window', 'Binary Search'], status: 'completed' },
    { week: 'Week 3', title: 'Advanced React', tasks: ['Context API', 'Custom Hooks', 'Performance Eval'], status: 'in-progress' },
    { week: 'Week 4', title: 'System Design Basics', tasks: ['Client-Server Model', 'Database Scaling'], status: 'locked' },
    { week: 'Week 5', title: 'Mock Interviews', tasks: ['Behavioral Prep', 'Mock Coding Interview'], status: 'locked' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 }
  };

  return (
    <div style={{ paddingBottom: '50px' }}>
      <header style={{ marginBottom: '40px', display: 'flex', alignItems: 'center', gap: '15px' }}>
        <div style={{ background: 'rgba(138,43,226,0.2)', padding: '15px', borderRadius: '12px' }}>
          <Compass size={32} color="#8a2be2" />
        </div>
        <div>
          <h1 style={{ fontSize: '2.2rem', fontWeight: 700 }}>Your AI Learning Roadmap</h1>
          <p style={{ color: 'var(--text-muted)' }}>Structured exactly to close the gap between your resume and your target role.</p>
        </div>
      </header>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{ maxWidth: '800px', margin: '0 auto', position: 'relative' }}
      >
        {/* Vertical Line */}
        <div style={{ position: 'absolute', left: '24px', top: '20px', bottom: '20px', width: '2px', background: 'rgba(255,255,255,0.1)', zIndex: 0 }}></div>

        {roadmapData.map((stage, index) => (
          <motion.div key={index} variants={itemVariants} style={{ display: 'flex', gap: '30px', marginBottom: '40px', position: 'relative', zIndex: 1 }}>
            
            {/* Status Icon Indicator */}
            <div style={{ flexShrink: 0, width: '50px', display: 'flex', justifyContent: 'center', paddingTop: '5px' }}>
              {stage.status === 'completed' && <div style={{ background: 'var(--bg-color)' }}><CheckCircle color="var(--success)" size={28} /></div>}
              {stage.status === 'in-progress' && <div style={{ background: 'var(--bg-color)', WebkitAnimation: 'pulse 2s infinite' }}><Circle fill="var(--primary)" color="var(--primary)" size={28} /></div>}
              {stage.status === 'locked' && <div style={{ background: 'var(--bg-color)' }}><Circle color="var(--panel-border)" size={28} /></div>}
            </div>

            {/* Content Card */}
            <div className="glass-panel" style={{ flexGrow: 1, padding: '25px', border: stage.status === 'in-progress' ? '1px solid rgba(69, 243, 255, 0.5)' : '1px solid var(--panel-border)', opacity: stage.status === 'locked' ? 0.6 : 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px' }}>{stage.week}</span>
                {stage.status === 'in-progress' && <span className="glow-text" style={{ color: 'var(--primary)', fontSize: '0.85rem', fontWeight: 600, padding: '4px 10px', background: 'rgba(69,243,255,0.1)', borderRadius: '15px' }}>CURRENT FOCUS</span>}
              </div>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '15px', color: stage.status === 'completed' ? 'var(--text-muted)' : '#fff' }}>{stage.title}</h3>
              
              <ul style={{ listStyle: 'none' }}>
                {stage.tasks.map((task, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px', color: stage.status === 'completed' ? 'var(--text-muted)' : 'var(--text-main)', fontSize: '0.95rem' }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: stage.status === 'completed' ? 'var(--success)' : 'var(--primary)' }}></div>
                    {task}
                  </li>
                ))}
              </ul>
            </div>

          </motion.div>
        ))}

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
          <button className="btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><ArrowDown size={18} /> Load Extrapolated Weeks</button>
        </div>
      </motion.div>
    </div>
  );
};

export default RoadmapView;
