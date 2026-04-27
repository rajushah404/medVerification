import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import UploadPage from './pages/UploadPage';
import ResultPage from './pages/ResultPage';
import VerificationPage from './pages/VerificationPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#f8fafc]">
        <Navbar />
        <main className="container">
          <Routes>
            <Route path="/" element={<UploadPage />} />
            <Route path="/result/:symbolNo" element={<ResultPage />} />
            <Route path="/verify/:id" element={<VerificationPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
