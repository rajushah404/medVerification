import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { Printer, Download, CheckCircle2, ChevronLeft, QrCode } from 'lucide-react';
import { motion } from 'framer-motion';

const ResultPage = () => {
  const { symbolNo } = useParams();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/reports/${symbolNo}`);
        setReport(response.data);
      } catch (err) {
        console.error('Failed to fetch report');
      } finally {
        setLoading(false);
      }
    };
    fetchReport();
  }, [symbolNo]);

  if (loading) return <div style={{ textAlign: 'center', padding: '5rem' }}>Loading Report...</div>;
  if (!report) return <div style={{ textAlign: 'center', padding: '5rem' }}>Report not found.</div>;

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', textDecoration: 'none' }}>
          <ChevronLeft size={20} />
          Back to Upload
        </Link>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn" style={{ background: 'white', border: '1px solid var(--border)' }} onClick={() => window.print()}>
            <Printer size={20} /> Print Report
          </button>
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card" 
        style={{ padding: '3rem', backgroundColor: 'white' }}
        id="printable-report"
      >
        <div style={{ textAlign: 'center', borderBottom: '2px solid var(--border)', paddingBottom: '2rem', marginBottom: '2rem' }}>
          <h2 style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>NIPPON MEDICAL CENTRE PVT. LTD.</h2>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Balaju-16, Kathmandu, Nepal | info@nipponmedical.com</p>
          <div style={{ marginTop: '1.5rem', display: 'inline-block', padding: '0.5rem 2rem', background: report.status === 'FIT' ? '#d1fae5' : '#fee2e2', borderRadius: '0.5rem' }}>
            <h1 style={{ margin: 0, color: report.status === 'FIT' ? '#065f46' : '#991b1b', letterSpacing: '2px' }}>{report.status}</h1>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '3rem' }}>
          <div>
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>PATIENT NAME</label>
              <div style={{ fontSize: '1.1rem', fontWeight: 700 }}>{report.patientName}</div>
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>PASSPORT NO</label>
              <div style={{ fontSize: '1.1rem', fontWeight: 700 }}>{report.passportNo}</div>
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>SYMBOL NUMBER</label>
              <div style={{ fontSize: '1.1rem', fontWeight: 700 }}>{report.symbolNo}</div>
            </div>
          </div>

          <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>VERIFICATION QR</label>
              <div style={{ padding: '1rem', border: '1px solid var(--border)', borderRadius: '1rem', marginTop: '0.5rem', background: 'white' }}>
                <img src={report.qrCodeData} alt="Verification QR" style={{ width: '120px', height: '120px' }} />
              </div>
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', maxWidth: '180px' }}>Scan this QR code to verify the authenticity of this report.</p>
          </div>
        </div>

        <div style={{ border: '1px solid var(--border)', borderRadius: '1rem', padding: '1.5rem', background: '#f8fafc' }}>
          <h3 style={{ marginBottom: '1rem', fontSize: '1rem' }}>Report Summary</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Age / Sex / Marital:</span>
              <div style={{ fontWeight: 600 }}>{report.age} / {report.sex} / {report.maritalStatus}</div>
            </div>
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Nationality:</span>
              <div style={{ fontWeight: 600 }}>{report.nationality}</div>
            </div>
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Job Applied:</span>
              <div style={{ fontWeight: 600 }}>{report.jobAppliedFor}</div>
            </div>
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Passport Expiry:</span>
              <div style={{ fontWeight: 600 }}>{report.passportExpiry}</div>
            </div>
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Exam Date:</span>
              <div style={{ fontWeight: 600 }}>{report.medicalExaminationDate || new Date(report.createdAt).toLocaleDateString()}</div>
            </div>
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Verification Status:</span>
              <div style={{ fontWeight: 600, color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <CheckCircle2 size={16} /> Verified
              </div>
            </div>
          </div>
        </div>

        <div style={{ marginTop: '4rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ borderBottom: '1px solid black', width: '200px', marginBottom: '0.5rem' }}></div>
            <p style={{ fontSize: '0.8rem', fontWeight: 600 }}>Medical Director</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ borderBottom: '1px solid black', width: '200px', marginBottom: '0.5rem' }}></div>
            <p style={{ fontSize: '0.8rem', fontWeight: 600 }}>Authorized Signatory</p>
          </div>
        </div>
      </motion.div>

      <style>
        {`
          @media print {
            body { background: white; }
            .navbar, .btn, a { display: none !important; }
            .container { padding: 0; margin: 0; max-width: 100%; }
            .glass-card { box-shadow: none; border: none; padding: 0; }
            #printable-report { transform: none !important; opacity: 1 !important; }
          }
        `}
      </style>
    </div>
  );
};

export default ResultPage;
