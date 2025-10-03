import React, { useState, useEffect } from 'react';
import { 
  School, 
  Users, 
  TrendingUp, 
  TrendingDown, 
  BarChart3, 
  PieChart, 
  Calendar,
  MapPin,
  Award,
  AlertTriangle,
  CheckCircle,
  Filter,
  Download,
  RefreshCw
} from 'lucide-react';
import {
  SuperAdminCard,
  SuperAdminButton,
  SuperAdminBadge,
  SuperAdminStats,
  SuperAdminRefreshButton
} from '../../components/ui/superadmin';

interface SchoolStatistics {
  totalSchools: number;
  activeSchools: number;
  inactiveSchools: number;
  pendingSchools: number;
  totalStudents: number;
  totalTeachers: number;
  averageOccupancy: number;
  monthlyGrowth: number;
  topPerformingSchools: Array<{
    id: number;
    name: string;
    city: string;
    students: number;
    occupancyRate: number;
    performanceScore: number;
  }>;
  schoolsByProvince: Array<{
    province: string;
    count: number;
    students: number;
    percentage: number;
  }>;
  enrollmentTrends: Array<{
    month: string;
    enrollments: number;
    graduations: number;
  }>;
  performanceMetrics: {
    averageGraduationRate: number;
    averageAttendanceRate: number;
    averageSatisfactionRate: number;
  };
}

