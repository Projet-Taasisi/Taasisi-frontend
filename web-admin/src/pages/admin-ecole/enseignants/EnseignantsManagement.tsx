import React, { useState } from 'react';
import { 
  Search,
  Filter,
  Plus,
  Eye,
  Edit,
  Trash2,
  Users,
  BookOpen,
  GraduationCap,
  Phone,
  Mail,
  Award
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Enseignant {
  id: string;
  lastName: string;
  firstName: string;
  email: string;
  telephone: string;
  specialites: string[];
  statut: 'actif' | 'inactif' | 'conge';
  dateEmbauche: string;
  nombreClasses: number;
  nombreEleves: number;
  photo?: string;
}

const EnseignantsManagement: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'actif' | 'inactif' | 'conge'>('all');

  // Données fictives pour la démonstration
  const enseignants: Enseignant[] = [
    {
      id: '1',
      lastName: 'Mukendi',
      firstName: 'Jean-Pierre',
      email: 'jp.mukendi@ecole.cd',
      telephone: '+243 81 234 5678',
      specialites: ['Mathématiques', 'Physique'],
      statut: 'actif',
      dateEmbauche: '2020-09-01',
      nombreClasses: 4,
      nombreEleves: 120
    },
    {
      id: '2',
      lastName: 'Kabila',
      firstName: 'Marie-Claire',
      email: 'mc.kabila@ecole.cd',
      telephone: '+243 82 345 6789',
      specialites: ['Français', 'Littérature'],
      statut: 'actif',
      dateEmbauche: '2019-08-15',
      nombreClasses: 5,
      nombreEleves: 150
    },
    {
      id: '3',
      lastName: 'Tshisekedi',
      firstName: 'Paul',
      email: 'p.tshisekedi@ecole.cd',
      telephone: '+243 83 456 7890',
      specialites: ['Histoire', 'Géographie'],
      statut: 'conge',
      dateEmbauche: '2021-01-10',
      nombreClasses: 3,
      nombreEleves: 90
    },
    {
      id: '4',
      lastName: 'Mbuyi',
      firstName: 'Sylvie',
      email: 's.mbuyi@ecole.cd',
      telephone: '+243 84 567 8901',
      specialites: ['Anglais'],
      statut: 'actif',
      dateEmbauche: '2022-02-01',
      nombreClasses: 6,
      nombreEleves: 180
    },
    {
      id: '5',
      lastName: 'Kasongo',
      firstName: 'Robert',
      email: 'r.kasongo@ecole.cd',
      telephone: '+243 85 678 9012',
      specialites: ['Sciences Naturelles', 'Biologie'],
      statut: 'inactif',
      dateEmbauche: '2018-09-01',
      nombreClasses: 0,
      nombreEleves: 0
    }
  ];

  const filteredEnseignants = enseignants.filter(enseignant => {
    const matchesSearch = 
      enseignant.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      enseignant.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      enseignant.specialites.some(spec => spec.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesFilter = filterStatus === 'all' || enseignant.statut === filterStatus;
    
    return matchesSearch && matchesFilter;
  });

  const getStatusBadge = (statut: string) => {
    const badges = {
      actif: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
      inactif: 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300',
      conge: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300'
    };
    
    return badges[statut as keyof typeof badges] || badges.actif;
  };

  const getStatusText = (statut: string) => {
    const texts = {
      actif: 'Actif',
      inactif: 'Inactif',
      conge: 'En Congé'
    };
    
    return texts[statut as keyof typeof texts] || 'Actif';
  };

  const totalEnseignants = enseignants.length;
  const enseignantsActifs = enseignants.filter(e => e.statut === 'actif').length;
  const totalClasses = enseignants.reduce((sum, e) => sum + e.nombreClasses, 0);
  const totalEleves = enseignants.reduce((sum, e) => sum + e.nombreEleves, 0);

  const handleAddEnseignant = () => {
    navigate('/admin-ecole/enseignants/new');
  };

  const handleViewEnseignant = (enseignantId: string) => {
    navigate(`/admin-ecole/enseignants/${enseignantId}`);
  };

  const handleEditEnseignant = (enseignantId: string) => {
    navigate(`/admin-ecole/enseignants/${enseignantId}/edit`);
  };

  const handleDeleteEnseignant = (enseignantId: string) => {
    const enseignant = enseignants.find(e => e.id === enseignantId);
    const confirmation = window.confirm(
      `Êtes-vous sûr de vouloir supprimer l'enseignant ${enseignant?.firstName} ${enseignant?.lastName} ?\n\n⚠️ Cette action est irréversible et supprimera :\\n• Toutes les données personnelles\\n• L'historique des cours\\n• Les évaluations associées\\n• Les documents uploadés`
    );
    
    if (confirmation) {
      console.log('Suppression de l\'enseignant:', enseignantId);
      
      // Simulation du processus de suppression
      setTimeout(() => {
        window.alert(`✅ Enseignant ${enseignant?.firstName} ${enseignant?.lastName} supprimé avec succès !\\n\\n📋 Actions effectuées :\\n• Données personnelles supprimées\\n• Comptes utilisateur désactivés\\n• Documents archivés\\n• Notifications envoyées à l'administration`);
      }, 1500);
      
      // Feedback immédiat
      window.alert(`⏳ Suppression en cours de ${enseignant?.firstName} ${enseignant?.lastName}...`);
    }
  };

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Gestion des Enseignants</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Gérer les enseignants, leurs cours et emplois du temps
          </p>
        </div>
        <button
          onClick={handleAddEnseignant}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
        >
          <Plus className="h-4 w-4" />
          <span>Nouvel Enseignant</span>
        </button>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Enseignants</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{totalEnseignants}</p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900/50 rounded-xl">
              <Users className="h-7 w-7 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Enseignants Actifs</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{enseignantsActifs}</p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900/50 rounded-xl">
              <GraduationCap className="h-7 w-7 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Classes Gérées</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{totalClasses}</p>
            </div>
            <div className="p-3 bg-purple-100 dark:bg-purple-900/50 rounded-xl">
              <BookOpen className="h-7 w-7 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Élèves Encadrés</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{totalEleves}</p>
            </div>
            <div className="p-3 bg-orange-100 dark:bg-orange-900/50 rounded-xl">
              <Award className="h-7 w-7 text-orange-600 dark:text-orange-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Filtres et recherche */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher un enseignant..."
                value={searchTerm}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700 text-gray-900 dark:text-white w-64"
              />
            </div>
            
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-gray-500" />
              <select
                value={filterStatus}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setFilterStatus(e.target.value as 'all' | 'actif' | 'inactif' | 'conge')}
                className="px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700 text-gray-900 dark:text-white"
              >
                <option value="all">Tous les statuts</option>
                <option value="actif">Actifs</option>
                <option value="inactif">Inactifs</option>
                <option value="conge">En congé</option>
              </select>
            </div>
          </div>
          
          <div className="text-sm text-gray-600 dark:text-gray-400">
            {filteredEnseignants.length} enseignant(s) trouvé(s)
          </div>
        </div>
      </div>

      {/* Liste des enseignants */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-slate-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Enseignant
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Spécialités
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Classes/Élèves
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-slate-800 divide-y divide-gray-200 dark:divide-slate-700">
              {filteredEnseignants.map((enseignant) => (
                <tr key={enseignant.id} className="hover:bg-gray-50 dark:hover:bg-slate-700">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <div className="h-10 w-10 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center">
                          <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                            {enseignant.firstName[0]}{enseignant.lastName[0]}
                          </span>
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900 dark:text-white">
                          {enseignant.firstName} {enseignant.lastName}
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          Depuis {new Date(enseignant.dateEmbauche).toLocaleDateString('fr-FR')}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="space-y-1">
                      <div className="flex items-center text-sm text-gray-900 dark:text-white">
                        <Mail className="h-3 w-3 mr-2 text-gray-400" />
                        {enseignant.email}
                      </div>
                      <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                        <Phone className="h-3 w-3 mr-2 text-gray-400" />
                        {enseignant.telephone}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1">
                      {enseignant.specialites.map((spec, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusBadge(enseignant.statut)}`}>
                      {getStatusText(enseignant.statut)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    <div className="space-y-1">
                      <div>{enseignant.nombreClasses} classes</div>
                      <div className="text-gray-500 dark:text-gray-400">{enseignant.nombreEleves} élèves</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      <button 
                        onClick={() => handleViewEnseignant(enseignant.id)}
                        className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button 
                        onClick={() => handleEditEnseignant(enseignant.id)}
                        className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-300"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button 
                        onClick={() => handleDeleteEnseignant(enseignant.id)}
                        className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
                      >
                        <Trash2 className="h-4 w-4" />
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
};

export default EnseignantsManagement;
