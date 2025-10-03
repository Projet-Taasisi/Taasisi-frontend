import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Plus, 
  Edit, 
  Trash2, 
  Eye,
  Calendar,
  Clock,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Settings,
  User,
  MapPin
} from 'lucide-react';
import { useAdminEcoleAuth } from '../../../hooks/admin-ecole/useAdminEcoleAuth';

// Types pour la maintenance
interface MaintenanceRequest {
  id: string;
  equipmentId: string;
  equipmentName: string;
  type: 'preventive' | 'corrective' | 'emergency';
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  description: string;
  requestedBy: string;
  assignedTo?: string;
  requestDate: string;
  scheduledDate?: string;
  completedDate?: string;
  estimatedCost?: number;
  actualCost?: number;
  location: string;
  notes?: string;
}

const Maintenance: React.FC = () => {
  const { user } = useAdminEcoleAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');

  // Données mockées pour la démonstration
  const mockMaintenanceRequests: MaintenanceRequest[] = [
    {
      id: '1',
      equipmentId: 'EQ001',
      equipmentName: 'Projecteur Salle A101',
      type: 'corrective',
      status: 'pending',
      priority: 'high',
      description: 'Le projecteur ne s\'allume plus',
      requestedBy: 'Prof. Martin',
      requestDate: '2024-01-15',
      scheduledDate: '2024-01-18',
      estimatedCost: 150,
      location: 'Salle A101'
    },
    {
      id: '2',
      equipmentId: 'EQ015',
      equipmentName: 'Ordinateur Bureau Direction',
      type: 'preventive',
      status: 'in_progress',
      priority: 'medium',
      description: 'Maintenance préventive trimestrielle',
      requestedBy: 'Service IT',
      assignedTo: 'Tech. Dubois',
      requestDate: '2024-01-10',
      scheduledDate: '2024-01-16',
      estimatedCost: 50,
      location: 'Bureau Direction'
    },
    {
      id: '3',
      equipmentId: 'EQ008',
      equipmentName: 'Tableau Interactif B205',
      type: 'emergency',
      status: 'completed',
      priority: 'urgent',
      description: 'Écran fissuré suite à un impact',
      requestedBy: 'Prof. Leclerc',
      assignedTo: 'Tech. Bernard',
      requestDate: '2024-01-12',
      scheduledDate: '2024-01-13',
      completedDate: '2024-01-14',
      estimatedCost: 800,
      actualCost: 750,
      location: 'Salle B205'
    },
    {
      id: '4',
      equipmentId: 'EQ022',
      equipmentName: 'Imprimante Secrétariat',
      type: 'corrective',
      status: 'cancelled',
      priority: 'low',
      description: 'Bourrage papier récurrent',
      requestedBy: 'Secrétaire',
      requestDate: '2024-01-08',
      location: 'Secrétariat',
      notes: 'Remplacée par un nouveau modèle'
    }
  ];

  // Filtrage des demandes
  const filteredRequests = mockMaintenanceRequests.filter(request => {
    const matchesSearch = request.equipmentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || request.status === statusFilter;
    const matchesType = typeFilter === 'all' || request.type === typeFilter;
    const matchesPriority = priorityFilter === 'all' || request.priority === priorityFilter;
    
    return matchesSearch && matchesStatus && matchesType && matchesPriority;
  });

  // Fonctions de gestion (placeholders)
  const handleAddRequest = () => {
    alert('Fonctionnalité à implémenter : Ajouter une demande de maintenance');
  };

  const handleEditRequest = (id: string) => {
    alert(`Fonctionnalité à implémenter : Modifier la demande ${id}`);
  };

  const handleDeleteRequest = (id: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette demande de maintenance ?')) {
      alert(`Fonctionnalité à implémenter : Supprimer la demande ${id}`);
    }
  };

  const handleViewRequest = (id: string) => {
    alert(`Fonctionnalité à implémenter : Voir les détails de la demande ${id}`);
  };

  // Fonctions utilitaires pour les badges
  const getStatusBadge = (status: MaintenanceRequest['status']) => {
    const statusConfig = {
      pending: { color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300', icon: Clock },
      in_progress: { color: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300', icon: Settings },
      completed: { color: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300', icon: CheckCircle },
      cancelled: { color: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300', icon: XCircle }
    };

    const config = statusConfig[status];
    const Icon = config.icon;

    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
        <Icon className="w-3 h-3 mr-1" />
        {status === 'pending' && 'En attente'}
        {status === 'in_progress' && 'En cours'}
        {status === 'completed' && 'Terminé'}
        {status === 'cancelled' && 'Annulé'}
      </span>
    );
  };

  const getTypeBadge = (type: MaintenanceRequest['type']) => {
    const typeConfig = {
      preventive: { color: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300' },
      corrective: { color: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300' },
      emergency: { color: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300' }
    };

    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${typeConfig[type].color}`}>
        {type === 'preventive' && 'Préventive'}
        {type === 'corrective' && 'Corrective'}
        {type === 'emergency' && 'Urgence'}
      </span>
    );
  };

  const getPriorityBadge = (priority: MaintenanceRequest['priority']) => {
    const priorityConfig = {
      low: { color: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300' },
      medium: { color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300' },
      high: { color: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300' },
      urgent: { color: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300' }
    };

    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${priorityConfig[priority].color}`}>
        {priority === 'urgent' && <AlertTriangle className="w-3 h-3 mr-1" />}
        {priority === 'low' && 'Faible'}
        {priority === 'medium' && 'Moyenne'}
        {priority === 'high' && 'Élevée'}
        {priority === 'urgent' && 'Urgente'}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Maintenance des Équipements
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Gestion des demandes de maintenance et réparations
          </p>
        </div>
        
        <button
          onClick={handleAddRequest}
          className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
        >
          <Plus className="w-5 h-5 mr-2" />
          Nouvelle Demande
        </button>
      </div>

      {/* Statistiques rapides */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center">
            <div className="p-2 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg">
              <Clock className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">En attente</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {mockMaintenanceRequests.filter(r => r.status === 'pending').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
              <Settings className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">En cours</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {mockMaintenanceRequests.filter(r => r.status === 'in_progress').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center">
            <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Urgentes</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {mockMaintenanceRequests.filter(r => r.priority === 'urgent').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
              <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Terminées</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {mockMaintenanceRequests.filter(r => r.status === 'completed').length}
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
                placeholder="Rechercher par équipement, description ou lieu..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          >
            <option value="all">Tous les statuts</option>
            <option value="pending">En attente</option>
            <option value="in_progress">En cours</option>
            <option value="completed">Terminé</option>
            <option value="cancelled">Annulé</option>
          </select>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          >
            <option value="all">Tous les types</option>
            <option value="preventive">Préventive</option>
            <option value="corrective">Corrective</option>
            <option value="emergency">Urgence</option>
          </select>

          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          >
            <option value="all">Toutes les priorités</option>
            <option value="low">Faible</option>
            <option value="medium">Moyenne</option>
            <option value="high">Élevée</option>
            <option value="urgent">Urgente</option>
          </select>
        </div>
      </div>

      {/* Liste des demandes de maintenance */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-900">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Équipement
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Priorité
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Demandeur
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Coût
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {filteredRequests.map((request) => (
                <tr key={request.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900 dark:text-white">
                        {request.equipmentName}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400 flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        {request.location}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getTypeBadge(request.type)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(request.status)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getPriorityBadge(request.priority)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <User className="w-4 h-4 mr-2 text-gray-400" />
                      <span className="text-sm text-gray-900 dark:text-white">
                        {request.requestedBy}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 dark:text-white flex items-center">
                      <Calendar className="w-4 h-4 mr-1 text-gray-400" />
                      {new Date(request.requestDate).toLocaleDateString('fr-FR')}
                    </div>
                    {request.scheduledDate && (
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        Prévu: {new Date(request.scheduledDate).toLocaleDateString('fr-FR')}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 dark:text-white">
                      {request.actualCost ? `${request.actualCost}€` : 
                       request.estimatedCost ? `~${request.estimatedCost}€` : '-'}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end space-x-2">
                      <button
                        onClick={() => handleViewRequest(request.id)}
                        className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                        title="Voir les détails"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleEditRequest(request.id)}
                        className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300"
                        title="Modifier"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteRequest(request.id)}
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

        {filteredRequests.length === 0 && (
          <div className="text-center py-12">
            <Settings className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">
              Aucune demande de maintenance
            </h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Aucune demande ne correspond aux critères de recherche.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Maintenance;
