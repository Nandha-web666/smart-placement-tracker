import React, { useState } from 'react';
import { UploadCloud, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const ResumeUploader = ({ onUploadSuccess }) => {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const [error, setError] = useState(null);

  const handleUpload = async (selectedFile) => {
    if (!selectedFile || selectedFile.type !== 'application/pdf') {
      setError("Please upload a valid PDF file.");
      return;
    }
    
    setFile(selectedFile);
    setUploading(true);
    setError(null);
    
    const formData = new FormData();
    formData.append('file', selectedFile);

    try {
      const response = await fetch('http://localhost:8000/api/v1/resume/upload', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Upload failed. Server responded with " + response.status);
      }

      const data = await response.json();
      setUploading(false);
      
      if (onUploadSuccess) onUploadSuccess(data);

    } catch (err) {
      console.error(err);
      setError(err.message);
      setUploading(false);
      setFile(null);
    }
  };

  const onDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleUpload(e.dataTransfer.files[0]);
    }
  };

  return (
    <div 
      className="glass-panel" 
      style={{ 
        padding: '30px', 
        border: isDragOver ? '2px dashed var(--primary)' : '1px solid var(--panel-border)',
        transition: 'all 0.3s'
      }}
      onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
      onDragLeave={() => setIsDragOver(false)}
      onDrop={onDrop}
    >
      <div style={{ textAlign: 'center' }}>
        {file && !uploading && !error ? (
          <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }}>
            <CheckCircle color="var(--success)" size={48} style={{ marginBottom: '15px' }} />
            <h3 style={{ marginBottom: '5px' }}>{file.name}</h3>
            <p style={{ color: 'var(--success)' }}>Analysis Complete!</p>
          </motion.div>
        ) : (
          <>
            <motion.div animate={uploading ? { y: [0, -10, 0] } : {}} transition={{ repeat: Infinity, duration: 1 }}>
              <UploadCloud color={error ? "var(--secondary)" : "var(--primary)"} size={48} style={{ marginBottom: '15px' }} />
            </motion.div>
            <h3 style={{ marginBottom: '10px' }}>Upload your latest Resume</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>Drag & drop your PDF file here, or click to browse.</p>
            {error && <p style={{ color: 'var(--secondary)', marginBottom: '15px' }}>{error}</p>}
            <input 
              type="file" 
              id="file-upload" 
              accept=".pdf" 
              style={{ display: 'none' }} 
              onChange={(e) => handleUpload(e.target.files[0])}
            />
            <label htmlFor="file-upload" className="btn-primary" style={{ display: 'inline-block' }}>
              {uploading ? 'Analyzing via AI...' : 'Browse Files'}
            </label>
          </>
        )}
      </div>
    </div>
  );
};

export default ResumeUploader;
