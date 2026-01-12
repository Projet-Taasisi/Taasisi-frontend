import React, { useState } from 'react';
import { 
  Users, 
  MessageSquare, 
  Calendar,
  FileText,
  Phone,
  Mail,
  Search,
  Send,
  Eye,
  Clock,
  CheckCircle
} from 'lucide-react';
import { useAdminEcoleAuth } from '../../../hooks/admin-ecole/useAdminEcoleAuth';

interface Parent {
  id: string;
  lastName: string;
  firstName: string;
  email: string;
  telephone: string;
  enfants: {
    id: string;
    lastName: string;
    firstName: string;
    className: string;
  }[];
  dernierContact: string;
  statut: 'actif' | 'inactif';
  preferenceContact: 'email' | 'sms' | 'appel' | 'app';
}

interface CommunicationParent {
  id: string;
  parentId: string;
  type: 'message' | 'convocation' | 'rapport' | 'evenement';
  sujet: string;
  contenu: string;
  dateEnvoi: string;
  statut: 'envoye' | 'lu' | 'repondu';
  priorite: 'low' | 'medium' | 'high';
  canal: 'email' | 'sms' | 'app' | 'courrier';
  pieceJointe?: string;
}

const Parents: React.FC = () => {
  useAdminEcoleAuth();
  const [activeTab, setActiveTab] = useState<'parents' | 'communications' | 'rapports'>('parents');
  const [searchTerm, setSearchTerm] = useState('');
  const [statutFilter, setStatutFilter] = useState<string>('all');
  const [classeFilter, setClasseFilter] = useState<string>('all');

  // Données mockées
  const mockParents: Parent[] = [
    {
      id: '1',
      lastName: 'Mukendi',
      firstName: 'Marie',
      email: 'marie.mukendi@email.com',
      telephone: '+243 81 234 5678',
      enfants: [
        { id: '1', lastName: 'Mukendi', firstName: 'Jean', className: '6ème A' },
        { id: '2', lastName: 'Mukendi', firstName: 'Grace', className: '4ème B' }
      ],
      dernierContact: '2024-01-15',
      statut: 'actif',
      preferenceContact: 'email'
    },
    {
      id: '2',
      lastName: 'Kabongo',
      firstName: 'Pierre',
      email: 'p.kabongo@email.com',
      telephone: '+243 82 345 6789',
      enfants: [
        { id: '3', lastName: 'Kabongo', firstName: 'Sarah', className: '5ème C' }
      ],
      dernierContact: '2024-01-12',
      statut: 'actif',
      preferenceContact: 'sms'
    },
    {
      id: '3',
      lastName: 'Tshala',
      firstName: 'Claudine',
      email: 'claudine.tshala@email.com',
      telephone: '+243 83 456 7890',
      enfants: [
        { id: '4', lastName: 'Tshala', firstName: 'David', className: '3ème A' }
      ],
      dernierContact: '2024-01-08',
      statut: 'inactif',
      preferenceContact: 'app'
    }
  ];

  const mockCommunications: CommunicationParent[] = [
    {
      id: '1',
      parentId: '1',
      type: 'rapport',
      sujet: 'Bulletin trimestriel - Jean Mukendi',
      contenu: 'Le bulletin trimestriel de votre enfant est disponible.',
      dateEnvoi: '2024-01-15T14:30:00',
      statut: 'lu',
      priorite: 'medium',
      canal: 'email',
      pieceJointe: 'bulletin_jean_t1.pdf'
    },
    {
      id: '2',
      parentId: '2',
      type: 'convocation',
      sujet: 'Convocation - Réunion parents-professeurs',
      contenu: 'Vous êtes convié à la réunion parents-professeurs du 26 janvier.',
      dateEnvoi: '2024-01-14T10:00:00',
      statut: 'envoye',
      priorite: 'high',
      canal: 'sms'
    },
    {
      id: '3',
      parentId: '1',
      type: 'message',
      sujet: 'Absence de Grace Mukendi',
      contenu: 'Votre fille Grace était absente aujourd\'hui. Merci de justifier.',
      dateEnvoi: '2024-01-13T16:45:00',
      statut: 'repondu',
      priorite: 'medium',
      canal: 'app'
    }
  ];

  // Filtrage
  const filteredParents = mockParents.filter(parent => {
    const matchesSearch = parent.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         parent.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         parent.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatut = statutFilter === 'all' || parent.statut === statutFilter;
    const matchesClasse = classeFilter === 'all' || 
                         parent.enfants.some(enfant => enfant.className === classeFilter);
    
    return matchesSearch && matchesStatut && matchesClasse;
  });

  // Statistiques
  const stats = {
    totalParents: mockParents.length,
    parentsActifs: mockParents.filter(p => p.statut === 'actif').length,
    communicationsEnvoyees: mockCommunications.length,
    tauxLecture: Math.round((mockCommunications.filter(c => c.statut === 'lu' || c.statut === 'repondu').length / mockCommunications.length) * 100)
  };

  // Fonctions de gestion
  const handleSendMessage = (parentId: string) => {
    alert(`Fonctionnalité à implémenter : Envoyer un message au parent ${parentId}`);
  };

  const handleViewParent = (parentId: string) => {
    alert(`Fonctionnalité à implémenter : Voir le profil du parent ${parentId}`);
  };

  const handleSendBulkMessage = () => {
    alert('Fonctionnalité à implémenter : Envoyer un message groupé');
  };

  // Fonctions utilitaires
  const getStatutBadge = (statut: Parent['statut']) => {
    const statutConfig = {
      actif: { color: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300', label: 'Actif' },
      inactif: { color: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300', label: 'Inactif' }
    };

    const config = statutConfig[statut];
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
        {config.label}
      </span>
    );
  };

  const getCommunicationStatutBadge = (statut: CommunicationParent['statut']) => {
    const statutConfig = {
      envoye: { color: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300', icon: Clock },
      lu: { color: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300', icon: CheckCircle },
      repondu: { color: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300', icon: MessageSquare }
    };

    const config = statutConfig[statut];
    const Icon = config.icon;

    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
        <Icon className="w-3 h-3 mr-1" />
        {statut === 'envoye' && 'Envoyé'}
        {statut === 'lu' && 'Lu'}
        {statut === 'repondu' && 'Répondu'}
      </span>
    );
  };

  const getTypeIcon = (type: CommunicationParent['type']) => {
    switch (type) {
      case 'message': return <MessageSquare className="w-4 h-4" />;
      case 'convocation': return <Calendar className="w-4 h-4" />;
      case 'rapport': return <FileText className="w-4 h-4" />;
      case 'evenement': return <Calendar className="w-4 h-4" />;
    }
  };

  const getPreferenceIcon = (preference: Parent['preferenceContact']) => {
    switch (preference) {
      case 'email': return <Mail className="w-4 h-4" />;
      case 'sms': return <MessageSquare className="w-4 h-4" />;
      case 'appel': return <Phone className="w-4 h-4" />;
      case 'app': return <Users className="w-4 h-4" />;
    }
  };

  const renderParents = () => (
    <div className="space-y-6">
      {/* Filtres */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Rechercher un parent..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
          </div>

          <select
            value={statutFilter}
            onChange={(e) => setStatutFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          >
            <option value="all">Tous les statuts</option>
            <option value="actif">Actifs</option>
            <option value="inactif">Inactifs</option>
          </select>

          <select
            value={classeFilter}
            onChange={(e) => setClasseFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          >
            <option value="all">Toutes les classes</option>
            <option value="6ème A">6ème A</option>
            <option value="5ème C">5ème C</option>
            <option value="4ème B">4ème B</option>
            <option value="3ème A">3ème A</option>
          </select>
        </div>
      </div>

      {/* Liste des parents */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-900">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Parent
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Enfants
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Préférence
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Dernier contact
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {filteredParents.map((parent) => (
                <tr key={parent.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900 dark:text-white">
                        {parent.firstName} {parent.lastName}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {parent.email}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      {parent.enfants.map((enfant) => (
                        <div key={enfant.id} className="text-sm text-gray-900 dark:text-white">
                          {enfant.firstName} {enfant.lastName}
                          <span className="ml-2 text-xs text-gray-500 dark:text-gray-400">
                            ({enfant.className})
                          </span>
                        </div>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 dark:text-white">
                      <div className="flex items-center">
                        <Phone className="w-4 h-4 mr-2 text-gray-400" />
                        {parent.telephone}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center text-sm text-gray-900 dark:text-white">
                      {getPreferenceIcon(parent.preferenceContact)}
                      <span className="ml-2 capitalize">{parent.preferenceContact}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatutBadge(parent.statut)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {new Date(parent.dernierContact).toLocaleDateString('fr-FR')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end space-x-2">
                      <button
                        onClick={() => handleSendMessage(parent.id)}
                        className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                        title="Envoyer un message"
                      >
                        <Send className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleViewParent(parent.id)}
                        className="text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300"
                        title="Voir le profil"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderCommunications = () => (
    <div className="space-y-6">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Historique des Communications
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-900">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Sujet
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Parent
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Canal
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Date
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {mockCommunications.map((comm) => {
                const parent = mockParents.find(p => p.id === comm.parentId);
                return (
                  <tr key={comm.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        {getTypeIcon(comm.type)}
                        <span className="ml-2 text-sm text-gray-900 dark:text-white capitalize">
                          {comm.type}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-900 dark:text-white">
                        {comm.sujet}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400 truncate max-w-xs">
                        {comm.contenu}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {parent ? `${parent.firstName} ${parent.lastName}` : 'Parent inconnu'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center text-sm text-gray-900 dark:text-white">
                        {comm.canal === 'email' && <Mail className="w-4 h-4 mr-2" />}
                        {comm.canal === 'sms' && <MessageSquare className="w-4 h-4 mr-2" />}
                        {comm.canal === 'app' && <Users className="w-4 h-4 mr-2" />}
                        <span className="capitalize">{comm.canal}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getCommunicationStatutBadge(comm.statut)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {new Date(comm.dateEnvoi).toLocaleDateString('fr-FR')}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Communication Parents-École
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Gérer les communications avec les parents d'élèves
          </p>
        </div>
        
        <button
          onClick={handleSendBulkMessage}
          className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
        >
          <Send className="w-5 h-5 mr-2" />
          Message Groupé
        </button>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
              <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total parents</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.totalParents}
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
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Parents actifs</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.parentsActifs}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
              <Send className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Messages envoyés</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.communicationsEnvoyees}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center">
            <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
              <Eye className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Taux de lecture</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.tauxLecture}%
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Onglets */}
      <div className="border-b border-gray-200 dark:border-gray-700">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('parents')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'parents'
                ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
            }`}
          >
            Liste des Parents
          </button>
          <button
            onClick={() => setActiveTab('communications')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'communications'
                ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
            }`}
          >
            Historique Communications
          </button>
        </nav>
      </div>

      {/* Contenu des onglets */}
      {activeTab === 'parents' && renderParents()}
      {activeTab === 'communications' && renderCommunications()}
    </div>
  );
};

export default Parents;
