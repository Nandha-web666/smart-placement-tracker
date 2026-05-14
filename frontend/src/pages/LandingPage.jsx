import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BrainCircuit, Rocket, Target, Trophy } from 'lucide-react';
import '../index.css';

const Particles = () => {
  const [particles, setParticles] = useState([]);
  
  useEffect(() => {
    const list = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      duration: Math.random() * 5 + 5,
      delay: Math.random() * 5
    }));
    setParticles(list);
  }, []);

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 0 }}>
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`
          }}
        />
      ))}
    </div>
  );
};

const LandingPage = () => {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6 } }
  };

  return (
    <div className="landing-container" style={{ position: 'relative' }}>
      <Particles />
      <nav className="glass-panel" style={{ position: 'relative', zIndex: 10, margin: '20px', padding: '15px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <BrainCircuit color="var(--primary)" size={28} />
          <h2 style={{ fontSize: '1.2rem', fontWeight: 600 }}>Nexus<span className="glow-text" style={{ color: 'var(--primary)' }}>Coach</span></h2>
        </div>
        <button className="btn-outline" onClick={() => navigate('/auth')}>
          Sign In
        </button>
      </nav>

      <main style={{ position: 'relative', zIndex: 10, padding: '80px 20px', textAlign: 'center', maxWidth: '1000px', margin: '0 auto' }}>
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} style={{ display: 'inline-block', padding: '5px 15px', background: 'rgba(69, 243, 255, 0.1)', borderRadius: '20px', border: '1px solid rgba(69, 243, 255, 0.2)', marginBottom: '20px', color: 'var(--primary)', fontWeight: 500 }}>
            Your Personal AI Career Mentor
          </motion.div>
          <motion.h1 variants={itemVariants} className="glow-text" style={{ fontSize: '4.5rem', fontWeight: 800, marginBottom: '20px', background: 'linear-gradient(to right, #fff, var(--primary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Track. Improve. Get Placed.
          </motion.h1>
          <motion.p variants={itemVariants} style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '40px', maxWidth: '750px', margin: '0 auto 40px auto', lineHeight: 1.6 }}>
            Upload your resume, set your dream company, and let our AI generate a personalized multi-week learning roadmap. Stay consistent, build daily active streaks, and lock in your future.
          </motion.p>
          
          <motion.div variants={itemVariants} style={{ display: 'flex', gap: '20px', justifyContent: 'center', marginBottom: '80px' }}>
            <button className="btn-primary" onClick={() => navigate('/auth')} style={{ fontSize: '1.1rem', padding: '15px 40px' }}>
              Start My Journey
            </button>
          </motion.div>

          <motion.div variants={containerVariants} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px', textAlign: 'left' }}>
            <div className="glass-panel" style={{ padding: '30px' }}>
              <Trophy color="var(--primary)" size={32} style={{ marginBottom: '15px' }} />
              <h3 style={{ marginBottom: '10px' }}>Daily ConsistencyTracker</h3>
              <p style={{ color: 'var(--text-muted)' }}>Build powerful habits with daily streaks. Watch your progress bar fill as you conquer tasks.</p>
            </div>
            <div className="glass-panel" style={{ padding: '30px' }}>
              <BrainCircuit color="#8a2be2" size={32} style={{ marginBottom: '15px' }} />
              <h3 style={{ marginBottom: '10px' }}>Personal AI Roadmap</h3>
              <p style={{ color: 'var(--text-muted)' }}>Get a customized weekly breakdown exactly mapped to the skills your dream company demands.</p>
            </div>
            <div className="glass-panel" style={{ padding: '30px' }}>
              <Rocket color="var(--success)" size={32} style={{ marginBottom: '15px' }} />
              <h3 style={{ marginBottom: '10px' }}>Goal Focused Mentorship</h3>
              <p style={{ color: 'var(--text-muted)' }}>More than a tracker. Receive daily motivational alerts pushing you beyond your comfort zone.</p>
            </div>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
};

export default LandingPage;
