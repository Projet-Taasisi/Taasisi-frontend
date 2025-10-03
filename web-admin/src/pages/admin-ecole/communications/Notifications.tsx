import React, { useState } from 'react';
import { 
  Bell, 
  Plus, 
  Edit, 
  Trash2, 
  Eye,
  Send,
  Users,
  Calendar,
  AlertTriangle,
  Info,
  CheckCircle,
  XCircle,
  Search,
  Filter
} from 'lucide-react';
import { useAdminEcoleAuth } from '../../../hooks/admin-ecole/useAdminEcoleAuth';

interface Notification {
  id: string;
  titre: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'error';
  priorite: 'low' | 'medium' | 'high' | 'urgent';
  destinataires: 'tous' | 'enseignants' | 'parents' | 'eleves' | 'administration' | 'personnalise';
  statut: 'brouillon' | 'programme' | 'envoye' | 'archive';
  dateCreation: string;
  dateEnvoi?: string;
  dateProgrammee?: string;
  creePar: string;
  nbDestinataires?: number;
  nbLus?: number;
  canaux: ('app' | 'email' | 'sms')[];
}

const Notifications: React.FC = () => {
  const { user } = useAdminEcoleAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [statutFilter, setStatutFilter] = useState<string>('all');
  const [destinataireFilter, setDestinataireFilter] = useState<string>('all');

  // Données mockées
  const mockNotifications: Notification[] = [
    {
      id: '1',
      titre: 'Réunion parents-professeurs',
      message: 'La réunion parents-professeurs aura lieu le vendredi 26 janvier à 14h00 en salle polyvalente.',
      type: 'info',
      priorite: 'high',
      destinataires: 'parents',
      statut: 'envoye',
      dateCreation: '2024-01-15T10:00:00',
      dateEnvoi: '2024-01-15T14:30:00',
      creePar: 'Direction',
      nbDestinataires: 245,
      nbLus: 198,
      canaux: ['app', 'email', 'sms']
    },
    {
      id: '2',
      titre: 'Changement d\'horaire - Cours de mathématiques',
      message: 'Le cours de mathématiques de 6ème A est reporté de 10h à 11h ce mardi.',
      type: 'warning',
      priorite: 'medium',
      destinataires: 'eleves',
      statut: 'envoye',
      dateCreation: '2024-01-14T08:15:00',
      dateEnvoi: '2024-01-14T08:20:00',
      creePar: 'Prof. Martin',
      nbDestinataires: 28,
      nbLus: 25,
      canaux: ['app', 'email']
    },
    {
      id: '3',
      titre: 'Nouvelle procédure d\'évaluation',
      message: 'Mise en place d\'une nouvelle grille d\'évaluation pour le trimestre prochain.',
      type: 'info',
      priorite: 'medium',
      destinataires: 'enseignants',
      statut: 'programme',
      dateCreation: '2024-01-16T09:00:00',
      dateProgrammee: '2024-01-20T08:00:00',
      creePar: 'Direction Pédagogique',
      nbDestinataires: 45,
      canaux: ['app', 'email']
    },
    {
      id: '4',
      titre: 'Maintenance système informatique',
      message: 'Le système sera indisponible samedi de 2h à 6h pour maintenance.',
      type: 'warning',
      priorite: 'high',
      destinataires: 'tous',
      statut: 'brouillon',
      dateCreation: '2024-01-16T15:30:00',
      creePar: 'Service IT',
      canaux: ['app', 'email']
    },
    {
      id: '5',
      titre: 'Félicitations - Concours national',
      message: 'Nos élèves ont remporté le 1er prix au concours national de sciences !',
      type: 'success',
      priorite: 'high',
      destinataires: 'tous',
      statut: 'archive',
      dateCreation: '2024-01-10T16:00:00',
      dateEnvoi: '2024-01-10T16:05:00',
      creePar: 'Direction',
      nbDestinataires: 520,
      nbLus: 487,
      canaux: ['app', 'email', 'sms']
    }
  ];

  // Filtrage des notifications
  const filteredNotifications = mockNotifications.filter(notification => {
    const matchesSearch = notification.titre.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         notification.message.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'all' || notification.type === typeFilter;
    const matchesStatut = statutFilter === 'all' || notification.statut === statutFilter;
    const matchesDestinataire = destinataireFilter === 'all' || notification.destinataires === destinataireFilter;
    
    return matchesSearch && matchesType && matchesStatut && matchesDestinataire;
  });

  // Statistiques
  const stats = {
    total: mockNotifications.length,
    envoyees: mockNotifications.filter(n => n.statut === 'envoye').length,
    programmees: mockNotifications.filter(n => n.statut === 'programme').length,
    brouillons: mockNotifications.filter(n => n.statut === 'brouillon').length
  };

  // Fonctions de gestion
  const handleAddNotification = () => {
    alert('Fonctionnalité à implémenter : Créer une notification');
  };

  const handleEditNotification = (id: string) => {
    alert(`Fonctionnalité à implémenter : Modifier la notification ${id}`);
  };

  const handleDeleteNotification = (id: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette notification ?')) {
      alert(`Fonctionnalité à implémenter : Supprimer la notification ${id}`);
    }
  };

  const handleViewNotification = (id: string) => {
    alert(`Fonctionnalité à implémenter : Voir les détails de la notification ${id}`);
  };

  const handleSendNotification = (id: string) => {
    alert(`Fonctionnalité à implémenter : Envoyer la notification ${id}`);
  };

  // Fonctions utilitaires
  const getTypeIcon = (type: Notification['type']) => {
    switch (type) {
      case 'info': return <Info className="w-4 h-4" />;
      case 'warning': return <AlertTriangle className="w-4 h-4" />;
      case 'success': return <CheckCircle className="w-4 h-4" />;
      case 'error': return <XCircle className="w-4 h-4" />;
    }
  };

  const getTypeBadge = (type: Notification['type']) => {
    const typeConfig = {
      info: { color: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300', label: 'Info' },
      warning: { color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300', label: 'Attention' },
      success: { color: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300', label: 'Succès' },
      error: { color: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300', label: 'Erreur' }
    };

    const config = typeConfig[type];
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
        {getTypeIcon(type)}
        <span className="ml-1">{config.label}</span>
      </span>
    );
  };

  const getPrioriteBadge = (priorite: Notification['priorite']) => {
    const prioriteConfig = {
      low: { color: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300', label: 'Faible' },
      medium: { color: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300', label: 'Moyenne' },
      high: { color: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300', label: 'Élevée' },
      urgent: { color: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300', label: 'Urgente' }
    };

    const config = prioriteConfig[priorite];
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
        {priorite === 'urgent' && <AlertTriangle className="w-3 h-3 mr-1" />}
        {config.label}
      </span>
    );
  };

  const getStatutBadge = (statut: Notification['statut']) => {
    const statutConfig = {
      brouillon: { color: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300', label: 'Brouillon' },
      programme: { color: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300', label: 'Programmé' },
      envoye: { color: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300', label: 'Envoyé' },
      archive: { color: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300', label: 'Archivé' }
    };

    const config = statutConfig[statut];
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
        {config.label}
      </span>
    );
  };

  const getDestinataireLabel = (destinataire: string) => {
    const labels = {
      tous: 'Tous',
      enseignants: 'Enseignants',
      parents: 'Parents',
      eleves: 'Élèves',
      administration: 'Administration',
      personnalise: 'Personnalisé'
    };
    return labels[destinataire as keyof typeof labels] || destinataire;
  };

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Gestion des Notifications
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Créer et envoyer des notifications à la communauté scolaire
          </p>
        </div>
        
        <button
          onClick={handleAddNotification}
          className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
        >
          <Plus className="w-5 h-5 mr-2" />
          Nouvelle Notification
        </button>
      </div>

      {/* Statistiques rapides */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
              <Bell className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.total}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
              <Send className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Envoyées</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.envoyees}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center">
            <div className="p-2 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg">
              <Calendar className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Programmées</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.programmees}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center">
            <div className="p-2 bg-gray-100 dark:bg-gray-900/30 rounded-lg">
              <Edit className="w-6 h-6 text-gray-600 dark:text-gray-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Brouillons</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.brouillons}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Filtres et recherche */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="lg:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Rechercher par titre ou contenu..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
          </div>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          >
            <option value="all">Tous les types</option>
            <option value="info">Information</option>
            <option value="warning">Attention</option>
            <option value="success">Succès</option>
            <option value="error">Erreur</option>
          </select>

          <select
            value={statutFilter}
            onChange={(e) => setStatutFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          >
            <option value="all">Tous les statuts</option>
            <option value="brouillon">Brouillon</option>
            <option value="programme">Programmé</option>
            <option value="envoye">Envoyé</option>
            <option value="archive">Archivé</option>
          </select>

          <select
            value={destinataireFilter}
            onChange={(e) => setDestinataireFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          >
            <option value="all">Tous les destinataires</option>
            <option value="tous">Tous</option>
            <option value="enseignants">Enseignants</option>
            <option value="parents">Parents</option>
            <option value="eleves">Élèves</option>
            <option value="administration">Administration</option>
          </select>
        </div>
      </div>

      {/* Liste des notifications */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-900">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Notification
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Priorité
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Destinataires
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {filteredNotifications.map((notification) => (
                <tr key={notification.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm font-medium text-gray-900 dark:text-white">
                        {notification.titre}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400 truncate max-w-xs">
                        {notification.message}
                      </div>
                      <div className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                        Par {notification.creePar}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getTypeBadge(notification.type)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getPrioriteBadge(notification.priorite)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <Users className="w-4 h-4 mr-2 text-gray-400" />
                      <div>
                        <span className="text-sm text-gray-900 dark:text-white">
                          {getDestinataireLabel(notification.destinataires)}
                        </span>
                        {notification.nbDestinataires && (
                          <div className="text-xs text-gray-500 dark:text-gray-400">
                            {notification.nbDestinataires} personnes
                            {notification.nbLus && ` • ${notification.nbLus} lus`}
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatutBadge(notification.statut)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 dark:text-white">
                      {notification.dateEnvoi ? (
                        <div>
                          <div>Envoyé</div>
                          <div className="text-xs text-gray-500">
                            {new Date(notification.dateEnvoi).toLocaleDateString('fr-FR')}
                          </div>
                        </div>
                      ) : notification.dateProgrammee ? (
                        <div>
                          <div>Programmé</div>
                          <div className="text-xs text-gray-500">
                            {new Date(notification.dateProgrammee).toLocaleDateString('fr-FR')}
                          </div>
                        </div>
                      ) : (
                        <div>
                          <div>Créé</div>
                          <div className="text-xs text-gray-500">
                            {new Date(notification.dateCreation).toLocaleDateString('fr-FR')}
                          </div>
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end space-x-2">
                      {notification.statut === 'brouillon' && (
                        <button
                          onClick={() => handleSendNotification(notification.id)}
                          className="text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300"
                          title="Envoyer"
                        >
                          <Send className="w-4 h-4" />
                        </button>
                      )}
                      <button
                        onClick={() => handleViewNotification(notification.id)}
                        className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                        title="Voir les détails"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleEditNotification(notification.id)}
                        className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300"
                        title="Modifier"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteNotification(notification.id)}
                        className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
                        title="Supprimer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredNotifications.length === 0 && (
          <div className="text-center py-12">
            <Bell className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">
              Aucune notification trouvée
            </h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Aucune notification ne correspond aux critères de recherche.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Notifications;
