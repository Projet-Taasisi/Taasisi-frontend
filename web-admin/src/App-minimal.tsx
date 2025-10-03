import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Page de test simple
const TestPage: React.FC = () => {
  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#f8fafc',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'system-ui, sans-serif'
    }}>
      <div style={{
        backgroundColor: 'white',
        padding: '2rem',
        borderRadius: '8px',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        maxWidth: '600px',
        width: '100%'
      }}>
        <h1 style={{
          fontSize: '2rem',
          fontWeight: 'bold',
          color: '#1f2937',
          marginBottom: '1rem',
          textAlign: 'center'
        }}>
          🎓 EduEmpower
        </h1>
        
        <div style={{
          backgroundColor: '#10b981',
          color: 'white',
          padding: '1rem',
          borderRadius: '6px',
          marginBottom: '1rem',
          textAlign: 'center'
        }}>
          ✅ Application fonctionnelle !
        </div>
        
        <div style={{
          backgroundColor: '#3b82f6',
          color: 'white',
          padding: '1rem',
          borderRadius: '6px',
          marginBottom: '1rem',
          textAlign: 'center'
        }}>
          🚀 React Router fonctionne
        </div>
        
        <p style={{ 
          color: '#6b7280', 
          textAlign: 'center',
          marginBottom: '1rem' 
        }}>
          Système de Gestion Scolaire Intégré
        </p>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '1rem',
          marginTop: '2rem'
        }}>
          <div style={{
            backgroundColor: '#f3f4f6',
            padding: '1rem',
            borderRadius: '6px',
            textAlign: 'center'
          }}>
            <strong>Backend</strong><br/>
            <span style={{ color: '#10b981' }}>✅ Validé</span>
          </div>
          <div style={{
            backgroundColor: '#f3f4f6',
            padding: '1rem',
            borderRadius: '6px',
            textAlign: 'center'
          }}>
            <strong>Frontend</strong><br/>
            <span style={{ color: '#10b981' }}>✅ Opérationnel</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<TestPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default App;
