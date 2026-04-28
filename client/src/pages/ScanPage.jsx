import React, { useState, useEffect } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { motion, AnimatePresence } from 'framer-motion';
import { QrCode, Link as LinkIcon, ExternalLink, RefreshCw, ChevronLeft } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const ScanPage = () => {
  const [scanResult, setScanResult] = useState(null);
  const [scanner, setScanner] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const qrcodeScanner = new Html5QrcodeScanner(
      "reader",
      { 
        fps: 10, 
        qrbox: { width: 250, height: 250 },
        aspectRatio: 1.0
      },
      /* verbose= */ false
    );

    qrcodeScanner.render(onScanSuccess, onScanFailure);
    setScanner(qrcodeScanner);

    return () => {
      qrcodeScanner.clear().catch(error => {
        console.error("Failed to clear html5QrcodeScanner. ", error);
      });
    };
  }, []);

  function onScanSuccess(decodedText, decodedResult) {
    // Stop scanner after success
    setScanResult(decodedText);
  }

  function onScanFailure(error) {
    // console.warn(`Code scan error = ${error}`);
  }

  const resetScanner = () => {
    setScanResult(null);
  };

  const handleNavigate = () => {
    if (scanResult) {
      // Assuming the URL is something like http://localhost:5173/verify/ID
      // We can extract the path or just window.location.href if it's external
      if (scanResult.includes(window.location.origin)) {
        const path = scanResult.split(window.location.origin)[1];
        navigate(path);
      } else {
        window.location.href = scanResult;
      }
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '2rem auto', padding: '0 1rem' }}>
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', textDecoration: 'none', marginBottom: '1.5rem' }}>
        <ChevronLeft size={20} />
        Back to Dashboard
      </Link>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card" 
        style={{ padding: '2rem', textAlign: 'center' }}
      >
        <div style={{ marginBottom: '2rem' }}>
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
            <QrCode size={32} />
          </div>
          <h1 style={{ fontSize: '1.875rem', fontWeight: 700, marginBottom: '0.5rem' }}>Scan QR Code</h1>
          <p style={{ color: 'var(--text-muted)' }}>Position the medical report QR code within the frame to verify.</p>
        </div>

        <div style={{ position: 'relative', overflow: 'hidden', borderRadius: '1.5rem', background: '#f1f5f9', border: '2px solid var(--border)' }}>
          <div id="reader" style={{ width: '100%' }}></div>
          
          <AnimatePresence>
            {scanResult && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                style={{ 
                  position: 'absolute', 
                  inset: 0, 
                  background: 'rgba(255, 255, 255, 0.95)', 
                  display: 'flex', 
                  flexDirection: 'column', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  padding: '2rem',
                  zIndex: 10
                }}
              >
                <div style={{ 
                  background: 'var(--success)', 
                  color: 'white', 
                  padding: '1rem', 
                  borderRadius: '50%', 
                  marginBottom: '1rem' 
                }}>
                  <LinkIcon size={32} />
                </div>
                <h3 style={{ marginBottom: '0.5rem' }}>QR Code Detected</h3>
                <p style={{ 
                  background: '#f8fafc', 
                  padding: '1rem', 
                  borderRadius: '0.5rem', 
                  fontSize: '0.875rem', 
                  wordBreak: 'break-all',
                  border: '1px solid var(--border)',
                  color: 'var(--primary)',
                  fontWeight: 500,
                  marginBottom: '2rem',
                  width: '100%'
                }}>
                  {scanResult}
                </p>
                
                <div style={{ display: 'flex', gap: '1rem', width: '100%' }}>
                  <button 
                    onClick={resetScanner} 
                    className="btn" 
                    style={{ flex: 1, background: 'white', border: '1px solid var(--border)' }}
                  >
                    <RefreshCw size={18} /> Rescan
                  </button>
                  <button 
                    onClick={handleNavigate} 
                    className="btn btn-primary" 
                    style={{ flex: 1 }}
                  >
                    <ExternalLink size={18} /> Visit URL
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div style={{ marginTop: '2rem', padding: '1rem', background: 'rgba(37, 99, 235, 0.05)', borderRadius: '1rem', textAlign: 'left' }}>
          <h4 style={{ fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--primary)' }}>Instructions:</h4>
          <ul style={{ fontSize: '0.8rem', color: 'var(--text-muted)', paddingLeft: '1.2rem', margin: 0 }}>
            <li>Ensure the QR code is well-lit and clear.</li>
            <li>Hold your device steady while scanning.</li>
            <li>Once scanned, click "Visit URL" to see medical details.</li>
          </ul>
        </div>
      </motion.div>

      <style>
        {`
          #reader {
            border: none !important;
          }
          #reader__dashboard_section_csr button {
            background: var(--primary) !important;
            color: white !important;
            border: none !important;
            padding: 0.5rem 1rem !important;
            border-radius: 0.5rem !important;
            cursor: pointer !important;
            font-weight: 500 !important;
          }
          #reader img {
            display: none !important;
          }
          #reader__scan_region {
            background: #f8fafc !important;
          }
        `}
      </style>
    </div>
  );
};

export default ScanPage;
