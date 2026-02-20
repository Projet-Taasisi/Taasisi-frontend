import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  School, 
  Activity,
  Database,
  Crown,
  Zap,
  AlertTriangle,
  DollarSign,
  Server
} from 'lucide-react';
import {
  SuperAdminCard,
  SuperAdminStats,
  SuperAdminRefreshButton,
  SuperAdminStatusBadge
} from '../../components/ui/superadmin';
import MonitoringService from '../../services/MonitoringService';
import SuperAdminService from '../../services/SuperAdminService';
import { AuditLogService } from '../../services/EcoleService';
import type { ServiceStatus } from '../../types/monitoring';
import { useSuperAdminPermissions } from '../../hooks/useSuperAdminPermissions';

const GlobalDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { hasPermission } = useSuperAdminPermissions();
  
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

  // State pour les activités récentes (depuis l'API AuditLog)
  const [recentActivities, setRecentActivities] = useState<{
    action: string;
    details: string;
    time: string;
    type: 'success' | 'warning' | 'error' | 'info';
  }[]>([]);
  const [loadingActivities, setLoadingActivities] = useState(true);

  // Fonction utilitaire pour formater le temps relatif
  const formatTimeAgo = useCallback((date: Date): string => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);
    
    if (diffMins < 1) return 'À l\'instant';
    if (diffMins < 60) return `Il y a ${diffMins} min`;
    if (diffHours < 24) return `Il y a ${diffHours}h`;
    if (diffDays === 1) return 'Hier';
    return `Il y a ${diffDays} jours`;
  }, []);

  // Fonction pour déterminer le type d'activité basé sur la criticité
  const getActivityType = useCallback((criticite: string | undefined): 'success' | 'warning' | 'error' | 'info' => {
    switch (criticite) {
      case 'CRITICAL':
        return 'error';
      case 'WARNING':
        return 'warning';
      case 'INFO':
      default:
        return 'success';
    }
  }, []);

  // Fonction pour charger les données depuis l'API
  const fetchDashboardData = useCallback(async () => {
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
  }, []);

  // Fonction pour charger les activités récentes depuis l'API AuditLog
  const fetchRecentActivities = useCallback(async () => {
    setLoadingActivities(true);
    try {
      const response = await AuditLogService.getAll({ page: 1, limit: 5 });
      const logs = response.logs || [];
      
      // Transformer les logs en format d'affichage
      const activities = logs.map(log => ({
        action: log.action?.replace(/_/g, ' ') || 'Action inconnue',
        details: String(log.cible_nom || (typeof log.details === 'object' ? (log.details as Record<string, string>)?.message : log.details) || `${log.cible_type || ''} #${log.cible_id || ''}`),
        time: formatTimeAgo(new Date(log.timestamp)),
        type: getActivityType(log.criticite),
      }));
      
      setRecentActivities(activities);
    } catch (error) {
      console.error("Erreur lors du chargement des activités:", error);
      setRecentActivities([]);
    } finally {
      setLoadingActivities(false);
    }
  }, [formatTimeAgo, getActivityType]);

  // Chargement initial et (futur) WebSocket
  useEffect(() => {
    fetchDashboardData();
    fetchRecentActivities();
    
    // NOTE: Le WebSocket est désactivé temporairement car le backend n'expose pas encore
    // d'endpoint /live. Pour l'instant, nous comptons sur le rafraîchissement manuel
    // ou périodique via HTTP.
    /*
    console.log("Activation du temps réel sur le Dashboard Global...");
    const socket = MonitoringService.connectLive((data) => {
      // Mise à jour des services
      if (data.services) {
        setServices(data.services as ServiceStatus[]);
        const hasOffline = (data.services as ServiceStatus[]).some(s => s.status === 'offline' || s.status === 'down');
        const hasDegraded = (data.services as ServiceStatus[]).some(s => s.status === 'degraded');
        setSystemStatus(hasOffline ? 'issues' : hasDegraded ? 'maintenance' : 'online');
      }

      // Mise à jour des stats techniques
      const system = (data.system || {}) as Record<string, number>;
      const business = (data.business || {}) as Record<string, number>;
      
      setGlobalStats(prev => ({
        ...prev,
        activeConnections: business.active_users || system.active_connections || prev.activeConnections,
        apiResponseTime: system.latency_avg_ms || prev.apiResponseTime,
      }));
      
      setLastUpdate(new Date());
    });

    return () => {
      if (socket && (socket.readyState === WebSocket.OPEN || socket.readyState === WebSocket.CONNECTING)) {
        socket.close();
      }
    };
    */
  }, [fetchDashboardData, fetchRecentActivities]);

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
            {hasPermission('ecoles_create') && (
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
            )}

            {hasPermission('admins_create') && (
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
            )}

            {hasPermission('monitoring') && (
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
            )}

            {hasPermission('configuration') && (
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
            )}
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

      {/* Recent Activity - Données réelles depuis l'API */}
      <SuperAdminCard variant="elevated">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Activité Récente du Système
        </h3>
        <div className="space-y-4">
          {loadingActivities ? (
            <div className="text-center py-8 text-text-muted">
              Chargement des activités...
            </div>
          ) : recentActivities.length === 0 ? (
            <div className="text-center py-8 text-text-muted">
              Aucune activité récente
            </div>
          ) : (
            recentActivities.map((activity, index) => (
              <div key={index} className="flex items-center space-x-4 p-3 bg-surface-variant rounded-lg">
                <div className={`flex items-center justify-center w-10 h-10 rounded-lg shadow-sm ${
                       activity.type === 'success' ? 'bg-success-100' : 
                       activity.type === 'warning' ? 'bg-warning-100' : 
                       activity.type === 'error' ? 'bg-error-100' : 'bg-info-100'
                     }`}>
                  <Activity className={`w-4 h-4 ${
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
            ))
          )}
        </div>
      </SuperAdminCard>
    </div>
  );
};

export default GlobalDashboard;
