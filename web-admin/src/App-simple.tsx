import React from 'react';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          EduEmpower - Test Simple
        </h1>
        <p className="text-gray-600">
          Application de test pour diagnostiquer le problème de page blanche.
        </p>
        <div className="mt-4 p-4 bg-green-100 rounded">
          <p className="text-green-800">✅ React fonctionne correctement</p>
        </div>
      </div>
    </div>
  );
};

export default App;
