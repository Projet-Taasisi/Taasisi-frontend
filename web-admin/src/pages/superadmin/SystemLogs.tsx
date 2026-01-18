import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Search, 
  Download, 
  Eye, 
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
} from '../../components/ui/SuperAdmin';
import MonitoringService from '../../services/MonitoringService';
import type { LogEntry, LogStats, LogFilters } from '../../types/monitoring';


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

    // Connexion WebSocket pour les logs en temps réel
    console.log("Activation du streaming de logs en temps réel...");
    const socket = MonitoringService.connectLogsLive((newLog) => {
      setLogs(prevLogs => [newLog, ...prevLogs].slice(0, 500)); // Garder 500 max
      
      // Mise à jour simplifiée des stats
      setStats(prev => {
        if (!prev) return null;
        return {
          ...prev,
          totalLogs: prev.totalLogs + 1,
          last24Hours: prev.last24Hours + 1,
          errorCount: newLog.level === 'error' ? prev.errorCount + 1 : prev.errorCount,
          warningCount: newLog.level === 'warning' ? prev.warningCount + 1 : prev.warningCount,
          infoCount: newLog.level === 'info' ? prev.infoCount + 1 : prev.infoCount,
          debugCount: newLog.level === 'debug' ? prev.debugCount + 1 : prev.debugCount,
        };
      });
    });

    return () => {
      if (socket.readyState === WebSocket.OPEN || socket.readyState === WebSocket.CONNECTING) {
        socket.close();
      }
    };
  }, [levelFilter, serviceFilter, dateFilter]);

  const fetchLogs = async (isSilent = false) => {
    if (!isSilent) setLoading(true);
    
    try {
      // Construire les filtres pour l'API
      const filters: LogFilters = {
        level: levelFilter,
        service: serviceFilter,
        search: searchTerm || undefined,
      };

      // Calculer les dates selon le filtre
      if (dateFilter === 'today') {
        filters.dateFrom = new Date().toISOString().split('T')[0];
      } else if (dateFilter === 'week') {
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);
        filters.dateFrom = weekAgo.toISOString().split('T')[0];
      } else if (dateFilter === 'month') {
        const monthAgo = new Date();
        monthAgo.setMonth(monthAgo.getMonth() - 1);
        filters.dateFrom = monthAgo.toISOString().split('T')[0];
      }

      // Appel API réel via MonitoringService
      const data = await MonitoringService.getLogs(filters);
      
      setStats(data?.stats || null);
      setLogs(data?.logs || []);
    } catch (error) {
      console.error("Erreur lors de la récupération des logs:", error);
      // En cas d'erreur, on garde les données précédentes ou on vide
      setLogs([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchLogs(true); // Rafraîchissement silencieux
  };

  const filteredLogs = (logs || []).filter(log => {
    if (!log) return false;
    const matchesSearch = 
      (log.message || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (log.service || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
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
    if (!service) return <Activity className="w-5 h-5" />;
    const s = service.toLowerCase();
    if (s.includes('gateway') || s.includes('api')) return <Server className="w-5 h-5" />;
    if (s.includes('auth')) return <Shield className="w-5 h-5" />;
    if (s.includes('school') || s.includes('student')) return <User className="w-5 h-5" />;
    if (s.includes('reporting')) return <FileText className="w-5 h-5" />;
    if (s.includes('grading')) return <CheckCircle className="w-5 h-5" />;
    if (s.includes('attendance')) return <Clock className="w-5 h-5" />;
    if (s.includes('schedule')) return <Database className="w-5 h-5" />;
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
      ['Date', 'Niveau', 'Service', 'Message', 'Détails', 'Utilisateur', 'IP'],
      ...data.map(row => [
        row.timestamp,
        row.level.toUpperCase(),
        row.service,
        row.message.replace(/,/g, ';'), // Éviter les problèmes de délimiteur
        (row.details || '').replace(/,/g, ';'),
        row.userId || 'Système',
        row.ip || '-'
      ])
    ].map(row => row.join(',')).join('\n');
    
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
            icon={ FileText }
            variant="default"
          />
          <SuperAdminStats
            title="Erreurs"
            value={stats.errorCount}
            icon={ XCircle }
            variant="error"
          />
          <SuperAdminStats
            title="Avertissements"
            value={stats.warningCount}
            icon={ AlertTriangle }
            variant="warning"
          />
          <SuperAdminStats
            title="Informations"
            value={stats.infoCount.toLocaleString()}
            icon={ Info }
            variant="default"
          />
          <SuperAdminStats
            title="Debug"
            value={stats.debugCount.toLocaleString()}
            icon={ Activity }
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
                onChange={(e) => setLevelFilter(e.target.value as LogEntry['level'] | 'all')}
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
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:border-gray-700 dark:text-white"
              >
                <option value="all">Tous les services</option>
                <option value="gateway">API Gateway</option>
                <option value="auth-service">Service d'Authentification</option>
                <option value="school-service">Service Scolaire</option>
                <option value="reporting-service">Service de Rapports</option>
                <option value="grading-service">Service de Notes</option>
                <option value="attendance-service">Service de Présences</option>
                <option value="schedule-service">Service d'Emploi du Temps</option>
              </select>
              
              <select
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value as 'today' | 'week' | 'month' | 'all')}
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
