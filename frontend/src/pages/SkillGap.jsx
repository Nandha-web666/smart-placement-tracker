import React, { useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { motion } from 'framer-motion';
import { TrendingDown, AlertCircle, ShieldAlert, CheckCircle } from 'lucide-react';

const SkillGap = () => {
  const { docId } = useOutletContext();
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (docId) {
      fetchSkillGap();
    }
  }, [docId]);

  const fetchSkillGap = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:8000/api/v1/resume/skill-gap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resume_id: docId })
      });
      
      const result = await response.json();
      if (result.status === 'success') {
        setData(result.gap_analysis);
      } else {
        throw new Error("Failed to fetch skill gap");
      }
    } catch (err) {
      console.error(err);
      setError("Unable to retrieve skill gap data.");
    } finally {
      setLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  if (!docId) {
    return (
      <div style={{ height: '70vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <AlertCircle size={64} color="var(--text-muted)" style={{ marginBottom: '20px' }} />
        <h2 style={{ fontSize: '2rem', marginBottom: '10px' }}>No Resume Detected</h2>
        <p style={{ color: 'var(--text-muted)' }}>Please upload your resume on the Overview tab to generate the Skill Gap.</p>
      </div>
    );
  }

  return (
    <div style={{ paddingBottom: '40px' }}>
      <header style={{ marginBottom: '40px', display: 'flex', alignItems: 'center', gap: '15px' }}>
        <div style={{ background: 'rgba(255, 42, 112, 0.2)', padding: '15px', borderRadius: '12px' }}>
          <TrendingDown size={32} color="var(--secondary)" />
        </div>
        <div>
          <h1 style={{ fontSize: '2.2rem', fontWeight: 700 }}>Skill Gap Analysis</h1>
          <p style={{ color: 'var(--text-muted)' }}>Identifying your weak areas versus market demand.</p>
        </div>
      </header>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '50px' }}>
          <motion.div animate={{ rotate: -360 }} transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }} style={{ display: 'inline-block' }}>
            <TrendingDown size={40} color="var(--secondary)" />
          </motion.div>
          <p style={{ marginTop: '20px', color: 'var(--text-muted)' }}>Analyzing market vectors...</p>
        </div>
      ) : error ? (
        <div className="glass-panel" style={{ padding: '30px', textAlign: 'center', borderColor: 'var(--secondary)' }}>
          <p style={{ color: 'var(--secondary)' }}>{error}</p>
        </div>
      ) : data ? (
        <motion.div variants={containerVariants} initial="hidden" animate="visible" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '20px' }}>
          
          <motion.div variants={itemVariants} className="glass-panel" style={{ padding: '30px', gridColumn: '1 / -1' }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px', fontSize: '1.4rem' }}>
              <ShieldAlert color="var(--secondary)" /> Critical Missing Skills
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              {data.missing_skills.map((skill, idx) => (
                <span key={idx} style={{ background: 'rgba(255, 42, 112, 0.15)', color: 'var(--secondary)', padding: '10px 20px', borderRadius: '12px', fontSize: '1.1rem', border: '1px solid rgba(255, 42, 112, 0.4)', boxShadow: '0 0 15px rgba(255,42,112,0.1)' }}>
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="glass-panel" style={{ padding: '30px' }}>
            <h3 style={{ marginBottom: '15px', color: 'var(--warning)', fontSize: '1.2rem' }}>Weak Areas</h3>
            <ul style={{ listStyle: 'none' }}>
              {data.weak_areas.map((area, idx) => (
                <li key={idx} style={{ marginBottom: '10px', paddingBottom: '10px', borderBottom: '1px solid rgba(255,255,255,0.05)', color: 'var(--text-muted)' }}>
                  {area}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={itemVariants} className="glass-panel" style={{ padding: '30px' }}>
            <h3 style={{ marginBottom: '15px', color: 'var(--primary)', fontSize: '1.2rem' }}>Actionable Suggestions</h3>
            <ul style={{ listStyle: 'none' }}>
              {data.suggestions.map((sug, idx) => (
                <li key={idx} style={{ display: 'flex', gap: '10px', marginBottom: '10px', paddingBottom: '10px', borderBottom: '1px solid rgba(255,255,255,0.05)', color: 'var(--text-main)', fontWeight: 500 }}>
                  <CheckCircle size={18} color="var(--primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  {sug}
                </li>
              ))}
            </ul>
          </motion.div>

        </motion.div>
      ) : null}
    </div>
  );
};

export default SkillGap;
