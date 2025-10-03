import React from 'react';

const SimpleTest: React.FC = () => {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{
        background: 'rgba(255,255,255,0.95)',
        padding: '40px',
        borderRadius: '20px',
        boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
        textAlign: 'center',
        maxWidth: '500px',
        width: '90%'
      }}>
        <div style={{
          width: '80px',
          height: '80px',
          background: '#4CAF50',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 20px',
          fontSize: '40px'
        }}>
          ✅
        </div>
        
        <h1 style={{
          color: '#333',
          marginBottom: '10px',
          fontSize: '28px',
          fontWeight: 'bold'
        }}>
          EduEmpower Fonctionne!
        </h1>
        
        <p style={{
          color: '#666',
          marginBottom: '30px',
          fontSize: '16px',
          lineHeight: '1.5'
        }}>
          React est correctement chargé et l'application fonctionne.
        </p>
        
        <div style={{
          background: '#f5f5f5',
          padding: '20px',
          borderRadius: '10px',
          marginBottom: '30px',
          textAlign: 'left'
        }}>
          <div style={{ marginBottom: '10px' }}>
            <strong>Timestamp:</strong> {new Date().toLocaleString()}
          </div>
          <div style={{ marginBottom: '10px' }}>
            <strong>URL:</strong> {window.location.href}
          </div>
          <div>
            <strong>Status:</strong> <span style={{ color: '#4CAF50' }}>✅ Opérationnel</span>
          </div>
        </div>
        
        <button 
          onClick={() => {
            console.log('Navigation vers dashboard...');
            window.location.href = '/dashboard';
          }}
          style={{
            background: '#667eea',
            color: 'white',
            border: 'none',
            padding: '15px 30px',
            borderRadius: '10px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: 'pointer',
            width: '100%',
            transition: 'all 0.3s ease'
          }}
          onMouseOver={(e) => e.currentTarget.style.background = '#5a67d8'}
          onMouseOut={(e) => e.currentTarget.style.background = '#667eea'}
        >
          Aller au Dashboard
        </button>
      </div>
    </div>
  );
};

export default SimpleTest;
