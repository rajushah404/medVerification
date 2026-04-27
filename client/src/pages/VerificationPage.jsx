import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { ShieldCheck, XCircle, User, Hash, Calendar, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const VerificationPage = () => {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const verify = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/reports/verify/${id}`);
        setData(response.data);
      } catch (err) {
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    verify();
  }, [id]);

  if (loading) return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '60vh' }}>
      <div className="animate-spin" style={{ width: '40px', height: '40px', border: '4px solid var(--border)', borderTopColor: 'var(--primary)', borderRadius: '50%' }}></div>
      <p style={{ marginTop: '1rem', color: 'var(--text-muted)' }}>Verifying Report Authenticity...</p>
    </div>
  );

  if (error || !data) return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-card" 
      style={{ maxWidth: '500px', margin: '4rem auto', padding: '3rem', textAlign: 'center', border: '2px solid var(--danger)' }}
    >
      <XCircle size={64} color="var(--danger)" style={{ marginBottom: '1.5rem' }} />
      <h1 style={{ color: 'var(--danger)', marginBottom: '1rem' }}>Invalid Report</h1>
      <p style={{ color: 'var(--text-muted)' }}>This medical report could not be verified. It may be forged or the link may have expired.</p>
    </motion.div>
  );

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card" 
      style={{ maxWidth: '500px', margin: '2rem auto', padding: '0', overflow: 'hidden' }}
    >
      <div style={{ background: 'var(--success)', padding: '3rem 2rem', textAlign: 'center', color: 'white' }}>
        <ShieldCheck size={80} style={{ marginBottom: '1rem' }} />
        <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>Authentic Report</h1>
        <p style={{ opacity: 0.9 }}>Verified by MedVerify System</p>
      </div>

      <div style={{ padding: '2rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: '#f8fafc', borderRadius: '1rem' }}>
            <User style={{ color: 'var(--primary)' }} />
            <div>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>PATIENT NAME</p>
              <p style={{ fontWeight: 700, fontSize: '1.1rem' }}>{data.patientName}</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: '#f8fafc', borderRadius: '1rem' }}>
            <Hash style={{ color: 'var(--primary)' }} />
            <div>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>SYMBOL NUMBER</p>
              <p style={{ fontWeight: 700 }}>{data.symbolNo}</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: '#f8fafc', borderRadius: '1rem' }}>
            <Calendar style={{ color: 'var(--primary)' }} />
            <div>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>MEDICAL INFO</p>
              <p style={{ fontWeight: 700 }}>Date: {data.medicalDate} | Job: {data.job}</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: '#f8fafc', borderRadius: '1rem' }}>
            <ShieldCheck style={{ color: 'var(--primary)' }} />
            <div>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>IDENTITY INFO</p>
              <p style={{ fontWeight: 700 }}>Passport: {data.passportNo} | Nationality: {data.nationality}</p>
            </div>
          </div>

          <div style={{ 
            marginTop: '1rem', 
            padding: '1.5rem', 
            background: data.status === 'FIT' ? '#d1fae5' : '#fee2e2', 
            borderRadius: '1rem',
            textAlign: 'center'
          }}>
            <p style={{ fontSize: '0.8rem', color: data.status === 'FIT' ? '#065f46' : '#991b1b', fontWeight: 600 }}>MEDICAL STATUS</p>
            <p style={{ fontSize: '1.5rem', fontWeight: 800, color: data.status === 'FIT' ? '#065f46' : '#991b1b' }}>{data.status}</p>
          </div>
        </div>

        <div style={{ marginTop: '2rem', textAlign: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', color: 'var(--success)', fontWeight: 600 }}>
            <CheckCircle2 size={20} />
            Digital Record Confirmed
          </div>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>Reference ID: {id}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default VerificationPage;
