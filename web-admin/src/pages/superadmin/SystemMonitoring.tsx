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
  RefreshCw,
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
} from '../../components/ui/superadmin';

interface SystemMetrics {
  cpu: {
    usage: number;
    cores: number;
    temperature: number;
    status: 'healthy' | 'warning' | 'critical';
  };
  memory: {
    used: number;
    total: number;
    percentage: number;
    status: 'healthy' | 'warning' | 'critical';
  };
  storage: {
    used: number;
    total: number;
    percentage: number;
    status: 'healthy' | 'warning' | 'critical';
  };
  network: {
    inbound: number;
    outbound: number;
    latency: number;
    status: 'healthy' | 'warning' | 'critical';
  };
}

interface ServiceStatus {
  id: string;
  name: string;
  status: 'online' | 'offline' | 'degraded';
  uptime: number;
  responseTime: number;
  lastCheck: string;
  url?: string;
}

interface SystemAlert {
  id: string;
  type: 'error' | 'warning' | 'info';
  title: string;
  message: string;
  timestamp: string;
  resolved: boolean;
}

const SystemMonitoring: React.FC = () => {
  const [metrics, setMetrics] = useState<SystemMetrics | null>(null);
  const [services, setServices] = useState<ServiceStatus[]>([]);
  const [alerts, setAlerts] = useState<SystemAlert[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(true);

  useEffect(() => {
    fetchSystemData();
    
    // Auto-refresh every 30 seconds
    let interval: NodeJS.Timeout;
    if (autoRefresh) {
      interval = setInterval(fetchSystemData, 30000);
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [autoRefresh]);

  const fetchSystemData = async () => {
    if (!loading) setRefreshing(true);
    
    // Mock data - simulation d'appels API de monitoring
    const mockMetrics: SystemMetrics = {
      cpu: {
        usage: Math.floor(Math.random() * 40) + 20, // 20-60%
        cores: 8,
        temperature: Math.floor(Math.random() * 20) + 45, // 45-65°C
        status: 'healthy'
      },
      memory: {
        used: 12.4,
        total: 32,
        percentage: 38.75,
        status: 'healthy'
      },
      storage: {
        used: 450,
        total: 1000,
        percentage: 45,
        status: 'healthy'
      },
      network: {
        inbound: Math.floor(Math.random() * 100) + 50,
        outbound: Math.floor(Math.random() * 80) + 30,
        latency: Math.floor(Math.random() * 10) + 5,
        status: 'healthy'
      }
    };

    const mockServices: ServiceStatus[] = [
      {
        id: 'api-gateway',
        name: 'API Gateway',
        status: 'online',
        uptime: 99.98,
        responseTime: 45,
        lastCheck: new Date().toISOString(),
        url: 'https://api.eduempower.cd'
      },
      {
        id: 'database',
        name: 'Base de Données',
        status: 'online',
        uptime: 99.95,
        responseTime: 12,
        lastCheck: new Date().toISOString()
      },
      {
        id: 'auth-service',
        name: 'Service d\'Authentification',
        status: 'online',
        uptime: 99.99,
        responseTime: 23,
        lastCheck: new Date().toISOString()
      },
      {
        id: 'file-storage',
        name: 'Stockage de Fichiers',
        status: 'degraded',
        uptime: 98.5,
        responseTime: 156,
        lastCheck: new Date().toISOString()
      },
      {
        id: 'email-service',
        name: 'Service Email',
        status: 'online',
        uptime: 99.7,
        responseTime: 89,
        lastCheck: new Date().toISOString()
      },
      {
        id: 'backup-service',
        name: 'Service de Sauvegarde',
        status: 'offline',
        uptime: 0,
        responseTime: 0,
        lastCheck: new Date(Date.now() - 300000).toISOString() // 5 minutes ago
      }
    ];

    const mockAlerts: SystemAlert[] = [
      {
        id: '1',
        type: 'warning',
        title: 'Service de Stockage Dégradé',
        message: 'Le temps de réponse du service de stockage est élevé (156ms)',
        timestamp: new Date(Date.now() - 600000).toISOString(), // 10 minutes ago
        resolved: false
      },
      {
        id: '2',
        type: 'error',
        title: 'Service de Sauvegarde Hors Ligne',
        message: 'Le service de sauvegarde automatique ne répond plus depuis 5 minutes',
        timestamp: new Date(Date.now() - 300000).toISOString(), // 5 minutes ago
        resolved: false
      },
      {
        id: '3',
        type: 'info',
        title: 'Maintenance Programmée',
        message: 'Maintenance de la base de données prévue demain à 02:00 UTC',
        timestamp: new Date(Date.now() - 3600000).toISOString(), // 1 hour ago
        resolved: false
      }
    ];

    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setMetrics(mockMetrics);
    setServices(mockServices);
    setAlerts(mockAlerts);
    setLoading(false);
    setRefreshing(false);
  };

  const handleRefresh = () => {
    fetchSystemData();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online':
      case 'healthy':
        return 'text-green-600';
      case 'degraded':
      case 'warning':
        return 'text-yellow-600';
      case 'offline':
      case 'critical':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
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

  const formatBytes = (bytes: number) => {
    return `${bytes.toFixed(1)} GB`;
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
      {alerts.filter(alert => !alert.resolved).length > 0 && (
        <div className="space-y-3">
          {alerts.filter(alert => !alert.resolved).map(alert => (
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
            value={`${metrics.cpu.usage}%`}
            icon={<Cpu className="w-6 h-6" />}
            variant="default"
            subtitle={`${metrics.cpu.cores} cœurs • ${metrics.cpu.temperature}°C`}
          />
          <SuperAdminStats
            title="Mémoire"
            value={`${metrics.memory.percentage.toFixed(1)}%`}
            icon={<MemoryStick className="w-6 h-6" />}
            variant="info"
            subtitle={`${formatBytes(metrics.memory.used)} / ${formatBytes(metrics.memory.total)}`}
          />
          <SuperAdminStats
            title="Stockage"
            value={`${metrics.storage.percentage}%`}
            icon={<HardDrive className="w-6 h-6" />}
            variant="warning"
            subtitle={`${formatBytes(metrics.storage.used)} / ${formatBytes(metrics.storage.total)}`}
          />
          <SuperAdminStats
            title="Réseau"
            value={`${metrics.network.latency}ms`}
            icon={<Wifi className="w-6 h-6" />}
            variant="success"
            subtitle={`↓${metrics.network.inbound} MB/s ↑${metrics.network.outbound} MB/s`}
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
                  {services.filter(s => s.status === 'online').length}/{services.length} en ligne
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
                    <span className="font-medium">{metrics.cpu.usage}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-300 ${
                        metrics.cpu.usage > 80 ? 'bg-red-500' :
                        metrics.cpu.usage > 60 ? 'bg-yellow-500' : 'bg-green-500'
                      }`}
                      style={{width: `${metrics.cpu.usage}%`}}
                    ></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Utilisation Mémoire</span>
                    <span className="font-medium">{metrics.memory.percentage.toFixed(1)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-300 ${
                        metrics.memory.percentage > 80 ? 'bg-red-500' :
                        metrics.memory.percentage > 60 ? 'bg-yellow-500' : 'bg-blue-500'
                      }`}
                      style={{width: `${metrics.memory.percentage}%`}}
                    ></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Utilisation Stockage</span>
                    <span className="font-medium">{metrics.storage.percentage}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-300 ${
                        metrics.storage.percentage > 80 ? 'bg-red-500' :
                        metrics.storage.percentage > 60 ? 'bg-yellow-500' : 'bg-purple-500'
                      }`}
                      style={{width: `${metrics.storage.percentage}%`}}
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
                        {metrics.network.inbound} MB/s
                      </div>
                    </div>
                    <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded">
                      <div className="flex items-center justify-center mb-1">
                        <TrendingUp className="w-6 h-6 text-green-600 mr-1" />
                        <span className="font-medium text-green-600">Sortant</span>
                      </div>
                      <div className="text-lg font-bold text-green-700">
                        {metrics.network.outbound} MB/s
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
              <div className="text-2xl font-bold text-gray-900 dark:text-white">1,247</div>
              <div className="text-sm text-gray-600">Utilisateurs Connectés</div>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-3 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">99.9%</div>
              <div className="text-sm text-gray-600">Disponibilité</div>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-3 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">0</div>
              <div className="text-sm text-gray-600">Incidents Sécurité</div>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-3 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center">
                <Activity className="w-8 h-8 text-white" />
              </div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">45ms</div>
              <div className="text-sm text-gray-600">Temps Réponse Moyen</div>
            </div>
          </div>
        </div>
      </SuperAdminCard>
    </div>
  );
};

export default SystemMonitoring;