const SchoolsStats: React.FC = () => {
  const [stats, setStats] = useState<SchoolStatistics | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState<'month' | 'quarter' | 'year'>('month');
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchStatistics();
  }, [selectedPeriod]);

  const fetchStatistics = async () => {
    setLoading(true);
    
    // Mock data - simulation d'appel API
    const mockStats: SchoolStatistics = {
      totalSchools: 147,
      activeSchools: 132,
      inactiveSchools: 8,
      pendingSchools: 7,
      totalStudents: 45678,
      totalTeachers: 2834,
      averageOccupancy: 87.5,
      monthlyGrowth: 12.3,
      topPerformingSchools: [
        {
          id: 1,
          name: 'École Primaire Saint-Joseph',
          city: 'Kinshasa',
          students: 450,
          occupancyRate: 95,
          performanceScore: 98.5
        },
        {
          id: 2,
          name: 'Complexe Scolaire La Sagesse',
          city: 'Lubumbashi',
          students: 680,
          occupancyRate: 92,
          performanceScore: 96.8
        },
        {
          id: 3,
          name: 'Institut Technique Mwanga',
          city: 'Goma',
          students: 520,
          occupancyRate: 89,
          performanceScore: 95.2
        },
        {
          id: 4,
          name: 'École Secondaire Espoir',
          city: 'Mbuji-Mayi',
          students: 380,
          occupancyRate: 88,
          performanceScore: 94.7
        },
        {
          id: 5,
          name: 'Collège Cardinal Malula',
          city: 'Kisangani',
          students: 420,
          occupancyRate: 91,
          performanceScore: 93.9
        }
      ],
      schoolsByProvince: [
        { province: 'Kinshasa', count: 45, students: 15234, percentage: 30.6 },
        { province: 'Haut-Katanga', count: 28, students: 9876, percentage: 19.0 },
        { province: 'Nord-Kivu', count: 22, students: 7543, percentage: 15.0 },
        { province: 'Kasaï-Oriental', count: 18, students: 5432, percentage: 11.9 },
        { province: 'Tshopo', count: 15, students: 4321, percentage: 10.2 },
        { province: 'Autres', count: 19, students: 3272, percentage: 13.3 }
      ],
      enrollmentTrends: [
        { month: 'Jan', enrollments: 1250, graduations: 980 },
        { month: 'Fév', enrollments: 1180, graduations: 1020 },
        { month: 'Mar', enrollments: 1420, graduations: 1150 },
        { month: 'Avr', enrollments: 1380, graduations: 1080 },
        { month: 'Mai', enrollments: 1520, graduations: 1200 },
        { month: 'Juin', enrollments: 1680, graduations: 2150 },
        { month: 'Jul', enrollments: 890, graduations: 450 },
        { month: 'Aoû', enrollments: 920, graduations: 380 },
        { month: 'Sep', enrollments: 2150, graduations: 420 },
        { month: 'Oct', enrollments: 1980, graduations: 520 },
        { month: 'Nov', enrollments: 1750, graduations: 680 },
        { month: 'Déc', enrollments: 1450, graduations: 1250 }
      ],
      performanceMetrics: {
        averageGraduationRate: 94.2,
        averageAttendanceRate: 91.8,
        averageSatisfactionRate: 88.5
      }
    };

    await new Promise(resolve => setTimeout(resolve, 1000));
    setStats(mockStats);
    setLoading(false);
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchStatistics();
    setRefreshing(false);
  };

  const exportData = () => {
    // Simulation d'export
    const data = JSON.stringify(stats, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `school-statistics-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement des statistiques...</p>
        </div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="text-center py-12">
        <BarChart3 className="mx-auto h-12 w-12 text-gray-400" />
        <h3 className="mt-2 text-sm font-medium text-gray-900">Aucune donnée disponible</h3>
        <p className="mt-1 text-sm text-gray-500">Les statistiques ne peuvent pas être chargées.</p>
      </div>
    );
  }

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
            Analyse complète des performances et métriques du réseau scolaire
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value as 'month' | 'quarter' | 'year')}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="month">Ce mois</option>
            <option value="quarter">Ce trimestre</option>
            <option value="year">Cette année</option>
          </select>
          <SuperAdminRefreshButton
            variant="outline"
            loading={refreshing}
            refreshAction={handleRefresh}
          >
            {refreshing ? 'Actualisation...' : 'Actualiser'}
          </SuperAdminRefreshButton>
          <SuperAdminButton variant="primary" icon={Download} onClick={exportData}>
            Exporter
          </SuperAdminButton>
        </div>
      </div>

      {/* Statistiques principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <SuperAdminStats
          title="Total Écoles"
          value={stats.totalSchools}
          change={{ value: stats.monthlyGrowth, type: 'increase', period: 'ce mois' }}
          icon={<School className="w-6 h-6" />}
          variant="default"
        />
        <SuperAdminStats
          title="Élèves Inscrits"
          value={stats.totalStudents.toLocaleString()}
          change={{ value: 8.5, type: 'increase', period: 'ce mois' }}
          icon={<Users className="w-6 h-6" />}
          variant="success"
        />
        <SuperAdminStats
          title="Enseignants"
          value={stats.totalTeachers.toLocaleString()}
          change={{ value: 3.2, type: 'increase', period: 'ce mois' }}
          icon={<Award className="w-6 h-6" />}
          variant="info"
        />
        <SuperAdminStats
          title="Taux d'Occupation Moyen"
          value={`${stats.averageOccupancy}%`}
          change={{ value: 2.1, type: 'increase', period: 'ce trimestre' }}
          icon={<TrendingUp className="w-6 h-6" />}
          variant="warning"
        />
      </div>

      {/* Statut des écoles */}
      <SuperAdminCard>
        <div className="p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
            <PieChart className="w-5 h-5 mr-2 text-blue-600" />
            Répartition par Statut
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-24 h-24 mx-auto mb-4 relative">
                <div className="w-full h-full rounded-full bg-gradient-to-r from-green-400 to-green-600 flex items-center justify-center">
                  <CheckCircle className="w-8 h-8 text-white" />
                </div>
                <div className="absolute -bottom-2 -right-2">
                  <SuperAdminBadge variant="success">{stats.activeSchools}</SuperAdminBadge>
                </div>
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white">Écoles Actives</h3>
              <p className="text-sm text-gray-600">
                {((stats.activeSchools / stats.totalSchools) * 100).toFixed(1)}% du total
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-24 h-24 mx-auto mb-4 relative">
                <div className="w-full h-full rounded-full bg-gradient-to-r from-red-400 to-red-600 flex items-center justify-center">
                  <AlertTriangle className="w-8 h-8 text-white" />
                </div>
                <div className="absolute -bottom-2 -right-2">
                  <SuperAdminBadge variant="error">{stats.inactiveSchools}</SuperAdminBadge>
                </div>
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white">Écoles Inactives</h3>
              <p className="text-sm text-gray-600">
                {((stats.inactiveSchools / stats.totalSchools) * 100).toFixed(1)}% du total
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-24 h-24 mx-auto mb-4 relative">
                <div className="w-full h-full rounded-full bg-gradient-to-r from-yellow-400 to-yellow-600 flex items-center justify-center">
                  <Calendar className="w-8 h-8 text-white" />
                </div>
                <div className="absolute -bottom-2 -right-2">
                  <SuperAdminBadge variant="warning">{stats.pendingSchools}</SuperAdminBadge>
                </div>
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white">En Attente</h3>
              <p className="text-sm text-gray-600">
                {((stats.pendingSchools / stats.totalSchools) * 100).toFixed(1)}% du total
              </p>
            </div>
          </div>
        </div>
      </SuperAdminCard>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top écoles performantes */}
        <SuperAdminCard>
          <div className="p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
              <Award className="w-5 h-5 mr-2 text-blue-600" />
              Top Écoles Performantes
            </h2>
            
            <div className="space-y-4">
              {stats.topPerformingSchools.map((school, index) => (
                <div key={school.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center justify-center w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full text-sm font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900 dark:text-white">{school.name}</h3>
                      <p className="text-sm text-gray-600 flex items-center">
                        <MapPin className="w-5 h-5 mr-1" />
                        {school.city}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center space-x-2">
                      <SuperAdminBadge variant="success">
                        {school.performanceScore}%
                      </SuperAdminBadge>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">
                      {school.students} élèves • {school.occupancyRate}% occupation
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </SuperAdminCard>

        {/* Répartition par province */}
        <SuperAdminCard>
          <div className="p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
              <MapPin className="w-5 h-5 mr-2 text-blue-600" />
              Répartition Géographique
            </h2>
            
            <div className="space-y-4">
              {stats.schoolsByProvince.map((province) => (
                <div key={province.province} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-gray-900 dark:text-white">
                      {province.province}
                    </span>
                    <span className="text-gray-600">
                      {province.count} écoles • {province.students.toLocaleString()} élèves
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-300" 
                      style={{width: `${province.percentage}%`}}
                    ></div>
                  </div>
                  <div className="text-right text-xs text-gray-500">
                    {province.percentage}% du total
                  </div>
                </div>
              ))}
            </div>
          </div>
        </SuperAdminCard>
      </div>

      {/* Métriques de performance */}
      <SuperAdminCard>
        <div className="p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-blue-600" />
            Indicateurs de Performance Globaux
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">
                {stats.performanceMetrics.averageGraduationRate}%
              </div>
              <h3 className="font-medium text-gray-900 dark:text-white mb-1">
                Taux de Réussite Moyen
              </h3>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-green-500 h-2 rounded-full" 
                  style={{width: `${stats.performanceMetrics.averageGraduationRate}%`}}
                ></div>
              </div>
            </div>
            
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">
                {stats.performanceMetrics.averageAttendanceRate}%
              </div>
              <h3 className="font-medium text-gray-900 dark:text-white mb-1">
                Taux d'Assiduité Moyen
              </h3>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-500 h-2 rounded-full" 
                  style={{width: `${stats.performanceMetrics.averageAttendanceRate}%`}}
                ></div>
              </div>
            </div>
            
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">
                {stats.performanceMetrics.averageSatisfactionRate}%
              </div>
              <h3 className="font-medium text-gray-900 dark:text-white mb-1">
                Satisfaction Moyenne
              </h3>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-purple-500 h-2 rounded-full" 
                  style={{width: `${stats.performanceMetrics.averageSatisfactionRate}%`}}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </SuperAdminCard>

      {/* Tendances d'inscription */}
      <SuperAdminCard>
        <div className="p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
            <Calendar className="w-5 h-5 mr-2 text-blue-600" />
            Tendances d'Inscription (12 derniers mois)
          </h2>
          
          <div className="overflow-x-auto">
            <div className="flex space-x-4 pb-4" style={{minWidth: '800px'}}>
              {stats.enrollmentTrends.map((trend, index) => (
                <div key={trend.month} className="flex-1 min-w-0">
                  <div className="text-center mb-2">
                    <div className="text-sm font-medium text-gray-900 dark:text-white">
                      {trend.month}
                    </div>
                  </div>
                  <div className="relative h-32 bg-gray-100 dark:bg-gray-800 rounded">
                    <div className="absolute bottom-0 left-0 right-0">
                      <div className="flex space-x-1">
                        <div className="flex-1">
                          <div 
                            className="bg-blue-500 rounded-t"
                            style={{
                              height: `${(trend.enrollments / 2500) * 100}px`,
                              minHeight: '4px'
                            }}
                          ></div>
                          <div className="text-xs text-center mt-1 text-blue-600 font-medium">
                            {trend.enrollments}
                          </div>
                        </div>
                        <div className="flex-1">
                          <div 
                            className="bg-green-500 rounded-t"
                            style={{
                              height: `${(trend.graduations / 2500) * 100}px`,
                              minHeight: '4px'
                            }}
                          ></div>
                          <div className="text-xs text-center mt-1 text-green-600 font-medium">
                            {trend.graduations}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-center space-x-6 mt-4">
              <div className="flex items-center">
                <div className="w-5 h-5 bg-blue-500 rounded mr-2"></div>
                <span className="text-sm text-gray-600">Inscriptions</span>
              </div>
              <div className="flex items-center">
                <div className="w-5 h-5 bg-green-500 rounded mr-2"></div>
                <span className="text-sm text-gray-600">Diplômés</span>
              </div>
            </div>
          </div>
        </div>
      </SuperAdminCard>
    </div>
  );
};

export default SchoolsStats;
