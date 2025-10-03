import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FileText, 
  Users, 
  Calendar, 
  Phone,
  Mail,
  ClipboardList,
  UserPlus,
  Archive,
  Bell,
  CheckCircle,
  Clock,
  AlertCircle
} from 'lucide-react';
import StatCard from '../widgets/StatCard';
import QuickActionCard from '../widgets/QuickActionCard';
import ChartWidget from '../widgets/ChartWidget';
import ActivityFeed from '../widgets/ActivityFeed';

const SecretaireDashboard: React.FC = () => {
  const navigate = useNavigate();

  // Mock data pour SECRETAIRE
  const stats = [
    { title: 'Dossiers Traités', value: 47, subtitle: 'Aujourd\'hui', icon: FileText, color: 'blue' as const, trend: { value: 8, isPositive: true } },
    { title: 'Inscriptions Actives', value: 23, subtitle: 'En cours', icon: UserPlus, color: 'green' as const },
    { title: 'Communications Envoyées', value: 156, subtitle: 'Cette semaine', icon: Mail, color: 'purple' as const, trend: { value: 12, isPositive: true } },
    { title: 'Rendez-vous Programmés', value: 8, subtitle: 'Aujourd\'hui', icon: Calendar, color: 'orange' as const }
  ];

  const quickActions = [
    {
      title: 'Gestion Inscriptions',
      description: 'Traiter les nouvelles inscriptions d\'élèves',
      icon: UserPlus,
      path: '/admin/inscriptions',
      color: 'blue' as const,
      badge: '23 en cours'
    },
    {
      title: 'Communications Parents',
      description: 'Envoyer annonces et notifications',
      icon: Bell,
      path: '/communications',
      color: 'green' as const
    },
    {
      title: 'Gestion Dossiers',
      description: 'Archivage et suivi des documents',
      icon: Archive,
      path: '/admin/documents',
      color: 'purple' as const
    },
    {
      title: 'Planning Rendez-vous',
      description: 'Organiser les rendez-vous parents-enseignants',
      icon: Calendar,
      path: '/admin/appointments',
      color: 'indigo' as const
    }
  ];

  const weeklyTasksData = [
    { label: 'Lun', value: 45 },
    { label: 'Mar', value: 52 },
    { label: 'Mer', value: 38 },
    { label: 'Jeu', value: 47 },
    { label: 'Ven', value: 41 }
  ];

  const communicationTypesData = [
    { label: 'SMS Parents', value: 45, color: '#10B981' },
    { label: 'Emails', value: 35, color: '#3B82F6' },
    { label: 'Appels', value: 20, color: '#8B5CF6' }
  ];

  const recentActivities = [
    {
      id: '1',
      type: 'success' as const,
      title: 'Inscription validée',
      description: 'KASONGO Marie - Dossier complet traité',
      timestamp: 'Il y a 20min',
      user: 'Vous'
    },
    {
      id: '2',
      type: 'info' as const,
      title: 'Communication envoyée',
      description: 'Rappel réunion parents - 247 destinataires',
      timestamp: 'Il y a 1h',
      user: 'Vous'
    },
    {
      id: '3',
      type: 'warning' as const,
      title: 'Document manquant',
      description: 'TSHIMANGA Paul - Certificat médical requis',
      timestamp: 'Il y a 2h',
      user: 'Système'
    },
    {
      id: '4',
      type: 'success' as const,
      title: 'Rendez-vous confirmé',
      description: 'Mme MUKENDI - Demain 14h00',
      timestamp: 'Il y a 3h',
      user: 'Vous'
    }
  ];

  const todayAppointments = [
    { time: '09:00', parent: 'Mme KASONGO', subject: 'Inscription élève', status: 'completed' },
    { time: '10:30', parent: 'M. TSHIMANGA', subject: 'Dossier scolaire', status: 'completed' },
    { time: '14:00', parent: 'Mme MUKENDI', subject: 'Suivi académique', status: 'upcoming' },
    { time: '15:30', parent: 'M. KABONGO', subject: 'Transfert classe', status: 'upcoming' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-800 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-2">Secrétariat Scolaire</h1>
            <p className="text-purple-100">Administration et communication</p>
          </div>
          <ClipboardList className="h-12 w-12 text-purple-200" />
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
              if (stat.title === 'Inscriptions Actives') navigate('/admin/inscriptions');
              if (stat.title === 'Communications Envoyées') navigate('/communications');
              if (stat.title === 'Rendez-vous Programmés') navigate('/admin/appointments');
            }}
          />
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Actions Administratives</h2>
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
          title="Tâches Hebdomadaires"
          data={weeklyTasksData}
          type="bar"
          icon={ClipboardList}
          color="blue"
          trend={{ value: 5, isPositive: true, period: 'vs semaine dernière' }}
        />
        <ChartWidget
          title="Types de Communication"
          data={communicationTypesData}
          type="pie"
          icon={Bell}
          color="purple"
        />
        
        {/* Today's Appointments */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300">
          <div className="flex items-center space-x-2 mb-4">
            <Calendar className="h-5 w-5 text-indigo-600" />
            <h3 className="text-lg font-semibold text-gray-900">Rendez-vous - Aujourd'hui</h3>
          </div>
          <div className="space-y-3">
            {todayAppointments.map((appointment, index) => (
              <div key={index} className={`flex items-center justify-between p-3 rounded-lg border ${
                appointment.status === 'completed' ? 'bg-green-50 border-green-200' :
                'bg-blue-50 border-blue-200'
              }`}>
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${
                    appointment.status === 'completed' ? 'bg-green-500' : 'bg-blue-500'
                  }`} />
                  <div>
                    <p className="font-medium text-sm text-gray-900">{appointment.parent}</p>
                    <p className="text-xs text-gray-600">{appointment.subject}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{appointment.time}</p>
                  {appointment.status === 'completed' && <CheckCircle className="h-4 w-4 text-green-500 ml-auto mt-1" />}
                  {appointment.status === 'upcoming' && <Clock className="h-4 w-4 text-blue-500 ml-auto mt-1" />}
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
            title="Activités du Secrétariat"
            activities={recentActivities}
            maxItems={4}
            onViewAll={() => navigate('/admin/activities')}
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
                <p className="text-sm font-medium text-gray-900">Dossiers incomplets</p>
                <p className="text-xs text-gray-600">12 inscriptions à finaliser</p>
              </div>
              <div className="bg-white rounded-lg p-3 border border-orange-200">
                <p className="text-sm font-medium text-gray-900">Rappels parents</p>
                <p className="text-xs text-gray-600">8 appels à effectuer</p>
              </div>
              <div className="bg-white rounded-lg p-3 border border-orange-200">
                <p className="text-sm font-medium text-gray-900">Documents à archiver</p>
                <p className="text-xs text-gray-600">23 dossiers en attente</p>
              </div>
            </div>
          </div>
          
          {/* Daily Summary */}
          <div className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-xl p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                <CheckCircle className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-green-900">Résumé du Jour</h3>
                <p className="text-sm text-green-700">Tâches accomplies</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-green-700">Dossiers traités</span>
                <span className="font-medium text-green-900">47</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-green-700">Appels effectués</span>
                <span className="font-medium text-green-900">23</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-green-700">Emails envoyés</span>
                <span className="font-medium text-green-900">89</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-green-700">Rendez-vous fixés</span>
                <span className="font-medium text-green-900">12</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecretaireDashboard;
