import React, { useState } from 'react';
import { 
  SuperAdminCard, 
  SuperAdminButton, 
  SuperAdminBadge,
  SuperAdminAlert 
} from '../../components/ui/superadmin';
import { Bell, Send, Edit, Trash2, Eye, Calendar, Users, AlertCircle } from 'lucide-react';

interface MaintenanceNotification {
  id: string;
  title: string;
  message: string;
  type: 'maintenance' | 'update' | 'outage' | 'info';
  status: 'draft' | 'scheduled' | 'sent' | 'cancelled';
  scheduledAt?: string;
  sentAt?: string;
  targetAudience: 'all' | 'admins' | 'schools' | 'specific';
  affectedServices: string[];
  estimatedDuration?: string;
  createdAt: string;
}

const MaintenanceNotifications: React.FC = () => {
  const [notifications] = useState<MaintenanceNotification[]>([
    {
      id: '1',
      title: 'Maintenance programmée - Base de données',
      message: 'Une maintenance de la base de données est prévue ce dimanche de 02:00 à 04:00. Les services seront temporairement indisponibles.',
      type: 'maintenance',
      status: 'scheduled',
      scheduledAt: '2025-09-14 01:30:00',
      targetAudience: 'all',
      affectedServices: ['Base de données', 'API', 'Interface web'],
      estimatedDuration: '2 heures',
      createdAt: '2025-09-08 10:00:00'
    },
    {
      id: '2',
      title: 'Mise à jour système v2.1.0',
      message: 'Nouvelle version disponible avec améliorations de performance et corrections de bugs.',
      type: 'update',
      status: 'sent',
      sentAt: '2025-09-07 09:00:00',
      targetAudience: 'admins',
      affectedServices: ['Interface admin'],
      createdAt: '2025-09-07 08:30:00'
    },
    {
      id: '3',
      title: 'Incident résolu - Service de notifications',
      message: 'Le problème affectant les notifications push a été résolu. Tous les services fonctionnent normalement.',
      type: 'info',
      status: 'sent',
      sentAt: '2025-09-06 16:45:00',
      targetAudience: 'all',
      affectedServices: ['Notifications'],
      createdAt: '2025-09-06 16:30:00'
    }
  ]);

  const [showCreateModal, setShowCreateModal] = useState(false);

  const getStatusBadge = (status: MaintenanceNotification['status']) => {
    switch (status) {
      case 'draft':
        return <SuperAdminBadge variant="default">Brouillon</SuperAdminBadge>;
      case 'scheduled':
        return <SuperAdminBadge variant="warning">Programmée</SuperAdminBadge>;
      case 'sent':
        return <SuperAdminBadge variant="success">Envoyée</SuperAdminBadge>;
      case 'cancelled':
        return <SuperAdminBadge variant="error">Annulée</SuperAdminBadge>;
      default:
        return <SuperAdminBadge variant="default">Inconnue</SuperAdminBadge>;
    }
  };

  const getTypeIcon = (type: MaintenanceNotification['type']) => {
    switch (type) {
      case 'maintenance':
        return <AlertCircle className="w-5 h-5 text-orange-500" />;
      case 'update':
        return <Bell className="w-5 h-5 text-blue-500" />;
      case 'outage':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      case 'info':
        return <Bell className="w-5 h-5 text-green-500" />;
      default:
        return <Bell className="w-5 h-5 text-gray-500" />;
    }
  };

  const getAudienceText = (audience: MaintenanceNotification['targetAudience']) => {
    switch (audience) {
      case 'all':
        return 'Tous les utilisateurs';
      case 'admins':
        return 'Administrateurs uniquement';
      case 'schools':
        return 'Écoles uniquement';
      case 'specific':
        return 'Audience spécifique';
      default:
        return 'Non défini';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Notifications de Maintenance</h1>
          <p className="text-gray-600 mt-2">Gérez les communications système et notifications de maintenance</p>
        </div>
        <SuperAdminButton 
          variant="primary" 
          icon={Send}
          onClick={() => setShowCreateModal(true)}
        >
          Nouvelle Notification
        </SuperAdminButton>
      </div>

      {/* Statistiques rapides */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <SuperAdminCard>
          <div className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">3</div>
            <div className="text-sm text-gray-600">Notifications actives</div>
          </div>
        </SuperAdminCard>
        <SuperAdminCard>
          <div className="p-4 text-center">
            <div className="text-2xl font-bold text-orange-600">1</div>
            <div className="text-sm text-gray-600">Maintenance programmée</div>
          </div>
        </SuperAdminCard>
        <SuperAdminCard>
          <div className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">2</div>
            <div className="text-sm text-gray-600">Envoyées cette semaine</div>
          </div>
        </SuperAdminCard>
        <SuperAdminCard>
          <div className="p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">95%</div>
            <div className="text-sm text-gray-600">Taux de livraison</div>
          </div>
        </SuperAdminCard>
      </div>

      {/* Prochaine maintenance */}
      <SuperAdminAlert variant="warning" icon={AlertCircle}>
        <strong>Prochaine maintenance programmée</strong>
        <p>Maintenance de la base de données prévue le 14 septembre 2025 de 02:00 à 04:00</p>
        <div className="mt-2">
          <SuperAdminButton variant="outline" size="sm">
            Voir les détails
          </SuperAdminButton>
        </div>
      </SuperAdminAlert>

      {/* Liste des notifications */}
      <SuperAdminCard>
        <div className="p-6">
          <h2 className="text-xl font-semibold mb-4">Historique des Notifications</h2>
          <div className="space-y-4">
            {notifications.map((notification) => (
              <div key={notification.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    {getTypeIcon(notification.type)}
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="font-medium text-gray-900">{notification.title}</h3>
                        {getStatusBadge(notification.status)}
                      </div>
                      <p className="text-sm text-gray-600 mb-3">{notification.message}</p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-gray-500">
                        <div className="flex items-center">
                          <Users className="w-3 h-3 mr-1" />
                          {getAudienceText(notification.targetAudience)}
                        </div>
                        {notification.scheduledAt && (
                          <div className="flex items-center">
                            <Calendar className="w-3 h-3 mr-1" />
                            Programmée: {notification.scheduledAt}
                          </div>
                        )}
                        {notification.estimatedDuration && (
                          <div className="flex items-center">
                            <AlertCircle className="w-3 h-3 mr-1" />
                            Durée: {notification.estimatedDuration}
                          </div>
                        )}
                      </div>

                      {notification.affectedServices.length > 0 && (
                        <div className="mt-2">
                          <span className="text-xs text-gray-500">Services affectés: </span>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {notification.affectedServices.map((service, index) => (
                              <span key={index} className="inline-block bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                                {service}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2 ml-4">
                    <SuperAdminButton variant="outline" size="sm" icon={Eye}>
                      Voir
                    </SuperAdminButton>
                    {notification.status === 'draft' && (
                      <>
                        <SuperAdminButton variant="outline" size="sm" icon={Edit}>
                          Modifier
                        </SuperAdminButton>
                        <SuperAdminButton variant="outline" size="sm" icon={Send}>
                          Envoyer
                        </SuperAdminButton>
                      </>
                    )}
                    {notification.status === 'scheduled' && (
                      <SuperAdminButton variant="outline" size="sm" icon={Trash2}>
                        Annuler
                      </SuperAdminButton>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SuperAdminCard>

      {/* Templates de notification */}
      <SuperAdminCard>
        <div className="p-6">
          <h2 className="text-xl font-semibold mb-4">Templates de Notification</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 cursor-pointer transition-colors">
              <h3 className="font-medium text-gray-900 mb-2">Maintenance programmée</h3>
              <p className="text-sm text-gray-600 mb-3">Template pour les maintenances planifiées</p>
              <SuperAdminButton variant="outline" size="sm">
                Utiliser ce template
              </SuperAdminButton>
            </div>
            <div className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 cursor-pointer transition-colors">
              <h3 className="font-medium text-gray-900 mb-2">Mise à jour système</h3>
              <p className="text-sm text-gray-600 mb-3">Template pour les mises à jour</p>
              <SuperAdminButton variant="outline" size="sm">
                Utiliser ce template
              </SuperAdminButton>
            </div>
            <div className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 cursor-pointer transition-colors">
              <h3 className="font-medium text-gray-900 mb-2">Incident résolu</h3>
              <p className="text-sm text-gray-600 mb-3">Template pour les résolutions d'incidents</p>
              <SuperAdminButton variant="outline" size="sm">
                Utiliser ce template
              </SuperAdminButton>
            </div>
          </div>
        </div>
      </SuperAdminCard>
    </div>
  );
};

export default MaintenanceNotifications;
