import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useOutletContext } from 'react-router-dom';
import { Target, TrendingUp, AlertCircle, Sparkles, CheckCircle2 } from 'lucide-react';
import ResumeUploader from '../components/ResumeUploader';
import GoalOnboardingModal from '../components/GoalOnboardingModal';
import DailyTracker from '../components/DailyTracker';

const Overview = ({ forceUpload = false }) => {
  const { analysis, setAnalysis, setDocId } = useOutletContext();
  const [showGoalModal, setShowGoalModal] = useState(false);
  const [goalData, setGoalData] = useState(null);

  const handleUploadSuccess = (data) => {
    setAnalysis(data.analysis);
    setDocId(data.doc_id);
    setShowGoalModal(true);
  };

  const handleGoalSubmit = (data) => {
    setGoalData(data);
    setShowGoalModal(false);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { y: 10, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <>
      <header style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '2.2rem', fontWeight: 700 }}>
          {goalData ? `Pursuing ${goalData.company}` : "Welcome, Future Engineer"}
        </h1>
        <p style={{ color: 'var(--text-muted)' }}>
          {goalData ? "Stay focused on your daily tasks to reach your goal." : "Start by uploading your resume to let AI build your roadmap."}
        </p>
      </header>

      <motion.div 
        className="dashboard-grid"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)', gap: '20px', marginBottom: '40px' }}
      >
        {/* Left Column: Upload / Progress / Gap */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {(!analysis || forceUpload) && (
            <motion.div variants={itemVariants}>
              <ResumeUploader onUploadSuccess={handleUploadSuccess} />
            </motion.div>
          )}

          {analysis && (
            <>
              <motion.div variants={itemVariants} className="glass-panel" style={{ padding: '25px', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: 0, right: 0, padding: '15px' }}>
                  <Target size={30} style={{ opacity: 0.1 }} />
                </div>
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
                  <TrendingUp size={20} color="var(--primary)" /> Coach Analytics
                </h3>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                  <div>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '5px' }}>Target Readiness</p>
                    <div style={{ display: 'flex', alignItems: 'flex-end', gap: '10px' }}>
                      <span className="glow-text" style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary)', lineHeight: 1 }}>{analysis.score}%</span>
                    </div>
                  </div>
                </div>

                <div style={{ background: 'rgba(0,0,0,0.3)', height: '8px', borderRadius: '4px', overflow: 'hidden', marginTop: '20px' }}>
                  <motion.div 
                    initial={{ width: 0 }} 
                    animate={{ width: `${analysis.score}%` }} 
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    style={{ background: 'linear-gradient(90deg, var(--primary), #8a2be2)', height: '100%', borderRadius: '4px' }} 
                  />
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="glass-panel" style={{ padding: '25px' }}>
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '15px' }}>
                  <AlertCircle size={20} color="var(--secondary)" /> Skill Gap Summary
                </h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                  {analysis.missing.map((skill, index) => (
                    <span key={index} style={{ background: 'rgba(255, 42, 112, 0.1)', color: 'var(--secondary)', padding: '6px 14px', borderRadius: '8px', fontSize: '0.9rem', border: '1px solid rgba(255, 42, 112, 0.2)' }}>
                      Prioritize: {skill}
                    </span>
                  ))}
                  {analysis.matched.map((skill, index) => (
                    <span key={index} style={{ background: 'rgba(69, 243, 255, 0.05)', color: 'var(--text-muted)', padding: '6px 14px', borderRadius: '8px', fontSize: '0.9rem', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                      {skill} <CheckCircle2 size={12} style={{display:'inline', color:'var(--success)', marginLeft:'4px'}}/>
                    </span>
                  ))}
                </div>
              </motion.div>
            </>
          )}
        </div>

        {/* Right Column: Tracker & Reminders */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Motivational Reminder */}
          <motion.div variants={itemVariants} className="glass-panel" style={{ padding: '25px', background: 'linear-gradient(135deg, rgba(69,243,255,0.1), rgba(138,43,226,0.1))', border: '1px solid rgba(69,243,255,0.3)' }}>
            <div style={{ display: 'flex', gap: '15px', alignItems: 'flex-start' }}>
              <div style={{ background: 'rgba(69,243,255,0.2)', padding: '10px', borderRadius: '12px' }}>
                <Sparkles size={24} color="var(--primary)" />
              </div>
              <div>
                <h4 style={{ fontSize: '1rem', marginBottom: '5px', color: '#fff' }}>Daily Coach Message</h4>
                <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.95rem', lineHeight: 1.5 }}>
                  "Great things are not done by impulse, but by a series of small things brought together. Stay consistent today."
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} style={{ flexGrow: 1 }}>
            <DailyTracker isActive={!!analysis} />
          </motion.div>

        </div>
      </motion.div>

      <AnimatePresence>
        {showGoalModal && (
          <GoalOnboardingModal 
            extractedSkills={analysis.matched} 
            onSubmit={handleGoalSubmit} 
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default Overview;
