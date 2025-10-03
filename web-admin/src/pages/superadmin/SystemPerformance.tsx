import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown, 
  Cpu, 
  HardDrive, 
  Wifi, 
  Clock, 
  RefreshCw,
  AlertTriangle,
  CheckCircle,
  Activity,
  Database,
  Server,
  Zap,
  Users,
  Globe,
  Download,
  Upload
} from 'lucide-react';
import {
  SuperAdminCard,
  SuperAdminButton,
  SuperAdminBadge,
  SuperAdminStats,
  SuperAdminRefreshButton
} from '../../components/ui/superadmin';

interface PerformanceMetrics {
  timestamp: string;
  cpu: {
    usage: number;
    cores: number;
    temperature: number;
    processes: number;
  };
  memory: {
    used: number;
    total: number;
    percentage: number;
    available: number;
  };
  disk: {
    used: number;
    total: number;
    percentage: number;
    readSpeed: number;
    writeSpeed: number;
  };
  network: {
    inbound: number;
    outbound: number;
    latency: number;
    connections: number;
  };
  database: {
    connections: number;
    queryTime: number;
    slowQueries: number;
    cacheHitRate: number;
  };
  application: {
    activeUsers: number;
    responseTime: number;
    errorRate: number;
    throughput: number;
  };
}

interface Alert {
  id: string;
  type: 'warning' | 'error' | 'info';
  title: string;
  message: string;
  timestamp: string;
  resolved: boolean;
}

