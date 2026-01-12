import React, { useState } from 'react';
import { 
  SuperAdminCard, 
  SuperAdminButton, 
  SuperAdminBadge,
  SuperAdminAlert 
} from '../../components/ui/SuperAdmin';
import { Download, Package, RefreshCw, CheckCircle, Clock, AlertTriangle } from 'lucide-react';

interface SystemUpdate {
  id: string;
  version: string;
  title: string;
  description: string;
  type: 'major' | 'minor' | 'patch' | 'security';
  status: 'available' | 'downloading' | 'installing' | 'installed' | 'failed';
  releaseDate: string;
  size: string;
  changelog: string[];
  requiresRestart: boolean;
  downloadProgress?: number;
}

const UpdateManager: React.FC = () => {
  const [updates] = useState<SystemUpdate[]>([
    {
      id: '1',
      version: '2.1.0',
      title: 'Mise à jour majeure - Nouvelles fonctionnalités',
      description: 'Amélioration des performances, nouvelles fonctionnalités de reporting et corrections de sécurité.',
      type: 'major',
      status: 'available',
      releaseDate: '2025-09-10',
      size: '156 MB',
      changelog: [
        'Nouveau système de reporting avancé',
        'Amélioration des performances de 40%',
        'Interface utilisateur redesignée',
        'Corrections de sécurité critiques'
      ],
      requiresRestart: true
    },
    {
      id: '2',
      version: '2.0.3',
      title: 'Correctifs de sécurité',
      description: 'Corrections importantes de sécurité et optimisations.',
      type: 'security',
      status: 'installed',
      releaseDate: '2025-09-05',
      size: '45 MB',
      changelog: [
        'Correction de vulnérabilité XSS',
        'Amélioration de l\'authentification',
        'Optimisation des requêtes base de données'
      ],
      requiresRestart: false
    },
    {
      id: '3',
      version: '2.0.2',
      title: 'Corrections de bugs mineurs',
      description: 'Corrections de bugs et améliorations de stabilité.',
      type: 'patch',
      status: 'installed',
      releaseDate: '2025-08-28',
      size: '23 MB',
      changelog: [
        'Correction du bug d\'affichage des graphiques',
        'Amélioration de la synchronisation',
        'Optimisation mémoire'
      ],
      requiresRestart: false
    }
  ]);

  const [currentVersion] = useState('2.0.3');
  const [isCheckingUpdates, setIsCheckingUpdates] = useState(false);

  const getStatusBadge = (status: SystemUpdate['status']) => {
    switch (status) {
      case 'available':
        return <SuperAdminBadge variant="warning">Disponible</SuperAdminBadge>;
      case 'downloading':
        return <SuperAdminBadge variant="warning">Téléchargement</SuperAdminBadge>;
      case 'installing':
        return <SuperAdminBadge variant="warning">Installation</SuperAdminBadge>;
      case 'installed':
        return <SuperAdminBadge variant="success">Installée</SuperAdminBadge>;
      case 'failed':
        return <SuperAdminBadge variant="error">Échec</SuperAdminBadge>;
      default:
        return <SuperAdminBadge variant="primary">Inconnue</SuperAdminBadge>;
    }
  };

  const getTypeIcon = (type: SystemUpdate['type']) => {
    switch (type) {
      case 'major':
        return <Package className="w-5 h-5 text-blue-500" />;
      case 'minor':
        return <Package className="w-5 h-5 text-green-500" />;
      case 'patch':
        return <Package className="w-5 h-5 text-gray-500" />;
      case 'security':
        return <Package className="w-5 h-5 text-red-500" />;
      default:
        return <Package className="w-5 h-5 text-gray-500" />;
    }
  };

  const getTypeBadge = (type: SystemUpdate['type']) => {
    switch (type) {
      case 'major':
        return <SuperAdminBadge variant="primary">Majeure</SuperAdminBadge>;
      case 'minor':
        return <SuperAdminBadge variant="success">Mineure</SuperAdminBadge>;
      case 'patch':
        return <SuperAdminBadge variant="primary">Correctif</SuperAdminBadge>;
      case 'security':
        return <SuperAdminBadge variant="error">Sécurité</SuperAdminBadge>;
      default:
        return <SuperAdminBadge variant="primary">Inconnue</SuperAdminBadge>;
    }
  };

  const handleCheckUpdates = () => {
    setIsCheckingUpdates(true);
    setTimeout(() => {
      setIsCheckingUpdates(false);
    }, 2000);
  };

  const availableUpdates = updates.filter(update => update.status === 'available');
  const securityUpdates = updates.filter(update => update.type === 'security' && update.status === 'available');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gestionnaire de Mises à Jour</h1>
          <p className="text-gray-600 mt-2">Gérez les mises à jour système et les correctifs de sécurité</p>
        </div>
        <div className="flex space-x-3">
          <SuperAdminButton 
            variant="outline" 
            icon={RefreshCw}
            onClick={handleCheckUpdates}
            loading={isCheckingUpdates}
          >
            Vérifier les mises à jour
          </SuperAdminButton>
          <SuperAdminButton 
            variant="primary" 
            icon={Download}
            disabled={availableUpdates.length === 0}
          >
            Installer toutes les mises à jour
          </SuperAdminButton>
        </div>
      </div>

      {/* Alertes */}
      <div className="space-y-4">
        {securityUpdates.length > 0 && (
          <SuperAdminAlert variant="error" icon={AlertTriangle}>
            <strong>Mises à jour de sécurité disponibles</strong>
            <p>{securityUpdates.length} mise(s) à jour de sécurité critique(s) disponible(s). Installation recommandée immédiatement.</p>
          </SuperAdminAlert>
        )}
        
        {availableUpdates.length > 0 && (
          <SuperAdminAlert variant="info" icon={Package}>
            <strong>{availableUpdates.length} mise(s) à jour disponible(s)</strong>
            <p>De nouvelles mises à jour sont disponibles pour améliorer les performances et la sécurité.</p>
          </SuperAdminAlert>
        )}
      </div>

      {/* Informations système actuelles */}
      <SuperAdminCard>
        <div className="p-6">
          <h2 className="text-xl font-semibold mb-4">Informations Système</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Version actuelle</label>
              <div className="text-lg font-semibold text-blue-600">{currentVersion}</div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Dernière vérification</label>
              <div className="text-sm text-gray-600">Il y a 2 heures</div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Mises à jour automatiques</label>
              <SuperAdminBadge variant="success">Activées</SuperAdminBadge>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Prochaine vérification</label>
              <div className="text-sm text-gray-600">Dans 22 heures</div>
            </div>
          </div>
        </div>
      </SuperAdminCard>

      {/* Liste des mises à jour */}
      <SuperAdminCard>
        <div className="p-6">
          <h2 className="text-xl font-semibold mb-4">Mises à Jour Disponibles et Historique</h2>
          <div className="space-y-4">
            {updates.map((update) => (
              <div key={update.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    {getTypeIcon(update.type)}
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="font-medium text-gray-900">
                          Version {update.version} - {update.title}
                        </h3>
                        {getTypeBadge(update.type)}
                        {getStatusBadge(update.status)}
                      </div>
                      
                      <p className="text-sm text-gray-600 mb-3">{update.description}</p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-gray-500 mb-3">
                        <div className="flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          Publié le {update.releaseDate}
                        </div>
                        <div className="flex items-center">
                          <Download className="w-3 h-3 mr-1" />
                          Taille: {update.size}
                        </div>
                        {update.requiresRestart && (
                          <div className="flex items-center">
                            <RefreshCw className="w-3 h-3 mr-1" />
                            Redémarrage requis
                          </div>
                        )}
                      </div>

                      {/* Changelog */}
                      <div className="mt-3">
                        <h4 className="text-sm font-medium text-gray-700 mb-2">Nouveautés :</h4>
                        <ul className="text-xs text-gray-600 space-y-1">
                          {update.changelog.map((item, index) => (
                            <li key={index} className="flex items-start">
                              <CheckCircle className="w-3 h-3 mr-2 mt-0.5 text-green-500 flex-shrink-0" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Barre de progression pour les téléchargements */}
                      {update.status === 'downloading' && update.downloadProgress && (
                        <div className="mt-3">
                          <div className="flex justify-between text-xs text-gray-600 mb-1">
                            <span>Téléchargement en cours...</span>
                            <span>{update.downloadProgress}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
                              style={{ width: `${update.downloadProgress}%` }}
                            ></div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2 ml-4">
                    {update.status === 'available' && (
                      <>
                        <SuperAdminButton variant="outline" size="sm">
                          Détails
                        </SuperAdminButton>
                        <SuperAdminButton variant="primary" size="sm" icon={Download}>
                          Installer
                        </SuperAdminButton>
                      </>
                    )}
                    {update.status === 'installed' && (
                      <SuperAdminButton variant="outline" size="sm" disabled>
                        Installée
                      </SuperAdminButton>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SuperAdminCard>

      {/* Configuration des mises à jour automatiques */}
      <SuperAdminCard>
        <div className="p-6">
          <h2 className="text-xl font-semibold mb-4">Configuration des Mises à Jour Automatiques</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mises à jour automatiques
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>Activées (recommandé)</option>
                <option>Sécurité uniquement</option>
                <option>Désactivées</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Heure de vérification
              </label>
              <input 
                type="time" 
                defaultValue="03:00"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Notifications
              </label>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input type="checkbox" defaultChecked className="mr-2" />
                  <span className="text-sm">Notifier les mises à jour disponibles</span>
                </label>
                <label className="flex items-center">
                  <input type="checkbox" defaultChecked className="mr-2" />
                  <span className="text-sm">Notifier les installations réussies</span>
                </label>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Fenêtre de maintenance
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>02:00 - 04:00</option>
                <option>01:00 - 03:00</option>
                <option>03:00 - 05:00</option>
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

export default UpdateManager;
