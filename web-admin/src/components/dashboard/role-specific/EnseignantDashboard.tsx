import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  BookOpen, 
  Users, 
  ClipboardCheck, 
  FileText,
  Calendar,
  TrendingUp,
  Clock,
  Award,
  MessageSquare,
  CheckCircle,
  AlertCircle,
  PenTool
} from 'lucide-react';
import StatCard from '../widgets/StatCard';
import QuickActionCard from '../widgets/QuickActionCard';
import ChartWidget from '../widgets/ChartWidget';
import ActivityFeed from '../widgets/ActivityFeed';

const EnseignantDashboard: React.FC = () => {
  const navigate = useNavigate();

  // Mock data pour ENSEIGNANT
  const stats = [
    { title: 'Classes Assignées', value: 6, subtitle: 'Cours actifs', icon: BookOpen, color: 'blue' as const },
    { title: 'Élèves Total', value: 187, subtitle: 'Tous cours confondus', icon: Users, color: 'green' as const },
    { title: 'Présence Moyenne', value: '92.5%', subtitle: 'Cette semaine', icon: ClipboardCheck, color: 'purple' as const, trend: { value: 2, isPositive: true } },
    { title: 'Notes à Saisir', value: 23, subtitle: 'En attente', icon: PenTool, color: 'orange' as const }
  ];

  const quickActions = [
    {
      title: 'Prise de Présence',
      description: 'Marquer les présences pour vos cours d\'aujourd\'hui',
      icon: ClipboardCheck,
      path: '/attendance',
      color: 'blue' as const,
      badge: 'Urgent'
    },
    {
      title: 'Saisie des Notes',
      description: 'Enregistrer les évaluations et devoirs',
      icon: PenTool,
      path: '/grades',
      color: 'green' as const,
      badge: '23 en attente'
    },
    {
      title: 'Mes Classes',
      description: 'Voir la liste de vos élèves par classe',
      icon: Users,
      path: '/my-classes',
      color: 'purple' as const
    },
    {
      title: 'Emploi du Temps',
      description: 'Consulter votre planning de cours',
      icon: Calendar,
      path: '/schedule',
      color: 'indigo' as const
    }
  ];

  const classPerformanceData = [
    { label: '7A Français', value: 85 },
    { label: '7B Français', value: 78 },
    { label: '8A Français', value: 91 },
    { label: '8B Français', value: 87 },
    { label: '9A Français', value: 89 },
    { label: '9B Français', value: 83 }
  ];

  const weeklyAttendanceData = [
    { label: 'Lun', value: 94 },
    { label: 'Mar', value: 96 },
    { label: 'Mer', value: 91 },
    { label: 'Jeu', value: 93 },
    { label: 'Ven', value: 89 }
  ];

  const recentActivities = [
    {
      id: '1',
      type: 'success' as const,
      title: 'Notes saisies',
      description: 'Devoir de français 7A - 28 notes enregistrées',
      timestamp: 'Il y a 30min',
      user: 'Vous'
    },
    {
      id: '2',
      type: 'info' as const,
      title: 'Présence marquée',
      description: 'Cours de français 8B - 24/26 élèves présents',
      timestamp: 'Il y a 2h',
      user: 'Vous'
    },
    {
      id: '3',
      type: 'warning' as const,
      title: 'Élève absent répété',
      description: 'MUKENDI Jean - 4ème absence cette semaine',
      timestamp: 'Il y a 3h',
      user: 'Système'
    },
    {
      id: '4',
      type: 'info' as const,
      title: 'Nouveau devoir créé',
      description: 'Évaluation de littérature pour la 9A',
      timestamp: 'Il y a 5h',
      user: 'Vous'
    }
  ];

  const todaySchedule = [
    { time: '08:00', class: '7A Français', room: 'Salle 12', status: 'completed' },
    { time: '09:00', class: '8B Français', room: 'Salle 12', status: 'completed' },
    { time: '10:30', class: '9A Français', room: 'Salle 15', status: 'current' },
    { time: '14:00', class: '7B Français', room: 'Salle 12', status: 'upcoming' },
    { time: '15:00', class: '9B Français', room: 'Salle 15', status: 'upcoming' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-800 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-2">Espace Enseignant</h1>
            <p className="text-purple-100">Gestion de vos cours et évaluations</p>
          </div>
          <BookOpen className="h-12 w-12 text-purple-200" />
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
              if (stat.title === 'Classes Assignées') navigate('/my-classes');
              if (stat.title === 'Notes à Saisir') navigate('/grades');
              if (stat.title === 'Présence Moyenne') navigate('/attendance');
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

      {/* Charts and Schedule */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <ChartWidget
          title="Performance par Classe (%)"
          data={classPerformanceData}
          type="bar"
          icon={TrendingUp}
          color="green"
          trend={{ value: 3, isPositive: true, period: 'ce mois' }}
        />
        <ChartWidget
          title="Présence Hebdomadaire (%)"
          data={weeklyAttendanceData}
          type="progress"
          icon={ClipboardCheck}
          color="blue"
          trend={{ value: 1, isPositive: true, period: 'vs semaine dernière' }}
        />
        
        {/* Today's Schedule */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300">
          <div className="flex items-center space-x-2 mb-4">
            <Clock className="h-5 w-5 text-indigo-600" />
            <h3 className="text-lg font-semibold text-gray-900">Emploi du Temps - Aujourd'hui</h3>
          </div>
          <div className="space-y-3">
            {todaySchedule.map((course, index) => (
              <div key={index} className={`flex items-center justify-between p-3 rounded-lg border ${
                course.status === 'completed' ? 'bg-green-50 border-green-200' :
                course.status === 'current' ? 'bg-blue-50 border-blue-200' :
                'bg-gray-50 border-gray-200'
              }`}>
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${
                    course.status === 'completed' ? 'bg-green-500' :
                    course.status === 'current' ? 'bg-blue-500' :
                    'bg-gray-400'
                  }`} />
                  <div>
                    <p className="font-medium text-sm text-gray-900">{course.class}</p>
                    <p className="text-xs text-gray-600">{course.room}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{course.time}</p>
                  {course.status === 'completed' && <CheckCircle className="h-4 w-4 text-green-500 ml-auto mt-1" />}
                  {course.status === 'current' && <Clock className="h-4 w-4 text-blue-500 ml-auto mt-1" />}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Activity Feed and Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ActivityFeed
            title="Mes Activités Récentes"
            activities={recentActivities}
            maxItems={4}
            onViewAll={() => navigate('/my-activities')}
          />
        </div>
        <div className="space-y-4">
          {/* Pending Tasks */}
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 border border-orange-200 rounded-xl p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
                <AlertCircle className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-orange-900">Tâches Urgentes</h3>
                <p className="text-sm text-orange-700">À traiter aujourd'hui</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="bg-white rounded-lg p-3 border border-orange-200">
                <p className="text-sm font-medium text-gray-900">Notes à saisir</p>
                <p className="text-xs text-gray-600">Devoir 8A - 26 copies</p>
              </div>
              <div className="bg-white rounded-lg p-3 border border-orange-200">
                <p className="text-sm font-medium text-gray-900">Présence manquante</p>
                <p className="text-xs text-gray-600">Cours 9B d'hier</p>
              </div>
              <div className="bg-white rounded-lg p-3 border border-orange-200">
                <p className="text-sm font-medium text-gray-900">Évaluation à créer</p>
                <p className="text-xs text-gray-600">Test 7A prévu demain</p>
              </div>
            </div>
          </div>
          
          {/* Quick Stats */}
          <div className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-xl p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                <Award className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-green-900">Mes Performances</h3>
                <p className="text-sm text-green-700">Ce mois-ci</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-green-700">Cours donnés</span>
                <span className="font-medium text-green-900">84</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-green-700">Notes saisies</span>
                <span className="font-medium text-green-900">312</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-green-700">Taux présence</span>
                <span className="font-medium text-green-900">92.5%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnseignantDashboard;
