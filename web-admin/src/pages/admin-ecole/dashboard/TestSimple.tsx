import React from 'react';

const TestSimple: React.FC = () => {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Test Simple</h1>
      
      <div className="space-y-4">
        <button 
          onClick={() => {
            console.log('Test console log');
            alert('Test alert fonctionne!');
          }}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Test Alert
        </button>
        
        <button 
          onClick={() => {
            console.log('Test console 2');
            window.alert('Test window.alert fonctionne!');
          }}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
        >
          Test Window Alert
        </button>
        
        <div className="mt-4">
          <p>Si vous voyez ce texte, React fonctionne.</p>
          <p>Cliquez sur les boutons ci-dessus pour tester JavaScript.</p>
        </div>
      </div>
    </div>
  );
};

export default TestSimple;
