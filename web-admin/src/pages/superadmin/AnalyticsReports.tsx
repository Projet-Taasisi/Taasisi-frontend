import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  BarChart3, 
  PieChart, 
  LineChart,
  Users,
  GraduationCap,
  Building,
  DollarSign,
  Calendar,
  Download,
  RefreshCw,
  Filter,
  Eye,
  Target,
  Award,
  Clock,
  Zap
} from 'lucide-react';
import {
  SuperAdminCard,
  SuperAdminButton,
  SuperAdminBadge,
  SuperAdminStats,
  SuperAdminRefreshButton
} from '../../components/ui/superadmin';

interface AnalyticsData {
  performance: {
    academicSuccess: number;
    studentRetention: number;
    teacherSatisfaction: number;
    parentSatisfaction: number;
  };
  trends: {
    enrollmentGrowth: number[];
    revenueGrowth: number[];
    performanceGrowth: number[];
    months: string[];
  };
  demographics: {
    ageGroups: { label: string; value: number; color: string }[];
    genderDistribution: { male: number; female: number };
    provinces: { name: string; schools: number; students: number }[];
  };
  financials: {
    totalRevenue: number;
    avgRevenuePerStudent: number;
    profitMargin: number;
    operatingCosts: number;
  };
}

const AnalyticsReports: React.FC = () => {
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState<'month' | 'quarter' | 'year'>('month');
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchAnalytics();
  }, [timeRange]);

  const fetchAnalytics = async () => {
    setLoading(true);
    
    // Mock analytics data
    const mockAnalytics: AnalyticsData = {
      performance: {
        academicSuccess: 87.5,
        studentRetention: 94.2,
        teacherSatisfaction: 82.8,
        parentSatisfaction: 89.1
      },
      trends: {
        enrollmentGrowth: [12, 19, 15, 25, 22, 30, 28, 35, 32, 38, 42, 45],
        revenueGrowth: [8, 12, 10, 18, 15, 22, 20, 28, 25, 32, 35, 40],
        performanceGrowth: [5, 8, 12, 15, 18, 22, 25, 28, 30, 33, 35, 38],
        months: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc']
      },
      demographics: {
        ageGroups: [
          { label: '3-6 ans', value: 25, color: '#3B82F6' },
          { label: '7-12 ans', value: 35, color: '#10B981' },
          { label: '13-18 ans', value: 40, color: '#F59E0B' }
        ],
        genderDistribution: { male: 52, female: 48 },
        provinces: [
          { name: 'Kinshasa', schools: 45, students: 18500 },
          { name: 'Haut-Katanga', schools: 32, students: 12800 },
          { name: 'Nord-Kivu', schools: 28, students: 9200 },
          { name: 'Sud-Kivu', schools: 25, students: 8100 },
          { name: 'Kongo Central', schools: 26, students: 7400 }
        ]
      },
      financials: {
        totalRevenue: 2450000000,
        avgRevenuePerStudent: 53600,
        profitMargin: 18.5,
        operatingCosts: 1995750000
      }
    };

    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setAnalytics(mockAnalytics);
    setLoading(false);
    setRefreshing(false);
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchAnalytics();
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-CD', {
      style: 'currency',
      currency: 'CDF',
      minimumFractionDigits: 0
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement des analytics...</p>
        </div>
      </div>
    );
  }

  if (!analytics) return null;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center">
            <TrendingUp className="w-8 h-8 mr-3 text-blue-600" />
            Analytics & Rapports
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Analyse avancée des performances et tendances du réseau éducatif
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value as any)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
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
          <SuperAdminButton variant="outline" icon={Download}>
            Exporter
          </SuperAdminButton>
        </div>
      </div>

      {/* KPIs Performance */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <SuperAdminStats
          title="Réussite Académique"
          value={`${analytics.performance.academicSuccess}%`}
          change={{ value: 5.2, type: 'increase', period: 'mois' }}
          icon={<Award className="w-6 h-6" />}
          variant="success"
        />
        <SuperAdminStats
          title="Rétention Étudiants"
          value={`${analytics.performance.studentRetention}%`}
          change={{ value: 2.1, type: 'increase', period: 'mois' }}
          icon={<Users className="w-6 h-6" />}
          variant="info"
        />
        <SuperAdminStats
          title="Satisfaction Enseignants"
          value={`${analytics.performance.teacherSatisfaction}%`}
          change={{ value: 3.5, type: 'increase', period: 'mois' }}
          icon={<GraduationCap className="w-6 h-6" />}
          variant="warning"
        />
        <SuperAdminStats
          title="Satisfaction Parents"
          value={`${analytics.performance.parentSatisfaction}%`}
          change={{ value: 4.2, type: 'increase', period: 'mois' }}
          icon={<Target className="w-6 h-6" />}
          variant="default"
        />
      </div>

      {/* Graphiques de tendances */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SuperAdminCard>
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
                <LineChart className="w-5 h-5 mr-2 text-blue-600" />
                Croissance des Inscriptions
              </h3>
              <SuperAdminBadge variant="success">+45% cette année</SuperAdminBadge>
            </div>
            <div className="h-64 bg-gray-50 dark:bg-gray-800 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-500">Graphique des inscriptions</p>
                <p className="text-sm text-gray-400">Données simulées</p>
              </div>
            </div>
          </div>
        </SuperAdminCard>

        <SuperAdminCard>
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
                <DollarSign className="w-5 h-5 mr-2 text-green-600" />
                Évolution des Revenus
              </h3>
              <SuperAdminBadge variant="success">+40% cette année</SuperAdminBadge>
            </div>
            <div className="h-64 bg-gray-50 dark:bg-gray-800 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <TrendingUp className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-500">Graphique des revenus</p>
                <p className="text-sm text-gray-400">Données simulées</p>
              </div>
            </div>
          </div>
        </SuperAdminCard>
      </div>

      {/* Données démographiques */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <SuperAdminCard>
          <div className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
              <PieChart className="w-5 h-5 mr-2 text-purple-600" />
              Répartition par Âge
            </h3>
            <div className="space-y-4">
              {analytics.demographics.ageGroups.map((group, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div 
                      className="w-5 h-5 rounded mr-3"
                      style={{ backgroundColor: group.color }}
                    ></div>
                    <span className="text-sm text-gray-700 dark:text-gray-300">{group.label}</span>
                  </div>
                  <span className="font-semibold text-gray-900 dark:text-white">{group.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </SuperAdminCard>

        <SuperAdminCard>
          <div className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
              <Users className="w-5 h-5 mr-2 text-blue-600" />
              Répartition par Genre
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-5 h-5 rounded mr-3 bg-blue-500"></div>
                  <span className="text-sm text-gray-700 dark:text-gray-300">Masculin</span>
                </div>
                <span className="font-semibold text-gray-900 dark:text-white">{analytics.demographics.genderDistribution.male}%</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-5 h-5 rounded mr-3 bg-pink-500"></div>
                  <span className="text-sm text-gray-700 dark:text-gray-300">Féminin</span>
                </div>
                <span className="font-semibold text-gray-900 dark:text-white">{analytics.demographics.genderDistribution.female}%</span>
              </div>
            </div>
          </div>
        </SuperAdminCard>

        <SuperAdminCard>
          <div className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
              <DollarSign className="w-5 h-5 mr-2 text-green-600" />
              Métriques Financières
            </h3>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Revenus totaux</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">
                  {formatCurrency(analytics.financials.totalRevenue)}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Marge bénéficiaire</p>
                <p className="text-lg font-semibold text-green-600">
                  {analytics.financials.profitMargin}%
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Revenus/étudiant</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">
                  {formatCurrency(analytics.financials.avgRevenuePerStudent)}
                </p>
              </div>
            </div>
          </div>
        </SuperAdminCard>
      </div>

      {/* Répartition géographique */}
      <SuperAdminCard>
        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
            <Building className="w-5 h-5 mr-2 text-orange-600" />
            Répartition Géographique
          </h3>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-800">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Province
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Écoles
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Étudiants
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Moyenne/École
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
                {analytics.demographics.provinces.map((province, index) => (
                  <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                      {province.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                      {province.schools}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                      {province.students.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                      {Math.round(province.students / province.schools)}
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

export default AnalyticsReports;
