import React from 'react';

// Test simple sans dépendances
const AppDebug: React.FC = () => {
  console.log('App-debug rendering...');
  
  try {
    return (
      <div style={{
        minHeight: '100vh',
        backgroundColor: '#f3f4f6',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'system-ui, sans-serif'
      }}>
        <div style={{
          backgroundColor: 'white',
          padding: '2rem',
          borderRadius: '0.5rem',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
          maxWidth: '500px',
          width: '100%'
        }}>
          <h1 style={{
            fontSize: '1.5rem',
            fontWeight: 'bold',
            color: '#111827',
            marginBottom: '1rem'
          }}>
            🔧 EduEmpower - Mode Debug
          </h1>
          
          <div style={{
            backgroundColor: '#10b981',
            color: 'white',
            padding: '1rem',
            borderRadius: '0.25rem',
            marginBottom: '1rem'
          }}>
            ✅ React fonctionne correctement
          </div>
          
          <div style={{
            backgroundColor: '#3b82f6',
            color: 'white',
            padding: '1rem',
            borderRadius: '0.25rem',
            marginBottom: '1rem'
          }}>
            📊 Diagnostic en cours...
          </div>
          
          <p style={{ color: '#6b7280', marginBottom: '1rem' }}>
            Cette page s'affiche correctement, ce qui signifie que React fonctionne.
            Le problème vient probablement des contextes ou des dépendances.
          </p>
          
          <div style={{
            backgroundColor: '#fef3c7',
            color: '#92400e',
            padding: '1rem',
            borderRadius: '0.25rem'
          }}>
            🚧 Prochaine étape: Tester les contextes un par un
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('Erreur dans App-debug:', error);
    return (
      <div style={{
        minHeight: '100vh',
        backgroundColor: '#fee2e2',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{ color: '#dc2626', padding: '2rem' }}>
          ❌ Erreur: {String(error)}
        </div>
      </div>
    );
  }
};

export default AppDebug;
