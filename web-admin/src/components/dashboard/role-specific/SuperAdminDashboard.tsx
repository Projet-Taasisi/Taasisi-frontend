import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Building2, 
  Users, 
  GraduationCap, 
  TrendingUp, 
  AlertTriangle,
  DollarSign,
  Calendar,
  BarChart3,
  Settings,
  Shield,
  Globe,
  Database
} from 'lucide-react';
import StatCard from '../widgets/StatCard';
import QuickActionCard from '../widgets/QuickActionCard';
import ChartWidget from '../widgets/ChartWidget';
import ActivityFeed from '../widgets/ActivityFeed';

const SuperAdminDashboard: React.FC = () => {
  const navigate = useNavigate();

  // Mock data pour SUPERADMIN
  const stats = [
    { title: 'Écoles Actives', value: 12, subtitle: 'Dans le réseau', icon: Building2, color: 'blue' as const, trend: { value: 8, isPositive: true } },
    { title: 'Utilisateurs Total', value: '2,847', subtitle: 'Tous rôles confondus', icon: Users, color: 'green' as const, trend: { value: 12, isPositive: true } },
    { title: 'Élèves Inscrits', value: '18,432', subtitle: 'Toutes écoles', icon: GraduationCap, color: 'purple' as const, trend: { value: 5, isPositive: true } },
    { title: 'Revenus Mensuels', value: '847K $', subtitle: 'Frais scolaires', icon: DollarSign, color: 'orange' as const, trend: { value: 15, isPositive: true } }
  ];

  const quickActions = [
    {
      title: 'Gestion des Écoles',
      description: 'Créer, modifier et superviser toutes les écoles du réseau',
      icon: Building2,
      path: '/schools',
      color: 'blue' as const,
      badge: 'Critique'
    },
    {
      title: 'Administration Globale',
      description: 'Gérer les utilisateurs et permissions système',
      icon: Shield,
      path: '/admin/users',
      color: 'red' as const
    },
    {
      title: 'Rapports Consolidés',
      description: 'Analyses et statistiques multi-écoles',
      icon: BarChart3,
      path: '/reports',
      color: 'purple' as const
    },
    {
      title: 'Configuration Système',
      description: 'Paramètres globaux et maintenance',
      icon: Settings,
      path: '/settings',
      color: 'indigo' as const
    }
  ];

  const schoolsPerformanceData = [
    { label: 'École Bunia', value: 95 },
    { label: 'École Goma', value: 88 },
    { label: 'École Kinshasa', value: 92 },
    { label: 'École Lubumbashi', value: 85 },
    { label: 'École Bukavu', value: 90 }
  ];

  const revenueData = [
    { label: 'Jan', value: 750 },
    { label: 'Fév', value: 820 },
    { label: 'Mar', value: 890 },
    { label: 'Avr', value: 847 },
    { label: 'Mai', value: 920 }
  ];

  const recentActivities = [
    {
      id: '1',
      type: 'success' as const,
      title: 'Nouvelle école ajoutée',
      description: 'École Secondaire de Kisangani a été créée avec succès',
      timestamp: 'Il y a 2h',
      user: 'Admin Système'
    },
    {
      id: '2',
      type: 'warning' as const,
      title: 'Maintenance programmée',
      description: 'Mise à jour système prévue ce weekend',
      timestamp: 'Il y a 4h',
      user: 'Équipe Technique'
    },
    {
      id: '3',
      type: 'info' as const,
      title: 'Rapport mensuel généré',
      description: 'Statistiques de performance pour avril disponibles',
      timestamp: 'Il y a 6h',
      user: 'Système'
    },
    {
      id: '4',
      type: 'error' as const,
      title: 'Problème de connexion',
      description: 'École de Mbuji-Mayi signale des difficultés réseau',
      timestamp: 'Il y a 8h',
      user: 'Support Technique'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-2">Tableau de Bord Super Administrateur</h1>
            <p className="text-blue-100">Vue d'ensemble du réseau EduEmpower</p>
          </div>
          <Globe className="h-12 w-12 text-blue-200" />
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
              if (stat.title === 'Écoles Actives') navigate('/schools');
              if (stat.title === 'Utilisateurs Total') navigate('/admin/users');
            }}
          />
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Actions Rapides</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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

      {/* Charts and Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartWidget
          title="Performance des Écoles"
          data={schoolsPerformanceData}
          type="progress"
          icon={TrendingUp}
          color="green"
          trend={{ value: 7, isPositive: true, period: 'ce mois' }}
        />
        <ChartWidget
          title="Revenus Mensuels (K$)"
          data={revenueData}
          type="bar"
          icon={DollarSign}
          color="orange"
          trend={{ value: 12, isPositive: true, period: 'vs mois dernier' }}
        />
      </div>

      {/* Activity Feed and System Status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ActivityFeed
            title="Activités Récentes du Système"
            activities={recentActivities}
            maxItems={4}
            onViewAll={() => navigate('/admin/activities')}
          />
        </div>
        <div className="space-y-4">
          <div className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-xl p-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                <Database className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-green-900">Système Opérationnel</h3>
                <p className="text-sm text-green-700">Tous les services fonctionnent normalement</p>
              </div>
            </div>
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-green-700">Disponibilité</span>
                <span className="font-medium text-green-900">99.9%</span>
              </div>
              <div className="w-full bg-green-200 rounded-full h-2">
                <div className="h-2 bg-green-500 rounded-full" style={{ width: '99.9%' }} />
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-xl p-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                <Calendar className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-blue-900">Prochaine Maintenance</h3>
                <p className="text-sm text-blue-700">Samedi 15 juin à 02:00</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuperAdminDashboard;
