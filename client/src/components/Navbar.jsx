import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, FileText } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="navbar">
      <Link to="/" className="logo" style={{ textDecoration: 'none' }}>
        <ShieldCheck size={32} />
        <span>MedVerify <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>Portal</span></span>
      </Link>
      <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
        <Link to="/" style={{ color: 'var(--text)', textDecoration: 'none', fontWeight: 500 }}>Upload</Link>
        <Link to="/scan" style={{ color: 'var(--text)', textDecoration: 'none', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          Scan QR
        </Link>
        <span style={{ color: 'var(--border)' }}>|</span>
        <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Nippon Medical Centre</span>
      </div>
    </nav>
  );
};

export default Navbar;
