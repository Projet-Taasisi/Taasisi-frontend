import React from 'react';

const DebugComponent: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 max-w-md w-full text-white shadow-2xl">
        <div className="text-center">
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">✅</span>
          </div>
          <h1 className="text-2xl font-bold mb-2">React Fonctionne!</h1>
          <p className="text-white/80 mb-6">
            Si vous voyez ce message, React est correctement chargé.
          </p>
          
          <div className="space-y-3 text-left bg-white/5 rounded-lg p-4 mb-6">
            <div className="flex justify-between">
              <span>Timestamp:</span>
              <span className="font-mono">{new Date().toLocaleTimeString()}</span>
            </div>
            <div className="flex justify-between">
              <span>URL:</span>
              <span className="font-mono text-xs">{window.location.pathname}</span>
            </div>
          </div>
          
          <button 
            onClick={() => window.location.href = '/dashboard'}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
          >
            Aller au Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default DebugComponent;
