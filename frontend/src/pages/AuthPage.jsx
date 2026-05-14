import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, ArrowRight, Sparkles } from 'lucide-react';
import '../index.css';

const AuthPage = () => {
  const navigate = useNavigate();

  const handleAuth = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', padding: '20px', position: 'relative' }}>
      
      {/* Dynamic background rings */}
      <div style={{ position: 'absolute', top: '10%', left: '20%', width: '300px', height: '300px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(138,43,226,0.15) 0%, transparent 70%)', filter: 'blur(40px)', zIndex: 0 }}></div>
      <div style={{ position: 'absolute', bottom: '10%', right: '15%', width: '400px', height: '400px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(69,243,255,0.1) 0%, transparent 70%)', filter: 'blur(50px)', zIndex: 0 }}></div>

      <motion.div 
        className="glass-panel" 
        style={{ width: '100%', maxWidth: '420px', padding: '40px', position: 'relative', zIndex: 10 }}
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <div style={{ display: 'inline-flex', justifyContent: 'center', alignItems: 'center', background: 'rgba(69,243,255,0.1)', padding: '12px', borderRadius: '50%', marginBottom: '15px', color: 'var(--primary)' }}>
            <Sparkles size={28} />
          </div>
          <h2 style={{ fontSize: '2.2rem', marginBottom: '10px', fontWeight: 700 }}>Welcome Back</h2>
          <p className="glow-text" style={{ color: 'var(--primary)', fontWeight: 500, fontSize: '1.1rem' }}>
            Your future starts today.
          </p>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '10px' }}>
            Sign in to continue your roadmap.
          </p>
        </div>

        <form onSubmit={handleAuth} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ position: 'relative' }}>
            <Mail size={20} color="var(--text-muted)" style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)' }} />
            <input type="email" className="input-field" placeholder="Email Address" style={{ paddingLeft: '45px' }} required />
          </div>
          <div style={{ position: 'relative' }}>
            <Lock size={20} color="var(--text-muted)" style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)' }} />
            <input type="password" className="input-field" placeholder="Password" style={{ paddingLeft: '45px' }} required />
          </div>

          <button type="submit" className="btn-primary" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', marginTop: '10px', padding: '16px' }}>
            Enter Coaching Dashboard <ArrowRight size={18} />
          </button>
        </form>

      </motion.div>
    </div>
  );
};

export default AuthPage;
