import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  GraduationCap, 
  BookOpen, 
  Calendar,
  TrendingUp,
  AlertCircle,
  DollarSign,
  UserCheck,
  ClipboardList,
  Settings,
  BarChart3,
  Bell
} from 'lucide-react';
import StatCard from '../widgets/StatCard';
import QuickActionCard from '../widgets/QuickActionCard';
import ChartWidget from '../widgets/ChartWidget';
import ActivityFeed from '../widgets/ActivityFeed';

const AdminEcoleDashboard: React.FC = () => {
  const navigate = useNavigate();

  // Mock data pour ADMIN_ECOLE
  const stats = [
    { title: 'Élèves Inscrits', value: '1,247', subtitle: 'Cette année scolaire', icon: GraduationCap, color: 'blue' as const, trend: { value: 3, isPositive: true } },
    { title: 'Enseignants Actifs', value: 89, subtitle: 'Personnel pédagogique', icon: Users, color: 'green' as const, trend: { value: 2, isPositive: true } },
    { title: 'Classes Ouvertes', value: 42, subtitle: 'Tous niveaux', icon: BookOpen, color: 'purple' as const },
    { title: 'Taux de Présence', value: '94.2%', subtitle: 'Cette semaine', icon: UserCheck, color: 'orange' as const, trend: { value: 1.5, isPositive: true } }
  ];

  const quickActions = [
    {
      title: 'Gestion des Élèves',
      description: 'Inscriptions, transferts et suivi académique',
      icon: GraduationCap,
      path: '/students',
      color: 'blue' as const,
      badge: 'Priorité'
    },
    {
      title: 'Personnel Enseignant',
      description: 'Gestion des enseignants et affectations',
      icon: Users,
      path: '/teachers',
      color: 'green' as const
    },
    {
      title: 'Organisation Classes',
      description: 'Structure des classes et emplois du temps',
      icon: Calendar,
      path: '/classes',
      color: 'purple' as const
    },
    {
      title: 'Rapports Scolaires',
      description: 'Statistiques et analyses de performance',
      icon: BarChart3,
      path: '/reports',
      color: 'indigo' as const
    },
    {
      title: 'Gestion Financière',
      description: 'Frais scolaires et paiements',
      icon: DollarSign,
      path: '/finance',
      color: 'orange' as const
    },
    {
      title: 'Communications',
      description: 'Annonces et notifications aux parents',
      icon: Bell,
      path: '/communications',
      color: 'red' as const
    }
  ];

  const classPerformanceData = [
    { label: '7ème', value: 87 },
    { label: '8ème', value: 91 },
    { label: '9ème', value: 85 },
    { label: '10ème', value: 89 },
    { label: '11ème', value: 93 },
    { label: '12ème', value: 88 }
  ];

  const attendanceData = [
    { label: 'Lun', value: 96 },
    { label: 'Mar', value: 94 },
    { label: 'Mer', value: 95 },
    { label: 'Jeu', value: 93 },
    { label: 'Ven', value: 92 }
  ];

  const recentActivities = [
    {
      id: '1',
      type: 'success' as const,
      title: 'Nouveau bulletin publié',
      description: 'Les bulletins du 2ème trimestre sont disponibles',
      timestamp: 'Il y a 1h',
      user: 'Directeur des Études'
    },
    {
      id: '2',
      type: 'warning' as const,
      title: 'Absence répétée détectée',
      description: '15 élèves avec plus de 3 absences cette semaine',
      timestamp: 'Il y a 3h',
      user: 'Système'
    },
    {
      id: '3',
      type: 'info' as const,
      title: 'Réunion pédagogique',
      description: 'Conseil de classe prévu demain à 14h00',
      timestamp: 'Il y a 5h',
      user: 'Secrétariat'
    },
    {
      id: '4',
      type: 'success' as const,
      title: 'Paiement reçu',
      description: '45 nouveaux paiements de frais scolaires',
      timestamp: 'Il y a 6h',
      user: 'Comptabilité'
    },
    {
      id: '5',
      type: 'error' as const,
      title: 'Retard enseignant',
      description: 'Prof. Mukendi absent sans justification',
      timestamp: 'Il y a 8h',
      user: 'Discipline'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-green-800 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-2">Administration École</h1>
            <p className="text-green-100">Gestion complète de votre établissement</p>
          </div>
          <Settings className="h-12 w-12 text-green-200" />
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
              if (stat.title === 'Élèves Inscrits') navigate('/students');
              if (stat.title === 'Enseignants Actifs') navigate('/teachers');
              if (stat.title === 'Classes Ouvertes') navigate('/classes');
              if (stat.title === 'Taux de Présence') navigate('/attendance');
            }}
          />
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Actions Rapides</h2>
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

      {/* Charts and Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartWidget
          title="Performance par Classe (%)"
          data={classPerformanceData}
          type="bar"
          icon={TrendingUp}
          color="purple"
          trend={{ value: 4, isPositive: true, period: 'ce trimestre' }}
        />
        <ChartWidget
          title="Présence Hebdomadaire (%)"
          data={attendanceData}
          type="progress"
          icon={UserCheck}
          color="blue"
          trend={{ value: 2, isPositive: true, period: 'vs semaine dernière' }}
        />
      </div>

      {/* Activity Feed and Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ActivityFeed
            title="Activités Récentes de l'École"
            activities={recentActivities}
            maxItems={5}
            onViewAll={() => navigate('/activities')}
          />
        </div>
        <div className="space-y-4">
          {/* Alerts Panel */}
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 border border-orange-200 rounded-xl p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
                <AlertCircle className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-orange-900">Alertes Importantes</h3>
                <p className="text-sm text-orange-700">3 éléments nécessitent votre attention</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="bg-white rounded-lg p-3 border border-orange-200">
                <p className="text-sm font-medium text-gray-900">Frais impayés</p>
                <p className="text-xs text-gray-600">127 élèves en retard de paiement</p>
              </div>
              <div className="bg-white rounded-lg p-3 border border-orange-200">
                <p className="text-sm font-medium text-gray-900">Absences répétées</p>
                <p className="text-xs text-gray-600">15 élèves à surveiller</p>
              </div>
              <div className="bg-white rounded-lg p-3 border border-orange-200">
                <p className="text-sm font-medium text-gray-900">Maintenance système</p>
                <p className="text-xs text-gray-600">Prévue ce weekend</p>
              </div>
            </div>
          </div>
          
          {/* Quick Stats */}
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-xl p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                <ClipboardList className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-blue-900">Résumé Quotidien</h3>
                <p className="text-sm text-blue-700">Statistiques d'aujourd'hui</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-blue-700">Présents</span>
                <span className="font-medium text-blue-900">1,174 / 1,247</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-blue-700">Retards</span>
                <span className="font-medium text-blue-900">23</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-blue-700">Absents</span>
                <span className="font-medium text-blue-900">50</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminEcoleDashboard;
