import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Rocket, Target, CheckCircle2 } from 'lucide-react';

const GoalOnboardingModal = ({ extractedSkills, onSubmit }) => {
  const [company, setCompany] = useState('');
  const [level, setLevel] = useState('Beginner');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ company, level, skills: extractedSkills });
  };

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="glass-panel"
        style={{ width: '100%', maxWidth: '500px', padding: '40px', background: 'rgba(15, 15, 20, 0.9)', border: '1px solid rgba(69, 243, 255, 0.3)', boxShadow: '0 0 50px rgba(69, 243, 255, 0.1)' }}
      >
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <Rocket size={40} color="var(--primary)" style={{ marginBottom: '15px' }} />
          <h2 style={{ fontSize: '1.8rem', marginBottom: '10px' }}>Set Your Career Target</h2>
          <p style={{ color: 'var(--text-muted)' }}>Resume analyzed! Let's lock in your placement goal to generate your custom AI roadmap.</p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Target Company (e.g. Google, Stripe)</label>
            <div style={{ position: 'relative' }}>
              <Target size={18} color="var(--text-muted)" style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)' }} />
              <input type="text" className="input-field" placeholder="Enter dream company..." style={{ paddingLeft: '45px' }} required value={company} onChange={(e) => setCompany(e.target.value)} />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Current Experience Level</label>
            <select className="input-field" value={level} onChange={(e) => setLevel(e.target.value)}>
              <option value="Beginner">Beginner (0-1 Years)</option>
              <option value="Intermediate">Intermediate (1-3 Years)</option>
              <option value="Advanced">Advanced (3+ Years)</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>AI Extracted Base Skills</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', padding: '15px', background: 'rgba(0,0,0,0.2)', borderRadius: '8px', border: '1px solid var(--panel-border)' }}>
              {extractedSkills?.map((skill, i) => (
                <span key={i} style={{ display: 'flex', alignItems: 'center', gap: '5px', background: 'rgba(255,255,255,0.05)', padding: '4px 10px', borderRadius: '4px', fontSize: '0.85rem' }}>
                  <CheckCircle2 size={12} color="var(--success)" /> {skill}
                </span>
              ))}
              {(!extractedSkills || extractedSkills.length === 0) && <span style={{ color: 'var(--text-muted)' }}>No key skills extracted.</span>}
            </div>
          </div>

          <button type="submit" className="btn-primary" style={{ marginTop: '10px', padding: '15px', fontSize: '1.05rem' }}>
            Generate My Custom Roadmap
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default GoalOnboardingModal;
