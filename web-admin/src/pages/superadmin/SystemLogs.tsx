import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Search, 
  Download, 
  RefreshCw, 
  ChevronDown, 
  Eye, 
  X, 
  Server, 
  Database, 
  Shield, 
  Activity, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  Info,
  XCircle,
  User
} from 'lucide-react';
import {
  SuperAdminCard,
  SuperAdminButton,
  SuperAdminBadge,
  SuperAdminRefreshButton,
  SuperAdminStats,
  SuperAdminInput
} from '../../components/ui/superadmin';

interface LogEntry {
  id: string;
  timestamp: string;
  level: 'error' | 'warning' | 'info' | 'debug';
  service: string;
  message: string;
  details?: string;
  userId?: string;
  ip?: string;
  userAgent?: string;
}

interface LogStats {
  totalLogs: number;
  errorCount: number;
  warningCount: number;
  infoCount: number;
  debugCount: number;
  last24Hours: number;
}

const SystemLogs: React.FC = () => {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [stats, setStats] = useState<LogStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [levelFilter, setLevelFilter] = useState<'all' | 'error' | 'warning' | 'info' | 'debug'>('all');
  const [serviceFilter, setServiceFilter] = useState<string>('all');
  const [dateFilter, setDateFilter] = useState<'today' | 'week' | 'month' | 'all'>('today');
  const [refreshing, setRefreshing] = useState(false);
  const [selectedLog, setSelectedLog] = useState<LogEntry | null>(null);

  useEffect(() => {
    fetchLogs();
  }, [levelFilter, serviceFilter, dateFilter]);

  const fetchLogs = async () => {
    setLoading(true);
    
    // Mock data - simulation d'appels API de logs
    const mockStats: LogStats = {
      totalLogs: 15847,
      errorCount: 23,
      warningCount: 156,
      infoCount: 12456,
      debugCount: 3212,
      last24Hours: 2847
    };

    const mockLogs: LogEntry[] = [
      {
        id: '1',
        timestamp: new Date().toISOString(),
        level: 'error',
        service: 'API Gateway',
        message: 'Échec de connexion à la base de données',
        details: 'Connection timeout after 30 seconds. Database server may be overloaded.',
        ip: '192.168.1.100',
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      },
      {
        id: '2',
        timestamp: new Date(Date.now() - 300000).toISOString(),
        level: 'warning',
        service: 'Auth Service',
        message: 'Tentative de connexion avec mot de passe incorrect',
        userId: 'user123@example.com',
        ip: '203.0.113.45',
        userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 14_7_1 like Mac OS X)'
      },
      {
        id: '3',
        timestamp: new Date(Date.now() - 600000).toISOString(),
        level: 'info',
        service: 'Student Management',
        message: 'Nouvel élève inscrit avec succès',
        details: 'Student ID: STU-2024-001, School: École Primaire Saint-Joseph',
        userId: 'admin@saintjoseph.cd',
        ip: '192.168.1.50'
      },
      {
        id: '4',
        timestamp: new Date(Date.now() - 900000).toISOString(),
        level: 'error',
        service: 'File Storage',
        message: 'Échec du téléchargement de fichier',
        details: 'File size exceeds maximum limit of 10MB. File: document.pdf (15.2MB)',
        userId: 'teacher@lasagesse.cd',
        ip: '10.0.0.25'
      },
      {
        id: '5',
        timestamp: new Date(Date.now() - 1200000).toISOString(),
        level: 'warning',
        service: 'Email Service',
        message: 'Limite de taux d\'envoi d\'emails atteinte',
        details: 'Rate limit: 100 emails/hour exceeded. Throttling enabled.',
        ip: '192.168.1.10'
      },
      {
        id: '6',
        timestamp: new Date(Date.now() - 1500000).toISOString(),
        level: 'info',
        service: 'Backup Service',
        message: 'Sauvegarde automatique terminée avec succès',
        details: 'Backup size: 2.3GB, Duration: 45 minutes, Location: /backups/2024-01-08/'
      },
      {
        id: '7',
        timestamp: new Date(Date.now() - 1800000).toISOString(),
        level: 'debug',
        service: 'API Gateway',
        message: 'Cache invalidation triggered',
        details: 'Cache keys cleared: user_sessions, school_data, permissions'
      },
      {
        id: '8',
        timestamp: new Date(Date.now() - 2100000).toISOString(),
        level: 'info',
        service: 'Payment Service',
        message: 'Paiement traité avec succès',
        details: 'Transaction ID: TXN-2024-001234, Amount: 50000 CDF, School: Complexe Scolaire La Sagesse',
        userId: 'comptable@lasagesse.cd',
        ip: '192.168.1.75'
      }
    ];

    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setStats(mockStats);
    setLogs(mockLogs);
    setLoading(false);
    setRefreshing(false);
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchLogs();
  };

  const filteredLogs = logs.filter(log => {
    const matchesSearch = 
      log.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.service.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (log.details && log.details.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesLevel = levelFilter === 'all' || log.level === levelFilter;
    const matchesService = serviceFilter === 'all' || log.service === serviceFilter;
    
    return matchesSearch && matchesLevel && matchesService;
  });

  const getLevelIcon = (level: LogEntry['level']) => {
    switch (level) {
      case 'error':
        return <XCircle className="w-6 h-6 text-red-600" />;
      case 'warning':
        return <AlertTriangle className="w-6 h-6 text-yellow-600" />;
      case 'info':
        return <Info className="w-6 h-6 text-blue-600" />;
      case 'debug':
        return <Activity className="w-6 h-6 text-gray-600" />;
      default:
        return <CheckCircle className="w-6 h-6 text-green-600" />;
    }
  };

  const getLevelBadge = (level: LogEntry['level']) => {
    switch (level) {
      case 'error':
        return <SuperAdminBadge variant="error">ERREUR</SuperAdminBadge>;
      case 'warning':
        return <SuperAdminBadge variant="warning">ATTENTION</SuperAdminBadge>;
      case 'info':
        return <SuperAdminBadge variant="primary">INFO</SuperAdminBadge>;
      case 'debug':
        return <SuperAdminBadge variant="primary">DEBUG</SuperAdminBadge>;
    }
  };

  const getServiceIcon = (service: string) => {
    if (service.includes('API')) return <Server className="w-5 h-5" />;
    if (service.includes('Database') || service.includes('Base')) return <Database className="w-5 h-5" />;
    if (service.includes('Auth')) return <Shield className="w-5 h-5" />;
    return <Activity className="w-5 h-5" />;
  };

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString('fr-FR', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const formatTimeAgo = (dateString: string) => {
    const now = new Date();
    const logTime = new Date(dateString);
    const diffMs = now.getTime() - logTime.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return 'À l\'instant';
    if (diffMins < 60) return `Il y a ${diffMins} min`;
    
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `Il y a ${diffHours}h`;
    
    const diffDays = Math.floor(diffHours / 24);
    return `Il y a ${diffDays}j`;
  };

  const exportLogs = () => {
    const data = filteredLogs.map(log => ({
      timestamp: log.timestamp,
      level: log.level,
      service: log.service,
      message: log.message,
      details: log.details || '',
      userId: log.userId || '',
      ip: log.ip || ''
    }));
    
    const csv = [
      ['Timestamp', 'Level', 'Service', 'Message', 'Details', 'User ID', 'IP'],
      ...data.map(row => [
        row.timestamp,
        row.level,
        row.service,
        row.message,
        row.details,
        row.userId,
        row.ip
      ])
    ].map(row => row.map(cell => `"${cell}"`).join(',')).join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `system-logs-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement des logs système...</p>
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
            <FileText className="w-8 h-8 mr-3 text-blue-600" />
            Logs Système
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Consultation et analyse des journaux d'événements système
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <SuperAdminRefreshButton
            variant="outline"
            loading={refreshing}
            refreshAction={handleRefresh}
          >
            {refreshing ? 'Actualisation...' : 'Actualiser'}
          </SuperAdminRefreshButton>
          <SuperAdminButton variant="outline" icon={Download} onClick={exportLogs}>
            Exporter
          </SuperAdminButton>
        </div>
      </div>

      {/* Statistiques */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          <SuperAdminStats
            title="Total Logs"
            value={stats.totalLogs.toLocaleString()}
            change={{ value: stats.last24Hours, type: 'increase', period: '24h' }}
            icon={<FileText className="w-6 h-6" />}
            variant="default"
          />
          <SuperAdminStats
            title="Erreurs"
            value={stats.errorCount}
            icon={<XCircle className="w-6 h-6" />}
            variant="error"
          />
          <SuperAdminStats
            title="Avertissements"
            value={stats.warningCount}
            icon={<AlertTriangle className="w-6 h-6" />}
            variant="warning"
          />
          <SuperAdminStats
            title="Informations"
            value={stats.infoCount.toLocaleString()}
            icon={<Info className="w-6 h-6" />}
            variant="default"
          />
          <SuperAdminStats
            title="Debug"
            value={stats.debugCount.toLocaleString()}
            icon={<Activity className="w-6 h-6" />}
            variant="success"
          />
        </div>
      )}

      {/* Filtres */}
      <SuperAdminCard>
        <div className="p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <SuperAdminInput
                  type="text"
                  placeholder="Rechercher dans les logs..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
              
              <select
                value={levelFilter}
                onChange={(e) => setLevelFilter(e.target.value as any)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">Tous les niveaux</option>
                <option value="error">Erreurs</option>
                <option value="warning">Avertissements</option>
                <option value="info">Informations</option>
                <option value="debug">Debug</option>
              </select>
              
              <select
                value={serviceFilter}
                onChange={(e) => setServiceFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">Tous les services</option>
                <option value="API Gateway">API Gateway</option>
                <option value="Auth Service">Auth Service</option>
                <option value="Student Management">Student Management</option>
                <option value="File Storage">File Storage</option>
                <option value="Email Service">Email Service</option>
                <option value="Backup Service">Backup Service</option>
                <option value="Payment Service">Payment Service</option>
              </select>
              
              <select
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value as any)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="today">Aujourd'hui</option>
                <option value="week">Cette semaine</option>
                <option value="month">Ce mois</option>
                <option value="all">Toutes les dates</option>
              </select>
            </div>
            
            <div className="text-sm text-gray-600">
              {filteredLogs.length} log(s) affiché(s)
            </div>
          </div>
        </div>
      </SuperAdminCard>

      {/* Liste des logs */}
      <SuperAdminCard>
        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {filteredLogs.map((log) => (
            <div key={log.id} className="p-6 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4 flex-1">
                  <div className="flex items-center space-x-2">
                    {getLevelIcon(log.level)}
                    {getServiceIcon(log.service)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-3 mb-2">
                      {getLevelBadge(log.level)}
                      <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                        {log.service}
                      </span>
                      <span className="text-sm text-gray-500">
                        {formatTimeAgo(log.timestamp)}
                      </span>
                    </div>
                    
                    <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-1">
                      {log.message}
                    </h3>
                    
                    {log.details && (
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                        {log.details}
                      </p>
                    )}
                    
                    <div className="flex items-center space-x-4 text-xs text-gray-500">
                      <div className="flex items-center">
                        <Clock className="w-5 h-5 mr-1" />
                        {formatDateTime(log.timestamp)}
                      </div>
                      {log.userId && (
                        <div className="flex items-center">
                          <User className="w-5 h-5 mr-1" />
                          {log.userId}
                        </div>
                      )}
                      {log.ip && (
                        <div className="flex items-center">
                          <Server className="w-5 h-5 mr-1" />
                          {log.ip}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2 ml-4">
                  <SuperAdminButton
                    variant="outline"
                    size="sm"
                    icon={Eye}
                    onClick={() => setSelectedLog(log)}
                  >
                    Détails
                  </SuperAdminButton>
                </div>
              </div>
            </div>
          ))}
          
          {filteredLogs.length === 0 && (
            <div className="text-center py-12">
              <FileText className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">Aucun log trouvé</h3>
              <p className="mt-1 text-sm text-gray-500">
                Aucun log ne correspond à vos critères de recherche.
              </p>
            </div>
          )}
        </div>
      </SuperAdminCard>

      {/* Modal détails du log */}
      {selectedLog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-900 rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Détails du Log
                </h2>
                <SuperAdminButton
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedLog(null)}
                >
                  Fermer
                </SuperAdminButton>
              </div>
              
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Niveau
                    </label>
                    {getLevelBadge(selectedLog.level)}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Service
                    </label>
                    <p className="text-sm text-gray-900 dark:text-white">{selectedLog.service}</p>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Horodatage
                  </label>
                  <p className="text-sm text-gray-900 dark:text-white">{formatDateTime(selectedLog.timestamp)}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Message
                  </label>
                  <p className="text-sm text-gray-900 dark:text-white">{selectedLog.message}</p>
                </div>
                
                {selectedLog.details && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Détails
                    </label>
                    <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded text-sm text-gray-900 dark:text-white font-mono">
                      {selectedLog.details}
                    </div>
                  </div>
                )}
                
                {selectedLog.userId && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Utilisateur
                    </label>
                    <p className="text-sm text-gray-900 dark:text-white">{selectedLog.userId}</p>
                  </div>
                )}
                
                {selectedLog.ip && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Adresse IP
                    </label>
                    <p className="text-sm text-gray-900 dark:text-white">{selectedLog.ip}</p>
                  </div>
                )}
                
                {selectedLog.userAgent && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      User Agent
                    </label>
                    <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded text-sm text-gray-900 dark:text-white font-mono break-all">
                      {selectedLog.userAgent}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SystemLogs;