const SystemPerformance: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [refreshInterval, setRefreshInterval] = useState(30); // seconds
  const [timeRange, setTimeRange] = useState<'1h' | '6h' | '24h' | '7d'>('1h');

  const [currentMetrics, setCurrentMetrics] = useState<PerformanceMetrics>({
    timestamp: new Date().toISOString(),
    cpu: {
      usage: 45.2,
      cores: 8,
      temperature: 62,
      processes: 156
    },
    memory: {
      used: 12.8,
      total: 32,
      percentage: 40,
      available: 19.2
    },
    disk: {
      used: 450,
      total: 1000,
      percentage: 45,
      readSpeed: 125.5,
      writeSpeed: 89.3
    },
    network: {
      inbound: 45.2,
      outbound: 23.8,
      latency: 12,
      connections: 1247
    },
    database: {
      connections: 89,
      queryTime: 2.3,
      slowQueries: 3,
      cacheHitRate: 94.5
    },
    application: {
      activeUsers: 2847,
      responseTime: 245,
      errorRate: 0.12,
      throughput: 1250
    }
  });

  const [alerts, setAlerts] = useState<Alert[]>([
    {
      id: '1',
      type: 'warning',
      title: 'Utilisation CPU élevée',
      message: 'L\'utilisation CPU dépasse 80% depuis 10 minutes',
      timestamp: '2024-01-08T14:25:00Z',
      resolved: false
    },
    {
      id: '2',
      type: 'error',
      title: 'Requêtes lentes détectées',
      message: '15 requêtes SQL dépassent 5 secondes d\'exécution',
      timestamp: '2024-01-08T14:20:00Z',
      resolved: false
    },
    {
      id: '3',
      type: 'info',
      title: 'Sauvegarde terminée',
      message: 'Sauvegarde automatique des données terminée avec succès',
      timestamp: '2024-01-08T14:00:00Z',
      resolved: true
    }
  ]);

  const [historicalData] = useState([
    { time: '14:00', cpu: 35, memory: 38, disk: 42, network: 25 },
    { time: '14:05', cpu: 42, memory: 40, disk: 43, network: 28 },
    { time: '14:10', cpu: 38, memory: 39, disk: 44, network: 32 },
    { time: '14:15', cpu: 45, memory: 41, disk: 45, network: 35 },
    { time: '14:20', cpu: 52, memory: 42, disk: 46, network: 38 },
    { time: '14:25', cpu: 48, memory: 40, disk: 45, network: 42 },
    { time: '14:30', cpu: 45, memory: 40, disk: 45, network: 40 }
  ]);

  useEffect(() => {
    if (autoRefresh) {
      const interval = setInterval(() => {
        refreshMetrics();
      }, refreshInterval * 1000);

      return () => clearInterval(interval);
    }
  }, [autoRefresh, refreshInterval]);

  const refreshMetrics = async () => {
    setLoading(true);
    try {
      // Simulation de récupération des métriques
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mise à jour avec des données simulées
      setCurrentMetrics(prev => ({
        ...prev,
        timestamp: new Date().toISOString(),
        cpu: {
          ...prev.cpu,
          usage: Math.max(20, Math.min(90, prev.cpu.usage + (Math.random() - 0.5) * 10)),
          temperature: Math.max(45, Math.min(85, prev.cpu.temperature + (Math.random() - 0.5) * 5))
        },
        memory: {
          ...prev.memory,
          percentage: Math.max(20, Math.min(85, prev.memory.percentage + (Math.random() - 0.5) * 5))
        },
        application: {
          ...prev.application,
          activeUsers: Math.max(1000, Math.min(5000, prev.application.activeUsers + Math.floor((Math.random() - 0.5) * 200))),
          responseTime: Math.max(100, Math.min(1000, prev.application.responseTime + (Math.random() - 0.5) * 50))
        }
      }));
    } catch (error) {
      console.error('Erreur lors du rafraîchissement:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => {
    refreshMetrics();
  };

  const formatBytes = (bytes: number): string => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getStatusColor = (percentage: number): 'success' | 'warning' | 'error' => {
    if (percentage < 60) return 'success';
    if (percentage < 80) return 'warning';
    return 'error';
  };

  const getAlertIcon = (type: Alert['type']) => {
    switch (type) {
      case 'error':
        return <AlertTriangle className="w-5 h-5" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5" />;
      case 'info':
        return <CheckCircle className="w-5 h-5" />;
      default:
        return <AlertTriangle className="w-5 h-5" />;
    }
  };

  const getAlertColor = (type: Alert['type']) => {
    switch (type) {
      case 'error':
        return 'error';
      case 'warning':
        return 'warning';
      case 'info':
        return 'success';
      default:
        return 'default';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
            <BarChart3 className="w-8 h-8 mr-3 text-blue-600" />
            Performance Système
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mt-1">
            Surveillance en temps réel des performances et de la santé du système
          </p>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <label className="text-sm text-gray-600 dark:text-gray-300">
              Auto-refresh:
            </label>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={autoRefresh}
                onChange={(e) => setAutoRefresh(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
            </label>
          </div>
          
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value as any)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          >
            <option value="1h">1 heure</option>
            <option value="6h">6 heures</option>
            <option value="24h">24 heures</option>
            <option value="7d">7 jours</option>
          </select>
          
          <SuperAdminRefreshButton
            variant="outline"
            loading={loading}
            refreshAction={handleRefresh}
          >
            Actualiser
          </SuperAdminRefreshButton>
        </div>
      </div>

      {/* System Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <SuperAdminStats
          title="CPU"
          value={`${currentMetrics.cpu.usage.toFixed(1)}%`}
          icon={<Cpu className="w-6 h-6" />}
          variant={getStatusColor(currentMetrics.cpu.usage)}
          trend={currentMetrics.cpu.usage > 50 ? 'up' : 'down'}
        />
        
        <SuperAdminStats
          title="Mémoire"
          value={`${currentMetrics.memory.percentage}%`}
          icon={<HardDrive className="w-6 h-6" />}
          variant={getStatusColor(currentMetrics.memory.percentage)}
          trend={currentMetrics.memory.percentage > 50 ? 'up' : 'down'}
        />
        
        <SuperAdminStats
          title="Disque"
          value={`${currentMetrics.disk.percentage}%`}
          icon={<Database className="w-6 h-6" />}
          variant={getStatusColor(currentMetrics.disk.percentage)}
          trend="stable"
        />
        
        <SuperAdminStats
          title="Utilisateurs Actifs"
          value={currentMetrics.application.activeUsers.toLocaleString()}
          icon={<Users className="w-6 h-6" />}
          variant="success"
          trend="up"
        />
      </div>

      {/* Detailed Metrics */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* CPU & Memory */}
        <SuperAdminCard>
          <div className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
              <Cpu className="w-5 h-5 mr-2" />
              Processeur & Mémoire
            </h3>
            
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600 dark:text-gray-300">CPU Usage</span>
                  <span className="text-sm font-medium">{currentMetrics.cpu.usage.toFixed(1)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                  <div 
                    className={`h-2 rounded-full transition-all duration-300 ${
                      currentMetrics.cpu.usage > 80 ? 'bg-red-500' : 
                      currentMetrics.cpu.usage > 60 ? 'bg-yellow-500' : 'bg-green-500'
                    }`}
                    style={{ width: `${currentMetrics.cpu.usage}%` }}
                  ></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600 dark:text-gray-300">Mémoire</span>
                  <span className="text-sm font-medium">
                    {formatBytes(currentMetrics.memory.used * 1024 * 1024 * 1024)} / {formatBytes(currentMetrics.memory.total * 1024 * 1024 * 1024)}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                  <div 
                    className={`h-2 rounded-full transition-all duration-300 ${
                      currentMetrics.memory.percentage > 80 ? 'bg-red-500' : 
                      currentMetrics.memory.percentage > 60 ? 'bg-yellow-500' : 'bg-green-500'
                    }`}
                    style={{ width: `${currentMetrics.memory.percentage}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <div>
                  <p className="text-xs text-gray-500">Température CPU</p>
                  <p className="text-lg font-semibold">{currentMetrics.cpu.temperature}°C</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Processus</p>
                  <p className="text-lg font-semibold">{currentMetrics.cpu.processes}</p>
                </div>
              </div>
            </div>
          </div>
        </SuperAdminCard>

        {/* Network & Database */}
        <SuperAdminCard>
          <div className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
              <Wifi className="w-5 h-5 mr-2" />
              Réseau & Base de Données
            </h3>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center mb-2">
                    <Download className="w-5 h-5 mr-1 text-green-500" />
                    <span className="text-sm text-gray-600 dark:text-gray-300">Entrant</span>
                  </div>
                  <p className="text-lg font-semibold">{currentMetrics.network.inbound} MB/s</p>
                </div>
                <div>
                  <div className="flex items-center mb-2">
                    <Upload className="w-5 h-5 mr-1 text-blue-500" />
                    <span className="text-sm text-gray-600 dark:text-gray-300">Sortant</span>
                  </div>
                  <p className="text-lg font-semibold">{currentMetrics.network.outbound} MB/s</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <div>
                  <p className="text-xs text-gray-500">Latence</p>
                  <p className="text-lg font-semibold">{currentMetrics.network.latency}ms</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Connexions</p>
                  <p className="text-lg font-semibold">{currentMetrics.network.connections}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <div>
                  <p className="text-xs text-gray-500">Requêtes DB</p>
                  <p className="text-lg font-semibold">{currentMetrics.database.queryTime}ms</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Cache Hit Rate</p>
                  <p className="text-lg font-semibold">{currentMetrics.database.cacheHitRate}%</p>
                </div>
              </div>
            </div>
          </div>
        </SuperAdminCard>
      </div>

      {/* Application Performance */}
      <SuperAdminCard>
        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <Activity className="w-5 h-5 mr-2" />
            Performance Application
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 bg-blue-100 dark:bg-blue-900/50 rounded-lg mx-auto mb-2">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {currentMetrics.application.activeUsers.toLocaleString()}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-300">Utilisateurs actifs</p>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 bg-green-100 dark:bg-green-900/50 rounded-lg mx-auto mb-2">
                <Clock className="w-6 h-6 text-green-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {currentMetrics.application.responseTime}ms
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-300">Temps de réponse</p>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 bg-red-100 dark:bg-red-900/50 rounded-lg mx-auto mb-2">
                <AlertTriangle className="w-6 h-6 text-red-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {currentMetrics.application.errorRate}%
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-300">Taux d'erreur</p>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 bg-purple-100 dark:bg-purple-900/50 rounded-lg mx-auto mb-2">
                <Zap className="w-6 h-6 text-purple-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {currentMetrics.application.throughput}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-300">Req/min</p>
            </div>
          </div>
        </div>
      </SuperAdminCard>

      {/* Alerts */}
      <SuperAdminCard>
        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <AlertTriangle className="w-5 h-5 mr-2" />
            Alertes Système
          </h3>
          
          <div className="space-y-3">
            {alerts.filter(alert => !alert.resolved).map((alert) => (
              <div key={alert.id} className="flex items-start p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex-shrink-0 mr-3">
                  <SuperAdminBadge variant={getAlertColor(alert.type)}>
                    <div className="flex items-center">
                      {getAlertIcon(alert.type)}
                      <span className="ml-1 capitalize">{alert.type}</span>
                    </div>
                  </SuperAdminBadge>
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                    {alert.title}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                    {alert.message}
                  </p>
                  <p className="text-xs text-gray-500 mt-2">
                    {new Date(alert.timestamp).toLocaleString('fr-FR')}
                  </p>
                </div>
              </div>
            ))}
            
            {alerts.filter(alert => !alert.resolved).length === 0 && (
              <div className="text-center py-8">
                <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
                <p className="text-gray-600 dark:text-gray-300">
                  Aucune alerte active. Tous les systèmes fonctionnent normalement.
                </p>
              </div>
            )}
          </div>
        </div>
      </SuperAdminCard>
    </div>
  );
};

export default SystemPerformance;
