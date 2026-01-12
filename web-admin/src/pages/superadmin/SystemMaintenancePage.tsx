import React, { useState } from 'react';
import { 
  SuperAdminCard, 
  SuperAdminButton, 
  SuperAdminBadge,
  SuperAdminAlert 
} from '../../components/ui/SuperAdmin';
import { 
  Settings, 
  Power, 
  RefreshCw, 
  Database, 
  HardDrive, 
  Cpu, 
  Activity,
  AlertTriangle,
  CheckCircle,
  Clock,
  Trash2
} from 'lucide-react';

interface MaintenanceTask {
  id: string;
  name: string;
  description: string;
  type: 'cleanup' | 'optimization' | 'backup' | 'restart' | 'update';
  status: 'pending' | 'running' | 'completed' | 'failed';
  lastRun?: string;
  nextRun?: string;
  duration?: string;
  isAutomatic: boolean;
}

const SystemMaintenancePage: React.FC = () => {
  const [maintenanceTasks] = useState<MaintenanceTask[]>([
    {
      id: '1',
      name: 'Nettoyage des logs système',
      description: 'Suppression des anciens fichiers de logs et optimisation de l\'espace disque',
      type: 'cleanup',
      status: 'completed',
      lastRun: '2025-09-09 02:00:00',
      nextRun: '2025-09-16 02:00:00',
      duration: '15 minutes',
      isAutomatic: true
    },
    {
      id: '2',
      name: 'Optimisation base de données',
      description: 'Réindexation et optimisation des tables de la base de données',
      type: 'optimization',
      status: 'pending',
      nextRun: '2025-09-10 03:00:00',
      duration: '45 minutes',
      isAutomatic: true
    },
    {
      id: '3',
      name: 'Sauvegarde système complète',
      description: 'Sauvegarde complète de tous les données et configurations',
      type: 'backup',
      status: 'running',
      lastRun: '2025-09-09 01:00:00',
      duration: '2 heures',
      isAutomatic: true
    },
    {
      id: '4',
      name: 'Redémarrage des services',
      description: 'Redémarrage planifié des services pour libérer la mémoire',
      type: 'restart',
      status: 'pending',
      nextRun: '2025-09-15 04:00:00',
      duration: '10 minutes',
      isAutomatic: false
    }
  ]);

  const [isMaintenanceMode, setIsMaintenanceMode] = useState(false);
  const [systemStats] = useState({
    uptime: '15 jours 8 heures',
    cpuUsage: 23,
    memoryUsage: 67,
    diskUsage: 45,
    activeConnections: 1247
  });

  const getStatusBadge = (status: MaintenanceTask['status']) => {
    switch (status) {
      case 'pending':
        return <SuperAdminBadge variant="warning">En attente</SuperAdminBadge>;
      case 'running':
        return <SuperAdminBadge variant="info">En cours</SuperAdminBadge>;
      case 'completed':
        return <SuperAdminBadge variant="success">Terminée</SuperAdminBadge>;
      case 'failed':
        return <SuperAdminBadge variant="error">Échec</SuperAdminBadge>;
      default:
        return <SuperAdminBadge variant="default">Inconnue</SuperAdminBadge>;
    }
  };

  const getTypeIcon = (type: MaintenanceTask['type']) => {
    switch (type) {
      case 'cleanup':
        return <Trash2 className="w-5 h-5 text-orange-500" />;
      case 'optimization':
        return <Settings className="w-5 h-5 text-blue-500" />;
      case 'backup':
        return <Database className="w-5 h-5 text-green-500" />;
      case 'restart':
        return <RefreshCw className="w-5 h-5 text-purple-500" />;
      case 'update':
        return <Power className="w-5 h-5 text-red-500" />;
      default:
        return <Settings className="w-5 h-5 text-gray-500" />;
    }
  };

  const toggleMaintenanceMode = () => {
    setIsMaintenanceMode(!isMaintenanceMode);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Maintenance Système</h1>
          <p className="text-gray-600 mt-2">Gérez les tâches de maintenance et la santé du système</p>
        </div>
        <div className="flex space-x-3">
          <SuperAdminButton 
            variant={isMaintenanceMode ? "error" : "outline"}
            icon={Power}
            onClick={toggleMaintenanceMode}
          >
            {isMaintenanceMode ? 'Désactiver Maintenance' : 'Mode Maintenance'}
          </SuperAdminButton>
          <SuperAdminButton 
            variant="primary" 
            icon={RefreshCw}
          >
            Exécuter Maintenance
          </SuperAdminButton>
        </div>
      </div>

      {/* Mode maintenance actif */}
      {isMaintenanceMode && (
        <SuperAdminAlert variant="warning" icon={AlertTriangle}>
          <strong>Mode maintenance activé</strong>
          <p>Le système est en mode maintenance. Les utilisateurs voient une page de maintenance.</p>
          <div className="mt-2">
            <SuperAdminButton variant="outline" size="sm" onClick={toggleMaintenanceMode}>
              Désactiver le mode maintenance
            </SuperAdminButton>
          </div>
        </SuperAdminAlert>
      )}

      {/* Statistiques système */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <SuperAdminCard>
          <div className="p-4 text-center">
            <Clock className="w-8 h-8 mx-auto mb-2 text-blue-500" />
            <div className="text-lg font-bold text-gray-900">{systemStats.uptime}</div>
            <div className="text-sm text-gray-600">Uptime</div>
          </div>
        </SuperAdminCard>
        <SuperAdminCard>
          <div className="p-4 text-center">
            <Cpu className="w-8 h-8 mx-auto mb-2 text-green-500" />
            <div className="text-lg font-bold text-gray-900">{systemStats.cpuUsage}%</div>
            <div className="text-sm text-gray-600">CPU</div>
          </div>
        </SuperAdminCard>
        <SuperAdminCard>
          <div className="p-4 text-center">
            <Activity className="w-8 h-8 mx-auto mb-2 text-orange-500" />
            <div className="text-lg font-bold text-gray-900">{systemStats.memoryUsage}%</div>
            <div className="text-sm text-gray-600">Mémoire</div>
          </div>
        </SuperAdminCard>
        <SuperAdminCard>
          <div className="p-4 text-center">
            <HardDrive className="w-8 h-8 mx-auto mb-2 text-purple-500" />
            <div className="text-lg font-bold text-gray-900">{systemStats.diskUsage}%</div>
            <div className="text-sm text-gray-600">Disque</div>
          </div>
        </SuperAdminCard>
        <SuperAdminCard>
          <div className="p-4 text-center">
            <Database className="w-8 h-8 mx-auto mb-2 text-red-500" />
            <div className="text-lg font-bold text-gray-900">{systemStats.activeConnections}</div>
            <div className="text-sm text-gray-600">Connexions</div>
          </div>
        </SuperAdminCard>
      </div>

      {/* Actions rapides */}
      <SuperAdminCard>
        <div className="p-6">
          <h2 className="text-xl font-semibold mb-4">Actions Rapides</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <SuperAdminButton variant="outline" icon={Trash2} className="justify-start">
              Nettoyer les logs
            </SuperAdminButton>
            <SuperAdminButton variant="outline" icon={Database} className="justify-start">
              Optimiser la base
            </SuperAdminButton>
            <SuperAdminButton variant="outline" icon={RefreshCw} className="justify-start">
              Redémarrer services
            </SuperAdminButton>
            <SuperAdminButton variant="outline" icon={HardDrive} className="justify-start">
              Libérer l'espace
            </SuperAdminButton>
            <SuperAdminButton variant="outline" icon={Activity} className="justify-start">
              Vider le cache
            </SuperAdminButton>
            <SuperAdminButton variant="outline" icon={Settings} className="justify-start">
              Réindexer recherche
            </SuperAdminButton>
          </div>
        </div>
      </SuperAdminCard>

      {/* Tâches de maintenance programmées */}
      <SuperAdminCard>
        <div className="p-6">
          <h2 className="text-xl font-semibold mb-4">Tâches de Maintenance Programmées</h2>
          <div className="space-y-4">
            {maintenanceTasks.map((task) => (
              <div key={task.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    {getTypeIcon(task.type)}
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="font-medium text-gray-900">{task.name}</h3>
                        {getStatusBadge(task.status)}
                        {task.isAutomatic && (
                          <SuperAdminBadge variant="info">Automatique</SuperAdminBadge>
                        )}
                      </div>
                      
                      <p className="text-sm text-gray-600 mb-3">{task.description}</p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-gray-500">
                        {task.lastRun && (
                          <div className="flex items-center">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Dernière: {task.lastRun}
                          </div>
                        )}
                        {task.nextRun && (
                          <div className="flex items-center">
                            <Clock className="w-3 h-3 mr-1" />
                            Prochaine: {task.nextRun}
                          </div>
                        )}
                        {task.duration && (
                          <div className="flex items-center">
                            <Activity className="w-3 h-3 mr-1" />
                            Durée: {task.duration}
                          </div>
                        )}
                      </div>

                      {/* Barre de progression pour les tâches en cours */}
                      {task.status === 'running' && (
                        <div className="mt-3">
                          <div className="flex justify-between text-xs text-gray-600 mb-1">
                            <span>Exécution en cours...</span>
                            <span>65%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-blue-600 h-2 rounded-full transition-all duration-300 w-2/3"></div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2 ml-4">
                    {task.status === 'pending' && (
                      <>
                        <SuperAdminButton variant="outline" size="sm">
                          Configurer
                        </SuperAdminButton>
                        <SuperAdminButton variant="primary" size="sm">
                          Exécuter maintenant
                        </SuperAdminButton>
                      </>
                    )}
                    {task.status === 'running' && (
                      <SuperAdminButton variant="error" size="sm">
                        Arrêter
                      </SuperAdminButton>
                    )}
                    {task.status === 'completed' && (
                      <SuperAdminButton variant="outline" size="sm">
                        Voir rapport
                      </SuperAdminButton>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SuperAdminCard>

      {/* Configuration de la maintenance */}
      <SuperAdminCard>
        <div className="p-6">
          <h2 className="text-xl font-semibold mb-4">Configuration de la Maintenance</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Fenêtre de maintenance
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>02:00 - 04:00 (recommandé)</option>
                <option>01:00 - 03:00</option>
                <option>03:00 - 05:00</option>
                <option>00:00 - 02:00</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Notifications
              </label>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input type="checkbox" defaultChecked className="mr-2" />
                  <span className="text-sm">Notifier avant maintenance</span>
                </label>
                <label className="flex items-center">
                  <input type="checkbox" defaultChecked className="mr-2" />
                  <span className="text-sm">Notifier après maintenance</span>
                </label>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Maintenance automatique
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>Activée (recommandé)</option>
                <option>Tâches critiques uniquement</option>
                <option>Désactivée</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Rétention des logs
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>30 jours</option>
                <option>60 jours</option>
                <option>90 jours</option>
                <option>1 an</option>
              </select>
            </div>
          </div>
          <div className="mt-6">
            <SuperAdminButton variant="primary">
              Sauvegarder Configuration
            </SuperAdminButton>
          </div>
        </div>
      </SuperAdminCard>
    </div>
  );
};

export default SystemMaintenancePage;
