import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Building, 
  Users, 
  TrendingUp, 
  DollarSign,
  Shield,
  Target,
  BarChart3,
  CheckCircle,
  Award,
  Briefcase
} from 'lucide-react';
import StatCard from '../widgets/StatCard';
import QuickActionCard from '../widgets/QuickActionCard';
import ChartWidget from '../widgets/ChartWidget';
import ActivityFeed from '../widgets/ActivityFeed';

const DirecteurDashboard: React.FC = () => {
  const navigate = useNavigate();

  // Mock data pour DIRECTEUR
  const stats = [
    { title: 'Performance Globale', value: '89.2%', subtitle: 'Objectifs atteints', icon: Target, color: 'blue' as const, trend: { value: 5, isPositive: true } },
    { title: 'Revenus Mensuels', value: '127K $', subtitle: 'Frais et donations', icon: DollarSign, color: 'green' as const, trend: { value: 8, isPositive: true } },
    { title: 'Satisfaction Parents', value: '94%', subtitle: 'Enquête trimestrielle', icon: Award, color: 'purple' as const, trend: { value: 3, isPositive: true } },
    { title: 'Projets en Cours', value: 7, subtitle: 'Développement école', icon: Briefcase, color: 'orange' as const }
  ];

  const quickActions = [
    {
      title: 'Rapports Exécutifs',
      description: 'Analyses stratégiques et tableaux de bord',
      icon: BarChart3,
      path: '/executive-reports',
      color: 'blue' as const,
      badge: 'Stratégique'
    },
    {
      title: 'Gestion Budgétaire',
      description: 'Budget, investissements et planification financière',
      icon: DollarSign,
      path: '/budget',
      color: 'green' as const
    },
    {
      title: 'Supervision Personnel',
      description: 'Évaluation et développement des équipes',
      icon: Users,
      path: '/staff-management',
      color: 'purple' as const
    },
    {
      title: 'Projets Stratégiques',
      description: 'Initiatives de développement et innovation',
      icon: Target,
      path: '/strategic-projects',
      color: 'indigo' as const
    },
    {
      title: 'Relations Externes',
      description: 'Partenariats et communication institutionnelle',
      icon: Building,
      path: '/external-relations',
      color: 'orange' as const
    },
    {
      title: 'Conseil Administration',
      description: 'Gouvernance et décisions stratégiques',
      icon: Shield,
      path: '/board',
      color: 'red' as const
    }
  ];

  const departmentPerformanceData = [
    { label: 'Pédagogie', value: 92 },
    { label: 'Administration', value: 88 },
    { label: 'Finances', value: 95 },
    { label: 'Discipline', value: 85 },
    { label: 'Communication', value: 91 }
  ];

  const monthlyRevenueData = [
    { label: 'Jan', value: 115 },
    { label: 'Fév', value: 122 },
    { label: 'Mar', value: 118 },
    { label: 'Avr', value: 127 },
    { label: 'Mai', value: 135 }
  ];

  const recentActivities = [
    {
      id: '1',
      type: 'success' as const,
      title: 'Budget approuvé',
      description: 'Plan budgétaire 2024-2025 validé par le conseil',
      timestamp: 'Il y a 2h',
      user: 'Conseil Administration'
    },
    {
      id: '2',
      type: 'info' as const,
      title: 'Réunion direction',
      description: 'Point mensuel avec les chefs de département',
      timestamp: 'Il y a 4h',
      user: 'Équipe Direction'
    },
    {
      id: '3',
      type: 'warning' as const,
      title: 'Retard projet',
      description: 'Rénovation laboratoire: 2 semaines de retard',
      timestamp: 'Il y a 6h',
      user: 'Chef de Projet'
    },
    {
      id: '4',
      type: 'success' as const,
      title: 'Nouveau partenariat',
      description: 'Accord signé avec l\'Université de Kinshasa',
      timestamp: 'Il y a 1 jour',
      user: 'Relations Externes'
    }
  ];

  const strategicObjectives = [
    { title: 'Amélioration Infrastructure', progress: 75, color: 'blue' },
    { title: 'Formation Personnel', progress: 90, color: 'green' },
    { title: 'Digitalisation Processus', progress: 60, color: 'purple' },
    { title: 'Partenariats Internationaux', progress: 45, color: 'orange' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-2">Direction Générale</h1>
            <p className="text-indigo-100">Vision stratégique et leadership institutionnel</p>
          </div>
          <Building className="h-12 w-12 text-indigo-200" />
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatCard
            key={index}
            title={stat.title}
            value={stat.value}
            subtitle={stat.subtitle}
            icon={stat.icon}
            color={stat.color}
            trend={stat.trend}
            onClick={() => {
              if (stat.title === 'Performance Globale') navigate('/executive-reports');
              if (stat.title === 'Revenus Mensuels') navigate('/budget');
              if (stat.title === 'Projets en Cours') navigate('/strategic-projects');
            }}
          />
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Actions Stratégiques</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quickActions.map((action, index) => (
            <QuickActionCard
              key={index}
              title={action.title}
              description={action.description}
              icon={action.icon}
              path={action.path}
              color={action.color}
              badge={action.badge}
              onClick={() => navigate(action.path)}
            />
          ))}
        </div>
      </div>

      {/* Charts and Strategic Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartWidget
          title="Performance Départements (%)"
          data={departmentPerformanceData}
          type="progress"
          icon={TrendingUp}
          color="purple"
          trend={{ value: 6, isPositive: true, period: 'ce trimestre' }}
        />
        <ChartWidget
          title="Revenus Mensuels (K$)"
          data={monthlyRevenueData}
          type="bar"
          icon={DollarSign}
          color="green"
          trend={{ value: 12, isPositive: true, period: 'vs année dernière' }}
        />
      </div>

      {/* Activity Feed and Strategic Objectives */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ActivityFeed
            title="Activités de Direction"
            activities={recentActivities}
            maxItems={4}
            onViewAll={() => navigate('/executive-activities')}
          />
        </div>
        <div className="space-y-4">
          {/* Strategic Objectives */}
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-xl p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                <Target className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-blue-900">Objectifs Stratégiques</h3>
                <p className="text-sm text-blue-700">Plan 2024-2025</p>
              </div>
            </div>
            <div className="space-y-4">
              {strategicObjectives.map((objective, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-700 font-medium">{objective.title}</span>
                    <span className="text-gray-900 font-semibold">{objective.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-500 ${
                        objective.color === 'blue' ? 'bg-blue-500' :
                        objective.color === 'green' ? 'bg-green-500' :
                        objective.color === 'purple' ? 'bg-purple-500' :
                        'bg-orange-500'
                      }`}
                      style={{ width: `${objective.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Executive Summary */}
          <div className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-xl p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                <CheckCircle className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-green-900">Résumé Exécutif</h3>
                <p className="text-sm text-green-700">Indicateurs clés</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-green-700">ROI Projets</span>
                <span className="font-medium text-green-900">+18.5%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-green-700">Efficacité Opérationnelle</span>
                <span className="font-medium text-green-900">92%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-green-700">Croissance Inscriptions</span>
                <span className="font-medium text-green-900">+7.2%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-green-700">Taux Rétention Personnel</span>
                <span className="font-medium text-green-900">96%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DirecteurDashboard;
