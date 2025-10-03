import React from 'react';
import { 
  Users, 
  TrendingUp, 
  TrendingDown, 
  UserCheck, 
  UserX,
  GraduationCap,
  Calendar,
  Award,
  AlertTriangle
} from 'lucide-react';

interface EleveStatsProps {
  schoolId?: string;
}

interface StatsData {
  totalStudents: number;
  activeStudents: number;
  newStudents: number;
  graduatedStudents: number;
  averageAge: number;
  genderDistribution: {
    male: number;
    female: number;
  };
  classDistribution: {
    className: string;
    count: number;
  }[];
  monthlyTrend: {
    month: string;
    enrolled: number;
    graduated: number;
  }[];
}

const EleveStats: React.FC<EleveStatsProps> = ({ schoolId }) => {
  // Données fictives pour la démonstration
  const statsData: StatsData = {
    totalStudents: 847,
    activeStudents: 823,
    newStudents: 45,
    graduatedStudents: 156,
    averageAge: 14.2,
    genderDistribution: {
      male: 425,
      female: 422
    },
    classDistribution: [
      { className: '1ère Primaire', count: 85 },
      { className: '2ème Primaire', count: 78 },
      { className: '3ème Primaire', count: 82 },
      { className: '4ème Primaire', count: 79 },
      { className: '5ème Primaire', count: 88 },
      { className: '6ème Primaire', count: 91 },
      { className: '1ère Secondaire', count: 76 },
      { className: '2ème Secondaire', count: 73 },
      { className: '3ème Secondaire', count: 69 },
      { className: '4ème Secondaire', count: 65 },
      { className: '5ème Secondaire', count: 61 }
    ],
    monthlyTrend: [
      { month: 'Jan', enrolled: 12, graduated: 0 },
      { month: 'Fév', enrolled: 8, graduated: 0 },
      { month: 'Mar', enrolled: 15, graduated: 0 },
      { month: 'Avr', enrolled: 10, graduated: 0 },
      { month: 'Mai', enrolled: 7, graduated: 0 },
      { month: 'Juin', enrolled: 3, graduated: 156 },
      { month: 'Jul', enrolled: 0, graduated: 0 },
      { month: 'Aoû', enrolled: 0, graduated: 0 },
      { month: 'Sep', enrolled: 45, graduated: 0 }
    ]
  };

  const StatCard = ({ 
    title, 
    value, 
    icon: Icon, 
    trend, 
    color = 'blue' 
  }: {
    title: string;
    value: string | number;
    icon: React.ComponentType<{ className?: string }>;
    trend?: { value: number; type: 'increase' | 'decrease' };
    color?: 'blue' | 'green' | 'orange' | 'red' | 'purple';
  }) => {
    const colorClasses = {
      blue: 'bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400',
      green: 'bg-green-100 dark:bg-green-900/50 text-green-600 dark:text-green-400',
      orange: 'bg-orange-100 dark:bg-orange-900/50 text-orange-600 dark:text-orange-400',
      red: 'bg-red-100 dark:bg-red-900/50 text-red-600 dark:text-red-400',
      purple: 'bg-purple-100 dark:bg-purple-900/50 text-purple-600 dark:text-purple-400'
    };

    return (
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{title}</p>
            <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{value}</p>
            {trend && (
              <div className="flex items-center mt-2">
                {trend.type === 'increase' ? (
                  <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                )}
                <span className={`text-sm ${
                  trend.type === 'increase' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                }`}>
                  {trend.value > 0 ? '+' : ''}{trend.value}%
                </span>
              </div>
            )}
          </div>
          <div className={`p-3 rounded-xl ${colorClasses[color]}`}>
            <Icon className="h-7 w-7" />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Statistiques des Élèves</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Vue d'ensemble des données étudiantes de l'école
          </p>
        </div>
      </div>

      {/* Statistiques principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Élèves"
          value={statsData.totalStudents}
          icon={Users}
          trend={{ value: 5.2, type: 'increase' }}
          color="blue"
        />
        <StatCard
          title="Élèves Actifs"
          value={statsData.activeStudents}
          icon={UserCheck}
          trend={{ value: 2.1, type: 'increase' }}
          color="green"
        />
        <StatCard
          title="Nouveaux Élèves"
          value={statsData.newStudents}
          icon={Calendar}
          color="orange"
        />
        <StatCard
          title="Diplômés (Année)"
          value={statsData.graduatedStudents}
          icon={GraduationCap}
          trend={{ value: 8.3, type: 'increase' }}
          color="purple"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Répartition par genre */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Répartition par Genre
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                <span className="text-gray-700 dark:text-gray-300">Garçons</span>
              </div>
              <div className="text-right">
                <span className="text-lg font-semibold text-gray-900 dark:text-white">
                  {statsData.genderDistribution.male}
                </span>
                <span className="text-sm text-gray-500 dark:text-gray-400 ml-2">
                  ({((statsData.genderDistribution.male / statsData.totalStudents) * 100).toFixed(1)}%)
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 bg-pink-500 rounded-full"></div>
                <span className="text-gray-700 dark:text-gray-300">Filles</span>
              </div>
              <div className="text-right">
                <span className="text-lg font-semibold text-gray-900 dark:text-white">
                  {statsData.genderDistribution.female}
                </span>
                <span className="text-sm text-gray-500 dark:text-gray-400 ml-2">
                  ({((statsData.genderDistribution.female / statsData.totalStudents) * 100).toFixed(1)}%)
                </span>
              </div>
            </div>
          </div>
          
          {/* Barre de progression visuelle */}
          <div className="mt-4">
            <div className="flex h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <div 
                className="bg-blue-500 transition-all duration-300"
                style={{ 
                  width: `${(statsData.genderDistribution.male / statsData.totalStudents) * 100}%` 
                }}
              ></div>
              <div 
                className="bg-pink-500 transition-all duration-300"
                style={{ 
                  width: `${(statsData.genderDistribution.female / statsData.totalStudents) * 100}%` 
                }}
              ></div>
            </div>
          </div>
        </div>

        {/* Informations supplémentaires */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Informations Générales
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-600 dark:text-gray-400">Âge Moyen</span>
              <span className="text-lg font-semibold text-gray-900 dark:text-white">
                {statsData.averageAge} ans
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600 dark:text-gray-400">Taux de Présence</span>
              <span className="text-lg font-semibold text-green-600 dark:text-green-400">
                97.2%
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600 dark:text-gray-400">Élèves Inactifs</span>
              <span className="text-lg font-semibold text-red-600 dark:text-red-400">
                {statsData.totalStudents - statsData.activeStudents}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600 dark:text-gray-400">Taux de Réussite</span>
              <span className="text-lg font-semibold text-green-600 dark:text-green-400">
                89.5%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Répartition par classe */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
          Répartition par Classe
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {statsData.classDistribution.map((classe, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {classe.className}
                </span>
              </div>
              <span className="text-sm font-semibold text-gray-900 dark:text-white">
                {classe.count}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Tendances mensuelles */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
          Évolution Mensuelle
        </h3>
        <div className="space-y-4">
          {statsData.monthlyTrend.map((month, index) => (
            <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-slate-700 rounded-lg transition-colors">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300 w-16">
                {month.month}
              </span>
              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-2">
                  <TrendingUp className="h-4 w-4 text-green-500" />
                  <span className="text-sm text-green-600 dark:text-green-400">
                    +{month.enrolled} inscrits
                  </span>
                </div>
                {month.graduated > 0 && (
                  <div className="flex items-center space-x-2">
                    <Award className="h-4 w-4 text-purple-500" />
                    <span className="text-sm text-purple-600 dark:text-purple-400">
                      {month.graduated} diplômés
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EleveStats;
