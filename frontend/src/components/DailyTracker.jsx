import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, Flame } from 'lucide-react';

const DailyTracker = ({ isActive }) => {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Review React.js Hooks", done: false },
    { id: 2, text: "Solve 2 LeetCode problems (Arrays)", done: true },
    { id: 3, text: "Update Resume Summary", done: false }
  ]);

  const streak = 3;

  const toggleTask = (id) => {
    if (!isActive) return;
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const completed = tasks.filter(t => t.done).length;
  const progressPercent = Math.round((completed / tasks.length) * 100);

  return (
    <div className="glass-panel" style={{ padding: '25px', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Calendar size={20} color="var(--primary)" /> Daily Action Plan
        </h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', background: 'rgba(255, 184, 0, 0.1)', padding: '5px 10px', borderRadius: '20px', border: '1px solid rgba(255, 184, 0, 0.2)' }}>
          <Flame size={16} color="var(--warning)" />
          <span style={{ color: 'var(--warning)', fontWeight: 600 }}>{streak} Day Streak!</span>
        </div>
      </div>

      {!isActive ? (
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.5 }}>
          <p>Upload resume to generate tasks.</p>
        </div>
      ) : (
        <>
          <div style={{ marginBottom: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '8px', color: 'var(--text-muted)' }}>
              <span>Today's Progress</span>
              <span style={{ color: 'var(--primary)', fontWeight: 600 }}>{progressPercent}%</span>
            </div>
            <div style={{ background: 'rgba(0,0,0,0.3)', height: '6px', borderRadius: '3px', overflow: 'hidden' }}>
              <motion.div 
                animate={{ width: `${progressPercent}%` }} 
                transition={{ duration: 0.5 }}
                style={{ background: 'var(--primary)', height: '100%', borderRadius: '3px' }} 
              />
            </div>
          </div>

          <ul style={{ listStyle: 'none', flex: 1, display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {tasks.map(task => (
              <li key={task.id} 
                  style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '12px', 
                    padding: '12px', 
                    background: task.done ? 'rgba(13, 240, 155, 0.05)' : 'rgba(255,255,255,0.02)', 
                    border: '1px solid',
                    borderColor: task.done ? 'rgba(13, 240, 155, 0.2)' : 'rgba(255,255,255,0.05)',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    transition: 'var(--transition)'
                  }}
                  onClick={() => toggleTask(task.id)}
              >
                <div style={{ color: task.done ? 'var(--success)' : 'var(--text-muted)' }}>
                  {task.done ? <CheckCircle2 size={20} /> : <div style={{width: 18, height: 18, border: '2px solid var(--text-muted)', borderRadius: '50%'}}></div>}
                </div>
                <span style={{ 
                  color: task.done ? 'var(--text-muted)' : 'var(--text-main)', 
                  textDecoration: task.done ? 'line-through' : 'none',
                  fontSize: '0.95rem'
                }}>
                  {task.text}
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
};

export default DailyTracker;
