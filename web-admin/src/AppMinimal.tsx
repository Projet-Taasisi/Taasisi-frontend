import React from 'react';

const AppMinimal = () => {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'Arial, sans-serif',
      color: 'white'
    }}>
      <div style={{
        background: 'rgba(255,255,255,0.1)',
        padding: '40px',
        borderRadius: '20px',
        backdropFilter: 'blur(10px)',
        textAlign: 'center',
        maxWidth: '600px',
        width: '90%'
      }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '20px' }}>
          🎉 EduEmpower Fonctionne!
        </h1>
        <p style={{ fontSize: '1.2rem', marginBottom: '30px' }}>
          Application de gestion scolaire opérationnelle
        </p>
        
        <div style={{
          background: 'rgba(255,255,255,0.1)',
          padding: '20px',
          borderRadius: '15px',
          marginBottom: '30px',
          textAlign: 'left'
        }}>
          <h3 style={{ marginBottom: '15px' }}>✅ Tests réussis:</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li>✅ React chargé et fonctionnel</li>
            <li>✅ CSS et styles appliqués</li>
            <li>✅ JavaScript opérationnel</li>
            <li>✅ Serveur Vite connecté</li>
          </ul>
        </div>

        <div style={{
          background: 'rgba(255,255,255,0.1)',
          padding: '15px',
          borderRadius: '10px',
          marginBottom: '30px',
          fontSize: '0.9rem'
        }}>
          <div><strong>URL:</strong> {window.location.href}</div>
          <div><strong>Timestamp:</strong> {new Date().toLocaleString()}</div>
          <div><strong>Status:</strong> <span style={{color: '#4CAF50'}}>🟢 En ligne</span></div>
        </div>

        <button
          onClick={() => {
            console.log('Test button clicked');
            alert('EduEmpower fonctionne parfaitement!');
          }}
          style={{
            background: '#4CAF50',
            color: 'white',
            border: 'none',
            padding: '15px 30px',
            borderRadius: '10px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: 'pointer',
            marginRight: '10px'
          }}
        >
          Test Interaction
        </button>

        <button
          onClick={() => window.location.reload()}
          style={{
            background: '#2196F3',
            color: 'white',
            border: 'none',
            padding: '15px 30px',
            borderRadius: '10px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}
        >
          Recharger
        </button>
      </div>
    </div>
  );
};

export default AppMinimal;
