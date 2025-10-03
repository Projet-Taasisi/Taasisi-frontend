import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Shield, 
  Users, 
  UserCheck, 
  AlertTriangle,
  Eye,
  ClipboardList,
  BarChart3,
  MessageSquare,
  Clock,
  CheckCircle,
  Bell,
  Target
} from 'lucide-react';
import StatCard from '../widgets/StatCard';
import QuickActionCard from '../widgets/QuickActionCard';
import ChartWidget from '../widgets/ChartWidget';
import ActivityFeed from '../widgets/ActivityFeed';

const PrefetDashboard: React.FC = () => {
  const navigate = useNavigate();

  // Mock data pour PREFET
  const stats = [
    { title: 'Élèves Supervisés', value: '1,247', subtitle: 'Tous niveaux', icon: Users, color: 'blue' as const },
    { title: 'Taux Présence Global', value: '92.8%', subtitle: 'Cette semaine', icon: UserCheck, color: 'green' as const, trend: { value: 2, isPositive: true } },
    { title: 'Alertes Discipline', value: 15, subtitle: 'À traiter', icon: AlertTriangle, color: 'orange' as const },
    { title: 'Rapports Générés', value: 8, subtitle: 'Ce mois', icon: BarChart3, color: 'purple' as const }
  ];

  const quickActions = [
    {
      title: 'Supervision Générale',
      description: 'Vue d\'ensemble des activités scolaires',
      icon: Eye,
      path: '/supervision/overview',
      color: 'blue' as const,
      badge: 'Priorité'
    },
    {
      title: 'Suivi Présences',
      description: 'Contrôle et analyse des présences',
      icon: UserCheck,
      path: '/supervision/attendance',
      color: 'green' as const
    },
    {
      title: 'Alertes Discipline',
      description: 'Gestion des incidents disciplinaires',
      icon: AlertTriangle,
      path: '/supervision/discipline',
      color: 'orange' as const,
      badge: '15 alertes'
    },
    {
      title: 'Rapports Supervision',
      description: 'Analyses et statistiques de supervision',
      icon: BarChart3,
      path: '/supervision/reports',
      color: 'purple' as const
    }
  ];

  const weeklyAttendanceData = [
    { label: 'Lun', value: 94 },
    { label: 'Mar', value: 96 },
    { label: 'Mer', value: 91 },
    { label: 'Jeu', value: 93 },
    { label: 'Ven', value: 89 }
  ];

  const disciplineAlertsData = [
    { label: 'Retards', value: 8, color: '#F59E0B' },
    { label: 'Absences', value: 5, color: '#EF4444' },
    { label: 'Comportement', value: 2, color: '#8B5CF6' }
  ];

  const recentActivities = [
    {
      id: '1',
      type: 'warning' as const,
      title: 'Absence répétée détectée',
      description: 'MUKENDI Jean - 5ème absence cette semaine',
      timestamp: 'Il y a 30min',
      user: 'Système'
    },
    {
      id: '2',
      type: 'info' as const,
      title: 'Rapport hebdomadaire',
      description: 'Statistiques de présence générées',
      timestamp: 'Il y a 2h',
      user: 'Vous'
    },
    {
      id: '3',
      type: 'success' as const,
      title: 'Intervention réussie',
      description: 'Problème disciplinaire 7B résolu',
      timestamp: 'Il y a 4h',
      user: 'Vous'
    },
    {
      id: '4',
      type: 'warning' as const,
      title: 'Retard enseignant',
      description: 'Prof. KASONGO - 15min de retard',
      timestamp: 'Il y a 6h',
      user: 'Système'
    }
  ];

  const todaySupervision = [
    { time: '07:30', task: 'Contrôle entrée élèves', status: 'completed', location: 'Portail principal' },
    { time: '10:00', task: 'Visite classes 7ème', status: 'completed', location: 'Bâtiment A' },
    { time: '14:00', task: 'Réunion discipline', status: 'current', location: 'Bureau Direction' },
    { time: '16:00', task: 'Contrôle sortie', status: 'upcoming', location: 'Portail principal' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-2">Supervision Générale</h1>
            <p className="text-blue-100">Contrôle et suivi des activités scolaires</p>
          </div>
          <Shield className="h-12 w-12 text-blue-200" />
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
              if (stat.title === 'Alertes Discipline') navigate('/supervision/discipline');
              if (stat.title === 'Taux Présence Global') navigate('/supervision/attendance');
              if (stat.title === 'Rapports Générés') navigate('/supervision/reports');
            }}
          />
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Actions de Supervision</h2>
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

      {/* Charts and Schedule */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <ChartWidget
          title="Présence Hebdomadaire (%)"
          data={weeklyAttendanceData}
          type="progress"
          icon={UserCheck}
          color="green"
          trend={{ value: 2, isPositive: true, period: 'vs semaine dernière' }}
        />
        <ChartWidget
          title="Alertes Discipline"
          data={disciplineAlertsData}
          type="pie"
          icon={AlertTriangle}
          color="orange"
        />
        
        {/* Today's Supervision Schedule */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300">
          <div className="flex items-center space-x-2 mb-4">
            <Target className="h-5 w-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-gray-900">Planning - Aujourd'hui</h3>
          </div>
          <div className="space-y-3">
            {todaySupervision.map((task, index) => (
              <div key={index} className={`flex items-center justify-between p-3 rounded-lg border ${
                task.status === 'completed' ? 'bg-green-50 border-green-200' :
                task.status === 'current' ? 'bg-blue-50 border-blue-200' :
                'bg-gray-50 border-gray-200'
              }`}>
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${
                    task.status === 'completed' ? 'bg-green-500' :
                    task.status === 'current' ? 'bg-blue-500' :
                    'bg-gray-400'
                  }`} />
                  <div>
                    <p className="font-medium text-sm text-gray-900">{task.task}</p>
                    <p className="text-xs text-gray-600">{task.location}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{task.time}</p>
                  {task.status === 'completed' && <CheckCircle className="h-4 w-4 text-green-500 ml-auto mt-1" />}
                  {task.status === 'current' && <Clock className="h-4 w-4 text-blue-500 ml-auto mt-1" />}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Activity Feed and Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ActivityFeed
            title="Activités de Supervision"
            activities={recentActivities}
            maxItems={4}
            onViewAll={() => navigate('/supervision/activities')}
          />
        </div>
        <div className="space-y-4">
          {/* Critical Alerts */}
          <div className="bg-gradient-to-br from-red-50 to-red-100 border border-red-200 rounded-xl p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center">
                <AlertTriangle className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-red-900">Alertes Critiques</h3>
                <p className="text-sm text-red-700">Intervention requise</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="bg-white rounded-lg p-3 border border-red-200">
                <p className="text-sm font-medium text-gray-900">Absences répétées</p>
                <p className="text-xs text-gray-600">5 élèves &gt; 5 absences</p>
              </div>
              <div className="bg-white rounded-lg p-3 border border-red-200">
                <p className="text-sm font-medium text-gray-900">Retards enseignants</p>
                <p className="text-xs text-gray-600">3 cas cette semaine</p>
              </div>
              <div className="bg-white rounded-lg p-3 border border-red-200">
                <p className="text-sm font-medium text-gray-900">Incidents discipline</p>
                <p className="text-xs text-gray-600">2 cas non résolus</p>
              </div>
            </div>
          </div>
          
          {/* Supervision Summary */}
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-xl p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                <ClipboardList className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-blue-900">Résumé Supervision</h3>
                <p className="text-sm text-blue-700">Indicateurs du jour</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-blue-700">Classes visitées</span>
                <span className="font-medium text-blue-900">12 / 24</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-blue-700">Présence globale</span>
                <span className="font-medium text-blue-900">92.8%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-blue-700">Incidents traités</span>
                <span className="font-medium text-blue-900">3</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-blue-700">Rapports envoyés</span>
                <span className="font-medium text-blue-900">2</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrefetDashboard;
