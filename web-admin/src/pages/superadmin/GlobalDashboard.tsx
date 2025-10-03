import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  School, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  DollarSign,
  BookOpen,
  UserCheck,
  Settings,
  Activity,
  Database,
  Wifi,
  Server,
  RefreshCw,
  Eye,
  Plus,
  BarChart3,
  Globe,
  Crown,
  Building2,
  Wrench,
  Zap,
  UserPlus
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import {
  SuperAdminCard,
  SuperAdminStats,
  SuperAdminButton,
  SuperAdminBadge,
  SuperAdminAlert,
  SuperAdminRefreshButton
} from '../../components/ui/superadmin';

const GlobalDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [systemStatus, setSystemStatus] = useState<'online' | 'maintenance' | 'issues'>('online');

  // Mock data pour le dashboard avec état dynamique
  const [globalStats, setGlobalStats] = useState({
    totalSchools: 47,
    activeSchools: 45,
    totalUsers: 12847,
    totalStudents: 8934,
    systemHealth: 'healthy' as const,
    monthlyRevenue: 2847500,
    storageUsage: 67,
    apiResponseTime: 142,
    activeConnections: 1247,
    dailyTransactions: 3421
  });

  // Simulation de mise à jour en temps réel
  useEffect(() => {
    const interval = setInterval(() => {
      setGlobalStats(prev => ({
        ...prev,
        activeConnections: prev.activeConnections + Math.floor(Math.random() * 20 - 10),
        apiResponseTime: Math.max(50, prev.apiResponseTime + Math.floor(Math.random() * 40 - 20)),
        dailyTransactions: prev.dailyTransactions + Math.floor(Math.random() * 10)
      }));
      setLastUpdate(new Date());
    }, 30000); // Mise à jour toutes les 30 secondes

    return () => clearInterval(interval);
  }, []);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Simulation d'un appel API
    await new Promise(resolve => setTimeout(resolve, 1500));
    setLastUpdate(new Date());
    setIsRefreshing(false);
  };

  return (
    <div className="space-y-8">
      {/* Header avec contrôles interactifs */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl">
              <Crown className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-text">
                Dashboard Global SUPERADMIN
              </h1>
              <p className="text-text-muted mt-1">
                Dernière mise à jour: {lastUpdate.toLocaleTimeString()}
              </p>
              <p className="text-text-secondary">
                Bienvenue, Super Admin - Contrôle Multi-Écoles
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-success-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Database className="w-4 h-4 text-green-500" />
                  <span className="font-medium text-success-700">Base de données</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-sm text-success-600">Connectée</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-2 px-4 py-2 bg-success-50 rounded-full">
          <div className="w-5 h-5 bg-success rounded-full animate-pulse"></div>
          <span className="text-sm font-medium text-success-700">
            Système Opérationnel
          </span>
        </div>
        <div className="flex items-center space-x-3">
          <SuperAdminRefreshButton
            variant="outline"
            loading={isRefreshing}
            refreshAction={handleRefresh}
          >
            {isRefreshing ? 'Actualisation...' : 'Actualiser'}
          </SuperAdminRefreshButton>
          <SuperAdminBadge variant={systemStatus === 'online' ? 'success' : 'warning'}>
            <Activity className="w-4 h-4 mr-1" />
            {systemStatus === 'online' ? 'Système en ligne' : 'Maintenance'}
          </SuperAdminBadge>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <SuperAdminStats
          title="Écoles Totales"
          value={globalStats.totalSchools}
          change={{ value: 8.3, type: 'increase', period: 'ce trimestre' }}
          icon={<School className="w-6 h-6" />}
          variant="default"
        />

        <SuperAdminStats
          title="Utilisateurs Actifs"
          value={globalStats.totalUsers.toLocaleString()}
          change={{ value: 12.7, type: 'increase', period: 'ce mois' }}
          icon={<Users className="w-6 h-6" />}
          variant="success"
        />
        
        <SuperAdminStats
          title="Connexions Actives"
          value={globalStats.activeConnections}
          change={{ value: 5.2, type: 'increase', period: 'temps réel' }}
          icon={<Activity className="w-6 h-6" />}
          variant="info"
        />
        
        <SuperAdminStats
          title="Revenus Mensuels"
          value={`${(globalStats.monthlyRevenue / 1000000).toFixed(1)}M CDF`}
          change={{ value: 15.3, type: 'increase', period: 'ce mois' }}
          icon={<DollarSign className="w-6 h-6" />}
          variant="warning"
        />
      </div>

      {/* System Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Quick Actions */}
        <SuperAdminCard variant="elevated">
          <h3 className="text-lg font-semibold text-text mb-4">
            Actions Rapides
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <SuperAdminCard 
              variant="interactive" 
              className="p-4 text-left cursor-pointer"
              onClick={() => navigate('/superadmin/ecoles/create')}
            >
              <School className="w-8 h-8 text-primary mb-2" />
              <p className="font-medium text-text">
                Nouvelle École
              </p>
              <p className="text-sm text-text-muted">
                Ajouter un établissement
              </p>
            </SuperAdminCard>

            <SuperAdminCard 
              variant="interactive" 
              className="p-4 text-left cursor-pointer"
              onClick={() => navigate('/superadmin/admins-ecoles/create')}
            >
              <Users className="w-8 h-8 text-accent mb-2" />
              <p className="font-medium text-text">
                Nouvel Admin
              </p>
              <p className="text-sm text-text-muted">
                Créer un administrateur
              </p>
            </SuperAdminCard>

            <SuperAdminCard 
              variant="interactive" 
              className="p-4 text-left cursor-pointer"
              onClick={() => navigate('/superadmin/monitoring')}
            >
              <Server className="w-8 h-8 text-success mb-2" />
              <p className="font-medium text-text">
                Monitoring
              </p>
              <p className="text-sm text-text-muted">
                Surveillance système
              </p>
            </SuperAdminCard>

            <SuperAdminCard 
              variant="interactive" 
              className="p-4 text-left cursor-pointer"
              onClick={() => navigate('/superadmin/configuration/global')}
            >
              <Database className="w-8 h-8 text-warning mb-2" />
              <p className="font-medium text-text">
                Configuration
              </p>
              <p className="text-sm text-text-muted">
                Paramètres globaux
              </p>
            </SuperAdminCard>
          </div>
        </SuperAdminCard>

        {/* Services Status */}
        <SuperAdminCard variant="elevated">
          <h3 className="text-lg font-semibold text-text mb-4">
            État des Services
          </h3>
          <div className="space-y-4">
            {[
              { name: 'Auth Service', port: '8001', status: 'healthy', uptime: '99.9%' },
              { name: 'School Service', port: '8002', status: 'healthy', uptime: '99.8%' },
              { name: 'Evaluation Service', port: '8004', status: 'healthy', uptime: '99.7%' },
              { name: 'Communication Service', port: '8006', status: 'warning', uptime: '98.5%' },
              { name: 'Comptabilité Service', port: '8007', status: 'healthy', uptime: '99.9%' },
              { name: 'Reporting Service', port: '8009', status: 'healthy', uptime: '99.6%' }
            ].map((service) => (
              <div key={service.name} className="flex items-center justify-between p-3 bg-surface-variant rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-surface shadow-sm relative">
                    {service.status === 'healthy' ? (
                      <div className="relative">
                        <div className="w-3 h-3 bg-success rounded-full animate-pulse"></div>
                        <div className="absolute top-0 left-0 w-3 h-3 bg-success-400 rounded-full animate-ping"></div>
                      </div>
                    ) : service.status === 'warning' ? (
                      <AlertTriangle className="w-4 h-4 text-warning" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-error" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-text">
                      {service.name}
                    </p>
                    <p className="text-sm text-text-muted">
                      Port {service.port}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-text">
                    {service.uptime}
                  </p>
                  <p className="text-xs text-text-muted">
                    Uptime
                  </p>
                </div>
              </div>
            ))}
          </div>
        </SuperAdminCard>
      </div>

      {/* Recent Activity */}
      <SuperAdminCard variant="elevated">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Activité Récente du Système
        </h3>
        <div className="space-y-4">
          {[
            {
              action: 'Nouvelle école ajoutée',
              details: 'Institut Technique de Lubumbashi',
              time: 'Il y a 2 heures',
              type: 'success',
              icon: Building2
            },
            {
              action: 'Maintenance programmée',
              details: 'Service de comptabilité - Mise à jour planifiée',
              time: 'Il y a 4 heures',
              type: 'info',
              icon: Wrench
            },
            {
              action: 'Alerte performance',
              details: 'Base de données - Utilisation élevée (85%)',
              time: 'Il y a 6 heures',
              type: 'warning',
              icon: Zap
            },
            {
              action: 'Nouvel administrateur',
              details: 'Admin créé pour École Primaire Kinshasa',
              time: 'Hier',
              type: 'success',
              icon: UserPlus
            }
          ].map((activity, index) => {
            const IconComponent = activity.icon;
            return (
              <div key={index} className="flex items-center space-x-4 p-3 bg-surface-variant rounded-lg">
                <div className={`flex items-center justify-center w-10 h-10 rounded-lg shadow-sm ${
                       activity.type === 'success' ? 'bg-success-100' : 
                       activity.type === 'warning' ? 'bg-warning-100' : 
                       activity.type === 'error' ? 'bg-error-100' : 'bg-info-100'
                     }`}>
                  <IconComponent className={`w-4 h-4 ${
                    activity.type === 'success' ? 'text-success' : 
                    activity.type === 'warning' ? 'text-warning' : 
                    activity.type === 'error' ? 'text-error' : 'text-info'
                  }`} />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-text">
                    {activity.action}
                  </p>
                  <p className="text-sm text-text-muted">
                    {activity.details}
                  </p>
                </div>
                <p className="text-sm text-text-muted">
                  {activity.time}
                </p>
              </div>
            );
          })}
        </div>
      </SuperAdminCard>
    </div>
  );
};

export default GlobalDashboard;
