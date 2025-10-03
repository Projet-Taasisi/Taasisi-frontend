import React, { useState } from 'react';
import { Search, Plus, Users, BookOpen, Eye, Edit, Trash2 } from 'lucide-react';
import AdminEcoleCard from '../../../components/ui/admin-ecole/AdminEcoleCard';
import AdminEcoleButton from '../../../components/ui/admin-ecole/AdminEcoleButton';
import AdminEcoleBadge from '../../../components/ui/admin-ecole/AdminEcoleBadge';

interface Classe {
  id: string;
  name: string;
  level: string;
  section: string;
  capacity: number;
  currentStudents: number;
  mainTeacher?: string;
  subjects: string[];
  schedule?: string;
  classroom?: string;
  status: 'active' | 'inactive' | 'full';
  academicYear: string;
}

interface ClassesListProps {
  onAdd?: () => void;
  onEdit?: (classe: Classe) => void;
  onView?: (classe: Classe) => void;
  onDelete?: (classe: Classe) => void;
}

const ClassesList: React.FC<ClassesListProps> = ({
  onAdd,
  onEdit,
  onView,
  onDelete
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [levelFilter, setLevelFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  // Données fictives pour les classes
  const mockClasses: Classe[] = [
    {
      id: '1',
      name: '6ème A',
      level: '6ème',
      section: 'A',
      capacity: 35,
      currentStudents: 32,
      mainTeacher: 'Mme Mukendi',
      subjects: ['Français', 'Mathématiques', 'Sciences', 'Histoire'],
      classroom: 'Salle 101',
      status: 'active',
      academicYear: '2024-2025'
    },
    {
      id: '2',
      name: '6ème B',
      level: '6ème',
      section: 'B',
      capacity: 35,
      currentStudents: 35,
      mainTeacher: 'M. Kabongo',
      subjects: ['Français', 'Mathématiques', 'Sciences', 'Histoire'],
      classroom: 'Salle 102',
      status: 'full',
      academicYear: '2024-2025'
    },
    {
      id: '3',
      name: '5ème A',
      level: '5ème',
      section: 'A',
      capacity: 30,
      currentStudents: 28,
      mainTeacher: 'Mme Tshiala',
      subjects: ['Français', 'Mathématiques', 'Sciences', 'Géographie'],
      classroom: 'Salle 201',
      status: 'active',
      academicYear: '2024-2025'
    },
    {
      id: '4',
      name: 'Terminale A',
      level: 'Terminale',
      section: 'A',
      capacity: 25,
      currentStudents: 23,
      mainTeacher: 'M. Mbuyi',
      subjects: ['Philosophie', 'Mathématiques', 'Physique', 'Chimie'],
      classroom: 'Salle 301',
      status: 'active',
      academicYear: '2024-2025'
    },
    {
      id: '5',
      name: '4ème C',
      level: '4ème',
      section: 'C',
      capacity: 30,
      currentStudents: 0,
      subjects: ['Français', 'Mathématiques', 'Sciences'],
      classroom: 'Salle 203',
      status: 'inactive',
      academicYear: '2024-2025'
    }
  ];

  // Filtrage des classes
  const filteredClasses = mockClasses.filter(classe => {
    const matchesSearch = classe.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         classe.mainTeacher?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         classe.classroom?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesLevel = !levelFilter || classe.level === levelFilter;
    const matchesStatus = !statusFilter || classe.status === statusFilter;
    
    return matchesSearch && matchesLevel && matchesStatus;
  });

  const getStatusBadge = (status: Classe['status']) => {
    switch (status) {
      case 'active':
        return <AdminEcoleBadge variant="success">Actif</AdminEcoleBadge>;
      case 'full':
        return <AdminEcoleBadge variant="warning">Complet</AdminEcoleBadge>;
      case 'inactive':
        return <AdminEcoleBadge variant="error">Inactif</AdminEcoleBadge>;
      default:
        return <AdminEcoleBadge variant="neutral">Inconnu</AdminEcoleBadge>;
    }
  };

  const getOccupancyColor = (current: number, capacity: number) => {
    const percentage = (current / capacity) * 100;
    if (percentage >= 100) return 'text-red-600';
    if (percentage >= 90) return 'text-yellow-600';
    return 'text-green-600';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/50 rounded-lg">
              <BookOpen className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Liste des Classes</h1>
              <p className="text-gray-600 dark:text-gray-400">Gérez les classes et leur organisation</p>
            </div>
          </div>
          
          {onAdd && (
            <button
              onClick={onAdd}
              className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-medium rounded-lg transition-colors duration-200"
            >
              <Plus className="h-5 w-5 mr-2" />
              Créer une classe
            </button>
          )}
        </div>
      </div>

      {/* Filtres et recherche */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 h-5 w-5" />
              <input
                type="text"
                placeholder="Rechercher une classe, enseignant ou salle..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:focus:ring-blue-400 dark:focus:border-blue-400"
              />
            </div>
          </div>
          
          <div className="flex gap-2">
            <select
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:focus:ring-blue-400 dark:focus:border-blue-400"
            >
              <option value="">Tous les niveaux</option>
              <option value="6ème">6ème</option>
              <option value="5ème">5ème</option>
              <option value="4ème">4ème</option>
              <option value="3ème">3ème</option>
              <option value="2nde">2nde</option>
              <option value="1ère">1ère</option>
              <option value="Terminale">Terminale</option>
            </select>
            
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:focus:ring-blue-400 dark:focus:border-blue-400"
            >
              <option value="">Tous les statuts</option>
              <option value="active">Actif</option>
              <option value="full">Complet</option>
              <option value="inactive">Inactif</option>
            </select>
          </div>
        </div>
      </div>

      {/* Liste des classes */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-slate-700">
            <thead className="bg-gray-50 dark:bg-slate-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Classe
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Enseignant Principal
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Effectif
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Salle
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-slate-800 divide-y divide-gray-200 dark:divide-slate-700">
              {filteredClasses.map((classe) => (
                <tr key={classe.id} className="hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900 dark:text-white">
                        {classe.name}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {classe.subjects.slice(0, 2).join(', ')}
                        {classe.subjects.length > 2 && ` +${classe.subjects.length - 2}`}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 dark:text-white">
                      {classe.mainTeacher || 'Non assigné'}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <Users className="h-4 w-4 text-gray-400 dark:text-gray-500 mr-1" />
                      <span className={`text-sm font-medium ${getOccupancyColor(classe.currentStudents, classe.capacity)}`}>
                        {classe.currentStudents}/{classe.capacity}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-slate-600 rounded-full h-2 mt-1">
                      <div
                        className={`h-2 rounded-full ${
                          classe.currentStudents >= classe.capacity
                            ? 'bg-red-500'
                            : classe.currentStudents >= classe.capacity * 0.9
                            ? 'bg-yellow-500'
                            : 'bg-green-500'
                        }`}
                        style={{
                          width: `${Math.min((classe.currentStudents / classe.capacity) * 100, 100)}%`
                        }}
                      />
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {classe.classroom || 'Non assignée'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(classe.status)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      {onView && (
                        <button
                          onClick={() => onView(classe)}
                          className="inline-flex items-center px-3 py-1.5 text-sm text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/50 rounded-lg transition-colors duration-200"
                        >
                          <Eye className="h-4 w-4 mr-1" />
                          Voir
                        </button>
                      )}
                      {onEdit && (
                        <button
                          onClick={() => onEdit(classe)}
                          className="inline-flex items-center px-3 py-1.5 text-sm text-yellow-600 dark:text-yellow-400 hover:bg-yellow-50 dark:hover:bg-yellow-900/50 rounded-lg transition-colors duration-200"
                        >
                          <Edit className="h-4 w-4 mr-1" />
                          Modifier
                        </button>
                      )}
                      {onDelete && (
                        <button
                          onClick={() => onDelete(classe)}
                          className="inline-flex items-center px-3 py-1.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/50 rounded-lg transition-colors duration-200"
                        >
                          <Trash2 className="h-4 w-4 mr-1" />
                          Supprimer
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {filteredClasses.length === 0 && (
            <div className="text-center py-12">
              <BookOpen className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500" />
              <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">Aucune classe trouvée</h3>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                {searchTerm || levelFilter || statusFilter
                  ? 'Aucune classe ne correspond à vos critères de recherche.'
                  : 'Commencez par créer votre première classe.'
                }
              </p>
              {onAdd && !searchTerm && !levelFilter && !statusFilter && (
                <div className="mt-6">
                  <button
                    onClick={onAdd}
                    className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-medium rounded-lg transition-colors duration-200"
                  >
                    <Plus className="h-5 w-5 mr-2" />
                    Créer une classe
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ClassesList;
