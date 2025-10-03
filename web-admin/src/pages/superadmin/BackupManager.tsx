import React, { useState } from 'react';
import { 
  SuperAdminCard, 
  SuperAdminButton, 
  SuperAdminBadge,
  SuperAdminAlert 
} from '../../components/ui/superadmin';
import { Download, Upload, Database, Clock, AlertTriangle, CheckCircle } from 'lucide-react';

interface BackupItem {
  id: string;
  name: string;
  type: 'full' | 'incremental' | 'database';
  size: string;
  createdAt: string;
  status: 'completed' | 'in_progress' | 'failed';
  description: string;
}

const BackupManager: React.FC = () => {
  const [backups] = useState<BackupItem[]>([
    {
      id: '1',
      name: 'Sauvegarde complète - Septembre 2025',
      type: 'full',
      size: '2.4 GB',
      createdAt: '2025-09-08 02:00:00',
      status: 'completed',
      description: 'Sauvegarde complète de toutes les données système'
    },
    {
      id: '2',
      name: 'Sauvegarde base de données',
      type: 'database',
      size: '856 MB',
      createdAt: '2025-09-08 14:30:00',
      status: 'completed',
      description: 'Sauvegarde des données de toutes les écoles'
    },
    {
      id: '3',
      name: 'Sauvegarde incrémentale',
      type: 'incremental',
      size: '124 MB',
      createdAt: '2025-09-09 06:00:00',
      status: 'in_progress',
      description: 'Sauvegarde des modifications récentes'
    }
  ]);

  const [isCreatingBackup, setIsCreatingBackup] = useState(false);

  const getStatusBadge = (status: BackupItem['status']) => {
    switch (status) {
      case 'completed':
        return <SuperAdminBadge variant="success">Terminée</SuperAdminBadge>;
      case 'in_progress':
        return <SuperAdminBadge variant="warning">En cours</SuperAdminBadge>;
      case 'failed':
        return <SuperAdminBadge variant="error">Échec</SuperAdminBadge>;
      default:
        return <SuperAdminBadge variant="default">Inconnue</SuperAdminBadge>;
    }
  };

  const getTypeIcon = (type: BackupItem['type']) => {
    switch (type) {
      case 'full':
        return <Database className="w-5 h-5 text-blue-500" />;
      case 'database':
        return <Database className="w-5 h-5 text-green-500" />;
      case 'incremental':
        return <Clock className="w-5 h-5 text-orange-500" />;
      default:
        return <Database className="w-5 h-5 text-gray-500" />;
    }
  };

  const handleCreateBackup = () => {
    setIsCreatingBackup(true);
    // Simulation de création de sauvegarde
    setTimeout(() => {
      setIsCreatingBackup(false);
    }, 3000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gestionnaire de Sauvegardes</h1>
          <p className="text-gray-600 mt-2">Gérez les sauvegardes système et restaurations</p>
        </div>
        <div className="flex space-x-3">
          <SuperAdminButton 
            variant="outline" 
            icon={Upload}
            onClick={() => {}}
          >
            Restaurer
          </SuperAdminButton>
          <SuperAdminButton 
            variant="primary" 
            icon={Download}
            onClick={handleCreateBackup}
            loading={isCreatingBackup}
          >
            Nouvelle Sauvegarde
          </SuperAdminButton>
        </div>
      </div>

      {/* Alertes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <SuperAdminAlert variant="success" icon={CheckCircle}>
          <strong>Dernière sauvegarde réussie</strong>
          <p>Sauvegarde complète effectuée le 8 septembre 2025 à 02:00</p>
        </SuperAdminAlert>
        <SuperAdminAlert variant="warning" icon={AlertTriangle}>
          <strong>Prochaine sauvegarde programmée</strong>
          <p>Sauvegarde automatique prévue dans 18 heures</p>
        </SuperAdminAlert>
      </div>

      {/* Configuration de sauvegarde */}
      <SuperAdminCard>
        <div className="p-6">
          <h2 className="text-xl font-semibold mb-4">Configuration des Sauvegardes</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Fréquence automatique
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>Quotidienne</option>
                <option>Hebdomadaire</option>
                <option>Mensuelle</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Heure de sauvegarde
              </label>
              <input 
                type="time" 
                defaultValue="02:00"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Rétention (jours)
              </label>
              <input 
                type="number" 
                defaultValue="30"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <div className="mt-4">
            <SuperAdminButton variant="primary">
              Sauvegarder Configuration
            </SuperAdminButton>
          </div>
        </div>
      </SuperAdminCard>

      {/* Liste des sauvegardes */}
      <SuperAdminCard>
        <div className="p-6">
          <h2 className="text-xl font-semibold mb-4">Historique des Sauvegardes</h2>
          <div className="space-y-4">
            {backups.map((backup) => (
              <div key={backup.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    {getTypeIcon(backup.type)}
                    <div>
                      <h3 className="font-medium text-gray-900">{backup.name}</h3>
                      <p className="text-sm text-gray-600">{backup.description}</p>
                      <div className="flex items-center space-x-4 mt-1">
                        <span className="text-xs text-gray-500">
                          <Clock className="w-3 h-3 inline mr-1" />
                          {backup.createdAt}
                        </span>
                        <span className="text-xs text-gray-500">
                          Taille: {backup.size}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    {getStatusBadge(backup.status)}
                    {backup.status === 'completed' && (
                      <div className="flex space-x-2">
                        <SuperAdminButton variant="outline" size="sm">
                          Télécharger
                        </SuperAdminButton>
                        <SuperAdminButton variant="outline" size="sm">
                          Restaurer
                        </SuperAdminButton>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SuperAdminCard>

      {/* Statistiques de stockage */}
      <SuperAdminCard>
        <div className="p-6">
          <h2 className="text-xl font-semibold mb-4">Utilisation du Stockage</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">3.4 GB</div>
              <div className="text-sm text-gray-600">Total utilisé</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">15</div>
              <div className="text-sm text-gray-600">Sauvegardes</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">30 jours</div>
              <div className="text-sm text-gray-600">Rétention</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">98%</div>
              <div className="text-sm text-gray-600">Taux de succès</div>
            </div>
          </div>
        </div>
      </SuperAdminCard>
    </div>
  );
};

export default BackupManager;
