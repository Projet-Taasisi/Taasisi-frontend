import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  School, 
  AlertTriangle, 
  DollarSign,
  Activity,
  Database,
  Server,
  Crown,
  Building2,
  Wrench,
  Zap,
  UserPlus
} from 'lucide-react';
import {
  SuperAdminCard,
  SuperAdminStats,
  SuperAdminRefreshButton,
  SuperAdminStatusBadge
} from '../../components/ui/SuperAdmin';
import MonitoringService from '../../services/MonitoringService';
import SuperAdminService from '../../services/SuperAdminService';
import type { ServiceStatus } from '../../types/monitoring';

const GlobalDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [systemStatus, setSystemStatus] = useState<'online' | 'maintenance' | 'issues'>('online');
  const [services, setServices] = useState<ServiceStatus[]>([]);

  // State pour les statistiques globales
  const [globalStats, setGlobalStats] = useState({
    totalSchools: 0,
    activeSchools: 0,
    totalUsers: 0,
    totalStudents: 0,
    systemHealth: 'healthy' as const,
    monthlyRevenue: 0,
    storageUsage: 0,
    apiResponseTime: 0,
    activeConnections: 0,
    dailyTransactions: 0
  });

  // Fonction pour charger les données depuis l'API
  const fetchDashboardData = async () => {
    try {
      // Charger les services depuis l'API
      const data = await MonitoringService.getServices();
      setServices(data || []);
      
      // Charger les stats de monitoring (technique)
      const stats = await MonitoringService.getGlobalStats();
      if (stats) {
        setGlobalStats(prev => ({
          ...prev,
          activeConnections: stats.connectedUsers,
          apiResponseTime: stats.avgResponseTime,
        }));
      }

      // Charger les stats métier (Ecoles, Utilisateurs, Revenus)
      try {
        const businessStats = await SuperAdminService.System.getGlobalStats();
        if (businessStats) {
          setGlobalStats(prev => ({
            ...prev,
            totalSchools: businessStats.totalSchools || 0,
            activeSchools: businessStats.activeSchools || 0,
            totalUsers: businessStats.totalUsers || 0,
            totalStudents: businessStats.totalStudents || 0,
            monthlyRevenue: businessStats.monthlyRevenue || 0,
          }));
        }
      } catch (err) {
        console.warn("Erreur chargement stats métier (peut-être non implémenté):", err);
      }

      // Déterminer le statut du système basé sur les services
      const servicesList = data || [];
      const hasOffline = servicesList.some(s => s.status === 'offline' || s.status === 'down');
      const hasDegraded = servicesList.some(s => s.status === 'degraded');
      setSystemStatus(hasOffline ? 'issues' : hasDegraded ? 'maintenance' : 'online');
      
      setLastUpdate(new Date());
    } catch (error) {
      console.error("Erreur lors du chargement du dashboard:", error);
    }
  };

  // Chargement initial et WebSocket
  useEffect(() => {
    fetchDashboardData();
    
    // Connexion WebSocket pour le temps réel
    console.log("Activation du temps réel sur le Dashboard Global...");
    const socket = MonitoringService.connectLive((data) => {
      // Mise à jour des services
      if (data.services) {
        setServices(data.services as ServiceStatus[]);
        const hasOffline = (data.services as any[]).some(s => s.status === 'offline' || s.status === 'down');
        const hasDegraded = (data.services as any[]).some(s => s.status === 'degraded');
        setSystemStatus(hasOffline ? 'issues' : hasDegraded ? 'maintenance' : 'online');
      }

      // Mise à jour des stats techniques
      const system = (data.system || {}) as any;
      const business = (data.business || {}) as any;
      
      setGlobalStats(prev => ({
        ...prev,
        activeConnections: business.active_users || system.active_connections || prev.activeConnections,
        apiResponseTime: system.latency_avg_ms || prev.apiResponseTime,
      }));
      
      setLastUpdate(new Date());
    });

    return () => {
      if (socket.readyState === WebSocket.OPEN || socket.readyState === WebSocket.CONNECTING) {
        socket.close();
      }
    };
  }, []);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await fetchDashboardData();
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
            <div className="flex items-center gap-4 mt-2">
              <SuperAdminStatusBadge 
                status="online" 
                label="Base de données" 
                icon={Database}
              />
              <SuperAdminStatusBadge 
                status={systemStatus === 'online' ? 'online' : 'warning'} 
                label={systemStatus === 'online' ? 'Système Opérationnel' : 'Maintenance'} 
                icon={Zap}
              />
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <SuperAdminRefreshButton
            variant="outline"
            loading={isRefreshing}
            refreshAction={handleRefresh}
          >
            {isRefreshing ? 'Actualisation...' : 'Actualiser'}
          </SuperAdminRefreshButton>
          
          <SuperAdminStatusBadge 
            status={systemStatus === 'online' ? 'online' : 'warning'} 
            label={systemStatus === 'online' ? 'Système en ligne' : 'Mode Maintenance'} 
            icon={Activity}
          />
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <SuperAdminStats
          title="Écoles Totales"
          value={globalStats.totalSchools}
          change={{ value: 8.3, type: 'increase', period: 'ce trimestre' }}
          icon={ School }
          variant="default"
        />

        <SuperAdminStats
          title="Utilisateurs Actifs"
          value={globalStats.totalUsers.toLocaleString()}
          change={{ value: 12.7, type: 'increase', period: 'ce mois' }}
          icon={ Users }
          variant="success"
        />
        
        <SuperAdminStats
          title="Connexions Actives"
          value={globalStats.activeConnections}
          change={{ value: 5.2, type: 'increase', period: 'temps réel' }}
          icon={ Activity }
          variant="default"
        />
        
        <SuperAdminStats
          title="Revenus Mensuels"
          value={`${((globalStats.monthlyRevenue || 0) / 1000000).toFixed(1)}M CDF`}
          change={{ value: 15.3, type: 'increase', period: 'ce mois' }}
          icon={ DollarSign }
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
            {!services || services.length === 0 ? (
              <p className="text-text-muted text-center py-4">Chargement des services...</p>
            ) : (
              services.map((service) => (
                <div key={service.id} className="flex items-center justify-between p-3 bg-surface-variant rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-surface shadow-sm relative">
                      {service.status === 'online' ? (
                        <div className="relative">
                          <div className="w-3 h-3 bg-success rounded-full animate-pulse"></div>
                          <div className="absolute top-0 left-0 w-3 h-3 bg-success-400 rounded-full animate-ping"></div>
                        </div>
                      ) : service.status === 'degraded' ? (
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
                        Réponse: {service.responseTime || 0}ms
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-text">
                      {(service.uptime || 0).toFixed(1)}%
                    </p>
                    <p className="text-xs text-text-muted">
                      Uptime
                    </p>
                  </div>
                </div>
              ))
            )}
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
