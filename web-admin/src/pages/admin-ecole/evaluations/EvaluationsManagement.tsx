import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Award, Calendar, BarChart3 } from 'lucide-react';

const EvaluationsManagement: React.FC = () => {
  const navigate = useNavigate();

  const evaluationModules = [
    {
      id: 'notes',
      title: 'Gestion des Notes',
      description: 'Saisir et gérer les notes des élèves',
      icon: FileText,
      path: '/admin-ecole/evaluations/notes',
      color: 'bg-blue-500 hover:bg-blue-600',
      stats: '245 notes'
    },
    {
      id: 'bulletins',
      title: 'Bulletins Scolaires',
      description: 'Générer et gérer les bulletins',
      icon: Award,
      path: '/admin-ecole/evaluations/bulletins',
      color: 'bg-green-500 hover:bg-green-600',
      stats: '32 bulletins'
    },
    {
      id: 'periodes',
      title: 'Périodes Académiques',
      description: 'Gérer le calendrier scolaire',
      icon: Calendar,
      path: '/admin-ecole/evaluations/periodes',
      color: 'bg-purple-500 hover:bg-purple-600',
      stats: '3 périodes'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-emerald-600 to-emerald-800 rounded-lg p-6 text-white">
        <div className="flex items-center">
          <BarChart3 className="h-8 w-8 mr-3" />
          <div>
            <h1 className="text-3xl font-bold">Évaluations</h1>
            <p className="text-emerald-100 mt-2">
              Gérer les évaluations, notes et bulletins scolaires
            </p>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {evaluationModules.map((module) => {
          const Icon = module.icon;
          return (
            <div
              key={module.id}
              onClick={() => navigate(module.path)}
              className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700 hover:shadow-md transition-all duration-200 cursor-pointer group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl ${module.color} text-white group-hover:scale-110 transition-transform duration-200`}>
                  <Icon className="h-6 w-6" />
                </div>
                <span className="text-sm text-gray-500 dark:text-gray-400 font-medium">
                  {module.stats}
                </span>
              </div>
              
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-emerald-600 transition-colors">
                {module.title}
              </h3>
              
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                {module.description}
              </p>
              
              <div className="mt-4 pt-4 border-t border-gray-100 dark:border-slate-700">
                <span className="text-emerald-600 dark:text-emerald-400 text-sm font-medium group-hover:underline">
                  Accéder au module →
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Aperçu des Évaluations
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">15.2</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Moyenne Générale</div>
          </div>
          
          <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">89%</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Taux de Réussite</div>
          </div>
          
          <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
            <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">245</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Notes Saisies</div>
          </div>
          
          <div className="text-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
            <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">32</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Bulletins Générés</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EvaluationsManagement;
