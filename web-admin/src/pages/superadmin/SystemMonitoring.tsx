import React, { useState, useEffect } from 'react';
import { 
  Activity, 
  Server, 
  Database, 
  Wifi, 
  HardDrive, 
  Cpu, 
  MemoryStick,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Settings,
  TrendingUp,
  TrendingDown,
  Clock,
  Users,
  Globe,
  Shield,
  Zap
} from 'lucide-react';
import {
  SuperAdminCard,
  SuperAdminButton,
  SuperAdminBadge,
  SuperAdminStats,
  SuperAdminRefreshButton,
  SuperAdminAlert
} from '../../components/ui/SuperAdmin';
import MonitoringService from '../../services/MonitoringService';
import type { SystemMetrics, ServiceStatus, SystemAlert } from '../../types/monitoring';

const SystemMonitoring: React.FC = () => {
  const [metrics, setMetrics] = useState<SystemMetrics | null>(null);
  const [services, setServices] = useState<ServiceStatus[]>([]);
  const [alerts, setAlerts] = useState<SystemAlert[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [globalStats, setGlobalStats] = useState({
    connectedUsers: 0,
    uptime: 0,
    securityIncidents: 0,
    avgResponseTime: 0
  });

  useEffect(() => {
    fetchSystemData();
    
    // Connexion WebSocket pour le temps réel
    console.log("Activation du temps réel sur SystemMonitoring...");
    const socket = MonitoringService.connectLive((data) => {
      // Mapper les données vers les états locaux
      if (data.system) {
        const perfData = MonitoringService.mapUnifiedToPerformance(data);
        setMetrics({
          cpu: {
            usage: perfData.cpu.usage,
            cores: perfData.cpu.cores,
            temperature: perfData.cpu.temperature,
            status: perfData.cpu.usage > 80 ? 'critical' : perfData.cpu.usage > 60 ? 'warning' : 'healthy'
          },
          memory: {
            used: perfData.memory.used,
            total: perfData.memory.total,
            percentage: perfData.memory.percentage,
            status: perfData.memory.percentage > 85 ? 'critical' : perfData.memory.percentage > 70 ? 'warning' : 'healthy'
          },
          storage: {
            used: perfData.disk.used,
            total: perfData.disk.total,
            percentage: perfData.disk.percentage,
            status: perfData.disk.percentage > 90 ? 'critical' : perfData.disk.percentage > 75 ? 'warning' : 'healthy'
          },
          network: {
            inbound: perfData.network.inbound,
            outbound: perfData.network.outbound,
            latency: perfData.network.latency,
            status: perfData.network.latency > 500 ? 'critical' : perfData.network.latency > 200 ? 'warning' : 'healthy'
          }
        });
      }

      if (data.services) {
        setServices(data.services as ServiceStatus[]);
      }

      if (data.business) {
        const bus = data.business as any;
        setGlobalStats(prev => ({
          ...prev,
          connectedUsers: bus.active_users || prev.connectedUsers,
          avgResponseTime: (data.system as any)?.latency_avg_ms || prev.avgResponseTime
        }));
      }
    });

    return () => {
      if (socket.readyState === WebSocket.OPEN || socket.readyState === WebSocket.CONNECTING) {
        socket.close();
      }
    };
  }, []);

  const fetchSystemData = async () => {
    if (!loading) setRefreshing(true);
    
    try {
      const metricsData = await MonitoringService.getMetrics();
      const servicesData = await MonitoringService.getServices();
      const alertsData = await MonitoringService.getAlerts();
      const globalStatsData = await MonitoringService.getGlobalStats();
      
      setMetrics(metricsData);
      setServices(servicesData || []);
      setAlerts(alertsData || []);
      if (globalStatsData) setGlobalStats(globalStatsData);
    } catch (error) {
      console.error("Erreur lors de la récupération des données de monitoring:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = () => {
    fetchSystemData();
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'online':
      case 'healthy':
        return <CheckCircle className="w-6 h-6 text-green-600" />;
      case 'degraded':
      case 'warning':
        return <AlertTriangle className="w-6 h-6 text-yellow-600" />;
      case 'offline':
      case 'critical':
        return <XCircle className="w-6 h-6 text-red-600" />;
      default:
        return <Activity className="w-6 h-6 text-gray-600" />;
    }
  };

  const formatUptime = (uptime: number) => {
    return `${uptime.toFixed(2)}%`;
  };

  const formatMBtoGB = (mb: number) => {
    if (mb > 1024) {
      return `${(mb / 1024).toFixed(1)} GB`;
    }
    return `${mb.toFixed(0)} MB`;
  };

  const formatGB = (gb: number) => {
    return `${gb.toFixed(1)} GB`;
  };

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString('fr-FR', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement du monitoring système...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center">
            <Activity className="w-8 h-8 mr-3 text-blue-600" />
            Monitoring Système
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Surveillance en temps réel de l'infrastructure EduEmpower
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="autoRefresh"
              checked={autoRefresh}
              onChange={(e) => setAutoRefresh(e.target.checked)}
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <label htmlFor="autoRefresh" className="text-sm text-gray-600">
              Auto-actualisation
            </label>
          </div>
          <SuperAdminRefreshButton
            variant="outline"
            loading={refreshing}
            refreshAction={handleRefresh}
          >
            {refreshing ? 'Actualisation...' : 'Actualiser'}
          </SuperAdminRefreshButton>
          <SuperAdminButton variant="outline" icon={Settings}>
            Paramètres
          </SuperAdminButton>
        </div>
      </div>

      {/* Alertes actives */}
      {(alerts || []).filter(alert => !alert.resolved).length > 0 && (
        <div className="space-y-3">
          {(alerts || []).filter(alert => !alert.resolved).map(alert => (
            <SuperAdminAlert key={alert.id} variant={alert.type}>
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-medium">{alert.title}</h3>
                  <p className="text-sm mt-1">{alert.message}</p>
                  <p className="text-xs mt-2 opacity-75">
                    <Clock className="w-5 h-5 inline mr-1" />
                    {formatDateTime(alert.timestamp)}
                  </p>
                </div>
                <SuperAdminButton variant="outline" size="sm">
                  Résoudre
                </SuperAdminButton>
              </div>
            </SuperAdminAlert>
          ))}
        </div>
      )}

      {/* Métriques système */}
      {metrics && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <SuperAdminStats
            title="CPU"
            value={`${metrics.cpu?.usage || 0}%`}
            icon={ Cpu }
            variant="default"
            subtitle={`${metrics.cpu?.cores || 0} cœurs • ${metrics.cpu?.temperature || 0}°C`}
          />
          <SuperAdminStats
            title="Mémoire"
            value={`${(metrics.memory?.percentage || 0).toFixed(1)}%`}
            icon={ MemoryStick }
            variant="info"
            subtitle={`${formatMBtoGB(metrics.memory?.used || 0)} / ${formatMBtoGB(metrics.memory?.total || 0)}`}
          />
          <SuperAdminStats
            title="Stockage"
            value={`${metrics.storage?.percentage || 0}%`}
            icon={ HardDrive }
            variant="warning"
            subtitle={`${formatGB(metrics.storage?.used || 0)} / ${formatGB(metrics.storage?.total || 0)}`}
          />
          <SuperAdminStats
            title="Réseau"
            value={`${metrics.network?.latency || 0}ms`}
            icon={ Wifi }
            variant="success"
            subtitle={`↓${metrics.network?.inbound || 0} MB/s ↑${metrics.network?.outbound || 0} MB/s`}
          />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Services */}
        <SuperAdminCard>
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center">
                <Server className="w-5 h-5 mr-2 text-blue-600" />
                Services
              </h2>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-500">
                  {(services || []).filter(s => s?.status === 'online').length}/{(services || []).length} en ligne
                </span>
              </div>
            </div>
            
            <div className="space-y-4">
              {services.map(service => (
                <div key={service.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(service.status)}
                    <div>
                      <h3 className="font-medium text-gray-900 dark:text-white">
                        {service.name}
                      </h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span>Uptime: {formatUptime(service.uptime)}</span>
                        <span>Réponse: {service.responseTime}ms</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <SuperAdminBadge 
                      variant={service.status === 'online' ? 'success' : 
                              service.status === 'degraded' ? 'warning' : 'error'}
                    >
                      {service.status === 'online' ? 'En ligne' :
                       service.status === 'degraded' ? 'Dégradé' : 'Hors ligne'}
                    </SuperAdminBadge>
                    <p className="text-xs text-gray-500 mt-1">
                      Vérifié: {formatDateTime(service.lastCheck)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </SuperAdminCard>

        {/* Métriques détaillées */}
        <SuperAdminCard>
          <div className="p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
              <Database className="w-5 h-5 mr-2 text-blue-600" />
              Métriques Détaillées
            </h2>
            
            {metrics && (
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Utilisation CPU</span>
                    <span className="font-medium">{metrics.cpu?.usage || 0}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-300 ${
                        (metrics.cpu?.usage || 0) > 80 ? 'bg-red-500' :
                        (metrics.cpu?.usage || 0) > 60 ? 'bg-yellow-500' : 'bg-green-500'
                      }`}
                      style={{width: `${metrics.cpu?.usage || 0}%`}}
                    ></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Utilisation Mémoire</span>
                    <span className="font-medium">{(metrics.memory?.percentage || 0).toFixed(1)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-300 ${
                        (metrics.memory?.percentage || 0) > 80 ? 'bg-red-500' :
                        (metrics.memory?.percentage || 0) > 60 ? 'bg-yellow-500' : 'bg-blue-500'
                      }`}
                      style={{width: `${metrics.memory?.percentage || 0}%`}}
                    ></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Utilisation Stockage</span>
                    <span className="font-medium">{metrics.storage?.percentage || 0}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-300 ${
                        (metrics.storage?.percentage || 0) > 80 ? 'bg-red-500' :
                        (metrics.storage?.percentage || 0) > 60 ? 'bg-yellow-500' : 'bg-purple-500'
                      }`}
                      style={{width: `${metrics.storage?.percentage || 0}%`}}
                    ></div>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                  <h3 className="font-medium text-gray-900 dark:text-white mb-3">
                    Statistiques Réseau
                  </h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded">
                      <div className="flex items-center justify-center mb-1">
                        <TrendingDown className="w-6 h-6 text-blue-600 mr-1" />
                        <span className="font-medium text-blue-600">Entrant</span>
                      </div>
                      <div className="text-lg font-bold text-blue-700">
                        {metrics.network?.inbound || 0} MB/s
                      </div>
                    </div>
                    <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded">
                      <div className="flex items-center justify-center mb-1">
                        <TrendingUp className="w-6 h-6 text-green-600 mr-1" />
                        <span className="font-medium text-green-600">Sortant</span>
                      </div>
                      <div className="text-lg font-bold text-green-700">
                        {metrics.network?.outbound || 0} MB/s
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </SuperAdminCard>
      </div>

      {/* Statistiques globales */}
      <SuperAdminCard>
        <div className="p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
            <Globe className="w-5 h-5 mr-2 text-blue-600" />
            Statistiques Globales du Système
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-3 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                <Users className="w-8 h-8 text-white" />
              </div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">{globalStats.connectedUsers.toLocaleString()}</div>
              <div className="text-sm text-gray-600">Utilisateurs Connectés</div>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-3 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">{globalStats.uptime.toFixed(1)}%</div>
              <div className="text-sm text-gray-600">Disponibilité</div>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-3 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">{globalStats.securityIncidents}</div>
              <div className="text-sm text-gray-600">Incidents Sécurité</div>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-3 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center">
                <Activity className="w-8 h-8 text-white" />
              </div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">{globalStats.avgResponseTime}ms</div>
              <div className="text-sm text-gray-600">Temps Réponse Moyen</div>
            </div>
          </div>
        </div>
      </SuperAdminCard>
    </div>
  );
};

export default SystemMonitoring;
