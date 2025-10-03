import React from 'react';
import { Users, School, BarChart3, BookOpen } from 'lucide-react';

const TestDashboard: React.FC = () => {
  // Test handlers
  const handleQuickAction = (action: string) => {
    console.log('Action rapide cliquée:', action);
    window.alert(`🎯 Test Action: ${action}`);
  };

  const handleChartClick = (chartType: string) => {
    console.log('Graphique cliqué:', chartType);
    window.alert(`📊 Test Graphique: ${chartType}`);
  };

  return (
    <div className="p-8 space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Test Dashboard - Actions</h1>
      
      {/* Test Actions Rapides */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Test Actions Rapides</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button 
            onClick={() => handleQuickAction('eleves')}
            className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 hover:shadow-md hover:scale-105 transition-all duration-200"
          >
            <div className="flex flex-col items-center space-y-3">
              <div className="p-3 bg-blue-100 dark:bg-blue-900/50 rounded-xl">
                <Users className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              </div>
              <span className="text-base font-medium text-gray-900 dark:text-white">Élèves</span>
            </div>
          </button>
          
          <button 
            onClick={() => handleQuickAction('bulletins')}
            className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 hover:shadow-md hover:scale-105 transition-all duration-200"
          >
            <div className="flex flex-col items-center space-y-3">
              <div className="p-3 bg-green-100 dark:bg-green-900/50 rounded-xl">
                <BookOpen className="h-8 w-8 text-green-600 dark:text-green-400" />
              </div>
              <span className="text-base font-medium text-gray-900 dark:text-white">Bulletins</span>
            </div>
          </button>
          
          <button 
            onClick={() => handleQuickAction('classes')}
            className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 hover:shadow-md hover:scale-105 transition-all duration-200"
          >
            <div className="flex flex-col items-center space-y-3">
              <div className="p-3 bg-purple-100 dark:bg-purple-900/50 rounded-xl">
                <School className="h-8 w-8 text-purple-600 dark:text-purple-400" />
              </div>
              <span className="text-base font-medium text-gray-900 dark:text-white">Classes</span>
            </div>
          </button>
          
          <button 
            onClick={() => handleQuickAction('rapports')}
            className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 hover:shadow-md hover:scale-105 transition-all duration-200"
          >
            <div className="flex flex-col items-center space-y-3">
              <div className="p-3 bg-orange-100 dark:bg-orange-900/50 rounded-xl">
                <BarChart3 className="h-8 w-8 text-orange-600 dark:text-orange-400" />
              </div>
              <span className="text-base font-medium text-gray-900 dark:text-white">Rapports</span>
            </div>
          </button>
        </div>
      </div>

      {/* Test Graphiques */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Test Graphiques</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div 
            onClick={() => handleChartClick('inscriptions')}
            className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 p-8 cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-105"
          >
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Test Inscriptions</h3>
            <div className="h-32 flex items-center justify-center text-gray-500">
              <p>Cliquez pour tester</p>
            </div>
          </div>

          <div 
            onClick={() => handleChartClick('financiere')}
            className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 p-8 cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-105"
          >
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Test Performance</h3>
            <div className="h-32 flex items-center justify-center text-gray-500">
              <p>Cliquez pour tester</p>
            </div>
          </div>
        </div>
      </div>

      {/* Test Boutons Simples */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Test Boutons Simples</h2>
        <div className="flex space-x-4">
          <button 
            onClick={() => window.alert('✅ Test bouton 1 fonctionne!')}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            Test Bouton 1
          </button>
          <button 
            onClick={() => window.alert('✅ Test bouton 2 fonctionne!')}
            className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
          >
            Test Bouton 2
          </button>
          <button 
            onClick={() => console.log('✅ Test console log fonctionne!')}
            className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
          >
            Test Console
          </button>
        </div>
      </div>
    </div>
  );
};

export default TestDashboard;
