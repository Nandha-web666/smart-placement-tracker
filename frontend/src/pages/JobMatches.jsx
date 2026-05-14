import React, { useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Briefcase, AlertCircle, Building, CheckCircle2 } from 'lucide-react';

const JobMatches = () => {
  const { docId, analysis } = useOutletContext();
  const [loading, setLoading] = useState(false);
  const [matches, setMatches] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (docId) {
      fetchMatches();
    }
  }, [docId]);

  const fetchMatches = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:8000/api/v1/jobs/match', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resume_id: docId })
      });
      
      const data = await response.json();
      if (data.status === 'success') {
        setMatches(data.matches);
      } else {
        throw new Error(data.detail || "Failed to fetch matches");
      }
    } catch (err) {
      console.error(err);
      setError("Unable to retrieve job matches at this time.");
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
        <p style={{ color: 'var(--text-muted)' }}>Please upload your resume on the Overview tab to generate job matches.</p>
      </div>
    );
  }

  return (
    <div style={{ paddingBottom: '40px' }}>
      <header style={{ marginBottom: '40px', display: 'flex', alignItems: 'center', gap: '15px' }}>
        <div style={{ background: 'rgba(69, 243, 255, 0.2)', padding: '15px', borderRadius: '12px' }}>
          <Briefcase size={32} color="var(--primary)" />
        </div>
        <div>
          <h1 style={{ fontSize: '2.2rem', fontWeight: 700 }}>AI Job Match Intelligence</h1>
          <p style={{ color: 'var(--text-muted)' }}>Roles matching your vector profile retrieved from Endee.</p>
        </div>
      </header>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '50px' }}>
          <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }} style={{ display: 'inline-block' }}>
            <Briefcase size={40} color="var(--primary)" />
          </motion.div>
          <p style={{ marginTop: '20px', color: 'var(--text-muted)' }}>Querying Endee Vector DB...</p>
        </div>
      ) : error ? (
        <div className="glass-panel" style={{ padding: '30px', textAlign: 'center', borderColor: 'var(--secondary)' }}>
          <p style={{ color: 'var(--secondary)' }}>{error}</p>
        </div>
      ) : matches.length === 0 ? (
        <div className="glass-panel" style={{ padding: '30px', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-muted)' }}>No matches found for your skill profile.</p>
        </div>
      ) : (
        <motion.div variants={containerVariants} initial="hidden" animate="visible" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '20px' }}>
          {matches.map((match, idx) => (
            <motion.div key={idx} variants={itemVariants} className="glass-panel" style={{ padding: '25px', display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' }}>
                <div>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '5px' }}>{match.title}</h3>
                  <p style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '5px' }}><Building size={16} /> {match.company}</p>
                </div>
                <div style={{ background: 'rgba(13, 240, 155, 0.1)', border: '1px solid rgba(13, 240, 155, 0.3)', padding: '5px 10px', borderRadius: '8px' }}>
                  <span className="glow-text" style={{ color: 'var(--success)', fontWeight: 700 }}>{match.match_score}% Match</span>
                </div>
              </div>

              <div style={{ marginBottom: '20px', flexGrow: 1 }}>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '8px' }}>Critical Missing Skills:</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {match.missing_skills.length > 0 ? match.missing_skills.map((s, i) => (
                    <span key={i} style={{ background: 'rgba(255, 255, 255, 0.05)', padding: '4px 10px', borderRadius: '4px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>{s}</span>
                  )) : <span style={{ color: 'var(--success)' }}>You meet all requirements!</span>}
                </div>
              </div>

              <button className="btn-outline" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', padding: '12px' }}>
                <CheckCircle2 size={16} /> Save to Tracker
              </button>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
};

export default JobMatches;
