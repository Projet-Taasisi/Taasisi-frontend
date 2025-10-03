import React, { useState, useMemo } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  School, 
  GraduationCap,
  BookOpen,
  MapPin,
  Download,
  RefreshCw
} from 'lucide-react';
import {
  SuperAdminCard,
  SuperAdminButton,
  SuperAdminStats,
  SuperAdminBadge
} from '../../components/ui/superadmin';

interface SchoolStatistic {
  id: number;
  name: string;
  code: string;
  type: 'primaire' | 'secondaire' | 'technique' | 'universitaire';
  city: string;
  province: string;
  students: {
    total: number;
    trend: number;
    byGrade: { grade: string; count: number }[];
  };
  teachers: {
    total: number;
    trend: number;
    qualified: number;
  };
  performance: {
    successRate: number;
    averageGrade: number;
    trend: number;
  };
  financial: {
    revenue: number;
    expenses: number;
    profit: number;
    trend: number;
  };
}

const SchoolStats: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('2024');
  const [selectedProvince, setSelectedProvince] = useState('all');
  const [selectedType, setSelectedType] = useState('all');

  // Mock data pour les statistiques des écoles
  const [schoolStats] = useState<SchoolStatistic[]>([
    {
      id: 1,
      name: 'École Primaire Saint-Joseph',
      code: 'EPSJ001',
      type: 'primaire',
      city: 'Kinshasa',
      province: 'Kinshasa',
      students: {
        total: 450,
        trend: 12.5,
        byGrade: [
          { grade: '1ère', count: 75 },
          { grade: '2ème', count: 80 },
          { grade: '3ème', count: 85 },
          { grade: '4ème', count: 90 },
          { grade: '5ème', count: 70 },
          { grade: '6ème', count: 50 }
        ]
      },
      teachers: {
        total: 25,
        trend: 8.7,
        qualified: 22
      },
      performance: {
        successRate: 87.5,
        averageGrade: 14.2,
        trend: 5.3
      },
      financial: {
        revenue: 125000,
        expenses: 98000,
        profit: 27000,
        trend: 15.2
      }
    },
    {
      id: 2,
      name: 'Lycée Technique de Gombe',
      code: 'LTG002',
      type: 'technique',
      city: 'Kinshasa',
      province: 'Kinshasa',
      students: {
        total: 680,
        trend: 18.3,
        byGrade: [
          { grade: '7ème', count: 120 },
          { grade: '8ème', count: 115 },
          { grade: '9ème', count: 110 },
          { grade: '10ème', count: 105 },
          { grade: '11ème', count: 100 },
          { grade: '12ème', count: 130 }
        ]
      },
      teachers: {
        total: 42,
        trend: 16.7,
        qualified: 38
      },
      performance: {
        successRate: 92.1,
        averageGrade: 15.8,
        trend: 8.9
      },
      financial: {
        revenue: 285000,
        expenses: 220000,
        profit: 65000,
        trend: 22.4
      }
    },
    {
      id: 3,
      name: 'Institut Supérieur de Commerce',
      code: 'ISC003',
      type: 'universitaire',
      city: 'Lubumbashi',
      province: 'Haut-Katanga',
      students: {
        total: 320,
        trend: -5.2,
        byGrade: [
          { grade: 'L1', count: 95 },
          { grade: 'L2', count: 85 },
          { grade: 'L3', count: 75 },
          { grade: 'M1', count: 35 },
          { grade: 'M2', count: 30 }
        ]
      },
      teachers: {
        total: 18,
        trend: 0,
        qualified: 16
      },
      performance: {
        successRate: 78.3,
        averageGrade: 13.1,
        trend: -2.1
      },
      financial: {
        revenue: 180000,
        expenses: 165000,
        profit: 15000,
        trend: -8.5
      }
    }
  ]);

  // Statistiques globales calculées
  const globalStats = useMemo(() => {
    const filteredStats = schoolStats.filter(school => {
      const matchesProvince = selectedProvince === 'all' || school.province === selectedProvince;
      const matchesType = selectedType === 'all' || school.type === selectedType;
      return matchesProvince && matchesType;
    });

    const totalStudents = filteredStats.reduce((sum, school) => sum + school.students.total, 0);
    const totalTeachers = filteredStats.reduce((sum, school) => sum + school.teachers.total, 0);
    const avgSuccessRate = filteredStats.reduce((sum, school) => sum + school.performance.successRate, 0) / filteredStats.length;
    const totalRevenue = filteredStats.reduce((sum, school) => sum + school.financial.revenue, 0);

    return {
      totalSchools: filteredStats.length,
      totalStudents,
      totalTeachers,
      avgSuccessRate: avgSuccessRate || 0,
      totalRevenue
    };
  }, [schoolStats, selectedProvince, selectedType]);

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'primaire': return 'Primaire';
      case 'secondaire': return 'Secondaire';
      case 'technique': return 'Technique';
      case 'universitaire': return 'Universitaire';
      default: return type;
    }
  };

  const getTrendIcon = (trend: number) => {
    return trend > 0 ? (
      <TrendingUp className="w-6 h-6 text-green-500" />
    ) : (
      <TrendingUp className="w-6 h-6 text-red-500 rotate-180" />
    );
  };

  const filteredSchools = schoolStats.filter(school => {
    const matchesProvince = selectedProvince === 'all' || school.province === selectedProvince;
    const matchesType = selectedType === 'all' || school.type === selectedType;
    return matchesProvince && matchesType;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center">
            <BarChart3 className="w-8 h-8 mr-3 text-blue-600" />
            Statistiques des Écoles
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Analyse des performances et indicateurs clés par école
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <SuperAdminButton variant="outline" icon={RefreshCw} size="sm">
            Actualiser
          </SuperAdminButton>
          <SuperAdminButton variant="outline" icon={Download} size="sm">
            Exporter
          </SuperAdminButton>
        </div>
      </div>

      {/* Filtres */}
      <SuperAdminCard>
        <div className="p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-4">
            <div className="flex items-center space-x-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Période
                </label>
                <select
                  value={selectedPeriod}
                  onChange={(e) => setSelectedPeriod(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="2024">2024</option>
                  <option value="2023">2023</option>
                  <option value="2022">2022</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Province
                </label>
                <select
                  value={selectedProvince}
                  onChange={(e) => setSelectedProvince(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">Toutes les provinces</option>
                  <option value="Kinshasa">Kinshasa</option>
                  <option value="Haut-Katanga">Haut-Katanga</option>
                  <option value="Sud-Kivu">Sud-Kivu</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Type d'école
                </label>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">Tous les types</option>
                  <option value="primaire">Primaire</option>
                  <option value="secondaire">Secondaire</option>
                  <option value="technique">Technique</option>
                  <option value="universitaire">Universitaire</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </SuperAdminCard>

      {/* Statistiques globales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <SuperAdminStats
          title="Écoles"
          value={globalStats.totalSchools}
          icon={<School className="w-6 h-6" />}
          variant="default"
        />
        <SuperAdminStats
          title="Élèves"
          value={globalStats.totalStudents.toLocaleString()}
          icon={<GraduationCap className="w-6 h-6" />}
          variant="success"
        />
        <SuperAdminStats
          title="Enseignants"
          value={globalStats.totalTeachers}
          icon={<Users className="w-6 h-6" />}
          variant="warning"
        />
        <SuperAdminStats
          title="Taux de Réussite"
          value={`${globalStats.avgSuccessRate.toFixed(1)}%`}
          icon={<BookOpen className="w-6 h-6" />}
          variant="success"
        />
        <SuperAdminStats
          title="Revenus Totaux"
          value={`${(globalStats.totalRevenue / 1000).toFixed(0)}K $`}
          icon={<TrendingUp className="w-6 h-6" />}
          variant="crown"
        />
      </div>

      {/* Tableau détaillé des écoles */}
      <SuperAdminCard>
        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Détails par École
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-800">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    École
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Élèves
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Enseignants
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Performance
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Finances
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
                {filteredSchools.map((school) => (
                  <tr key={school.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                            <School className="h-5 w-5 text-white" />
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900 dark:text-white">
                            {school.name}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400 flex items-center">
                            <SuperAdminBadge variant="primary" size="sm">
                              {getTypeLabel(school.type)}
                            </SuperAdminBadge>
                            <span className="ml-2 flex items-center">
                              <MapPin className="w-5 h-5 mr-1" />
                              {school.city}
                            </span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900 dark:text-white">
                        <div className="flex items-center">
                          <span className="font-medium">{school.students.total}</span>
                          <div className="ml-2 flex items-center">
                            {getTrendIcon(school.students.trend)}
                            <span className={`text-xs ml-1 ${
                              school.students.trend > 0 ? 'text-green-600' : 'text-red-600'
                            }`}>
                              {Math.abs(school.students.trend)}%
                            </span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900 dark:text-white">
                        <div className="flex items-center">
                          <span className="font-medium">{school.teachers.total}</span>
                          <div className="ml-2 flex items-center">
                            {getTrendIcon(school.teachers.trend)}
                            <span className={`text-xs ml-1 ${
                              school.teachers.trend > 0 ? 'text-green-600' : 'text-red-600'
                            }`}>
                              {Math.abs(school.teachers.trend)}%
                            </span>
                          </div>
                        </div>
                        <div className="text-xs text-gray-500">
                          {school.teachers.qualified} qualifiés
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900 dark:text-white">
                        <div className="flex items-center">
                          <span className="font-medium">{school.performance.successRate}%</span>
                          <div className="ml-2 flex items-center">
                            {getTrendIcon(school.performance.trend)}
                            <span className={`text-xs ml-1 ${
                              school.performance.trend > 0 ? 'text-green-600' : 'text-red-600'
                            }`}>
                              {Math.abs(school.performance.trend)}%
                            </span>
                          </div>
                        </div>
                        <div className="text-xs text-gray-500">
                          Moyenne: {school.performance.averageGrade}/20
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900 dark:text-white">
                        <div className="flex items-center">
                          <span className="font-medium">{(school.financial.profit / 1000).toFixed(0)}K $</span>
                          <div className="ml-2 flex items-center">
                            {getTrendIcon(school.financial.trend)}
                            <span className={`text-xs ml-1 ${
                              school.financial.trend > 0 ? 'text-green-600' : 'text-red-600'
                            }`}>
                              {Math.abs(school.financial.trend)}%
                            </span>
                          </div>
                        </div>
                        <div className="text-xs text-gray-500">
                          Revenus: {(school.financial.revenue / 1000).toFixed(0)}K $
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </SuperAdminCard>
    </div>
  );
};

export default SchoolStats;
