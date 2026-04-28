import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Upload, FileUp, CheckCircle, AlertCircle, QrCode } from 'lucide-react';
import { motion } from 'framer-motion';

const UploadPage = () => {
  const [file, setFile] = useState(null);
  const [symbolNo, setSymbolNo] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file || !symbolNo) {
      setError('Please provide both symbol number and file.');
      return;
    }

    setLoading(true);
    setError('');

    const formData = new FormData();
    formData.append('report', file);
    formData.append('symbolNo', symbolNo);

    try {
      const response = await axios.post('http://localhost:5000/api/reports/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      navigate(`/result/${symbolNo}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to upload report.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card" 
      style={{ maxWidth: '600px', margin: '3rem auto', padding: '3rem' }}
    >
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <div style={{ 
          background: 'rgba(37, 99, 235, 0.1)', 
          width: '64px', 
          height: '64px', 
          borderRadius: '1rem', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          margin: '0 auto 1.5rem',
          color: 'var(--primary)'
        }}>
          <FileUp size={32} />
        </div>
        <h1 style={{ fontSize: '1.875rem', fontWeight: 700, marginBottom: '0.5rem' }}>Upload Medical Report</h1>
        <p style={{ color: 'var(--text-muted)' }}>Securely upload and verify medical reports with QR integration.</p>
      </div>

      <form onSubmit={handleUpload} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div>
          <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem', fontSize: '0.9rem' }}>Unique Symbol Number</label>
          <input 
            type="text" 
            className="input" 
            placeholder="e.g. SNO-357"
            value={symbolNo}
            onChange={(e) => setSymbolNo(e.target.value)}
          />
        </div>

        <div>
          <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem', fontSize: '0.9rem' }}>Medical Report (DOCX)</label>
          <div 
            style={{ 
              border: '2px dashed var(--border)', 
              borderRadius: '1rem', 
              padding: '2rem', 
              textAlign: 'center',
              cursor: 'pointer',
              background: file ? 'rgba(16, 185, 129, 0.05)' : 'transparent',
              borderColor: file ? 'var(--success)' : 'var(--border)',
              transition: 'all 0.2s'
            }}
            onClick={() => document.getElementById('file-input').click()}
          >
            <input 
              id="file-input"
              type="file" 
              accept=".docx" 
              style={{ display: 'none' }}
              onChange={(e) => setFile(e.target.files[0])}
            />
            {file ? (
              <div style={{ color: 'var(--success)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                <CheckCircle size={20} />
                <span style={{ fontWeight: 500 }}>{file.name}</span>
              </div>
            ) : (
              <div style={{ color: 'var(--text-muted)' }}>
                <Upload size={24} style={{ marginBottom: '0.5rem' }} />
                <p>Click to browse or drag and drop</p>
                <p style={{ fontSize: '0.8rem' }}>Only .docx files are supported</p>
              </div>
            )}
          </div>
        </div>

        {error && (
          <div style={{ color: 'var(--danger)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
            <AlertCircle size={16} />
            {error}
          </div>
        )}

        <button 
          type="submit" 
          className="btn btn-primary" 
          disabled={loading}
          style={{ width: '100%', padding: '1rem' }}
        >
          {loading ? 'Processing...' : 'Upload & Generate Report'}
        </button>

        <div style={{ position: 'relative', textAlign: 'center', margin: '1rem 0' }}>
          <hr style={{ border: 'none', borderTop: '1px solid var(--border)' }} />
          <span style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', background: 'white', padding: '0 1rem', color: 'var(--text-muted)', fontSize: '0.8rem' }}>OR</span>
        </div>

        <button 
          type="button" 
          className="btn" 
          style={{ width: '100%', padding: '1rem', background: 'rgba(37, 99, 235, 0.05)', color: 'var(--primary)', border: '1px solid rgba(37, 99, 235, 0.1)' }}
          onClick={() => navigate('/scan')}
        >
          <QrCode size={20} /> Scan Existing QR Code
        </button>
      </form>
    </motion.div>
  );
};

export default UploadPage;
