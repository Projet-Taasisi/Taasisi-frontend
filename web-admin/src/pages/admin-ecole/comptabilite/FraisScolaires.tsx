import React, { useState } from 'react';
import { DollarSign, Plus, Edit, Trash2, Search, Filter } from 'lucide-react';
import AdminEcoleBadge from '../../../components/ui/admin-ecole/AdminEcoleBadge';

interface FraisScolaire {
  id: string;
  nom: string;
  type: 'inscription' | 'mensualite' | 'activite' | 'materiel' | 'autre';
  montant: number;
  niveau?: string;
  obligatoire: boolean;
  description?: string;
  dateCreation: string;
  statut: 'actif' | 'inactif';
}

interface FraisScolairesProps {
  onAdd?: () => void;
  onEdit?: (frais: FraisScolaire) => void;
  onDelete?: (frais: FraisScolaire) => void;
}

const FraisScolaires: React.FC<FraisScolairesProps> = ({
  onAdd,
  onEdit,
  onDelete
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [niveauFilter, setNiveauFilter] = useState('');

  // Données fictives
  const mockFrais: FraisScolaire[] = [
    {
      id: '1',
      nom: 'Frais d\'inscription',
      type: 'inscription',
      montant: 50000,
      obligatoire: true,
      description: 'Frais d\'inscription annuelle',
      dateCreation: '2024-08-01',
      statut: 'actif'
    },
    {
      id: '2',
      nom: 'Mensualité 6ème',
      type: 'mensualite',
      montant: 25000,
      niveau: '6ème',
      obligatoire: true,
      description: 'Frais de scolarité mensuelle pour la classe de 6ème',
      dateCreation: '2024-08-01',
      statut: 'actif'
    },
    {
      id: '3',
      nom: 'Mensualité Terminale',
      type: 'mensualite',
      montant: 35000,
      niveau: 'Terminale',
      obligatoire: true,
      description: 'Frais de scolarité mensuelle pour la classe de Terminale',
      dateCreation: '2024-08-01',
      statut: 'actif'
    },
    {
      id: '4',
      nom: 'Activités sportives',
      type: 'activite',
      montant: 15000,
      obligatoire: false,
      description: 'Participation aux activités sportives',
      dateCreation: '2024-08-15',
      statut: 'actif'
    },
    {
      id: '5',
      nom: 'Matériel informatique',
      type: 'materiel',
      montant: 20000,
      obligatoire: false,
      description: 'Frais pour l\'utilisation du matériel informatique',
      dateCreation: '2024-08-20',
      statut: 'inactif'
    }
  ];

  // Filtrage des frais
  const filteredFrais = mockFrais.filter(frais => {
    const matchesSearch = frais.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         frais.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = !typeFilter || frais.type === typeFilter;
    const matchesNiveau = !niveauFilter || frais.niveau === niveauFilter;
    
    return matchesSearch && matchesType && matchesNiveau;
  });

  const getTypeBadge = (type: FraisScolaire['type']) => {
    switch (type) {
      case 'inscription':
        return <AdminEcoleBadge variant="primary">Inscription</AdminEcoleBadge>;
      case 'mensualite':
        return <AdminEcoleBadge variant="success">Mensualité</AdminEcoleBadge>;
      case 'activite':
        return <AdminEcoleBadge variant="warning">Activité</AdminEcoleBadge>;
      case 'materiel':
        return <AdminEcoleBadge variant="info">Matériel</AdminEcoleBadge>;
      case 'autre':
        return <AdminEcoleBadge variant="neutral">Autre</AdminEcoleBadge>;
      default:
        return <AdminEcoleBadge variant="neutral">Inconnu</AdminEcoleBadge>;
    }
  };

  const getStatutBadge = (statut: FraisScolaire['statut']) => {
    switch (statut) {
      case 'actif':
        return <AdminEcoleBadge variant="success">Actif</AdminEcoleBadge>;
      case 'inactif':
        return <AdminEcoleBadge variant="error">Inactif</AdminEcoleBadge>;
      default:
        return <AdminEcoleBadge variant="neutral">Inconnu</AdminEcoleBadge>;
    }
  };

  const formatMontant = (montant: number) => {
    return new Intl.NumberFormat('fr-CD', {
      style: 'currency',
      currency: 'CDF',
      minimumFractionDigits: 0
    }).format(montant);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-emerald-100 dark:bg-emerald-900/50 rounded-lg">
              <DollarSign className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Frais Scolaires</h1>
              <p className="text-gray-600 dark:text-gray-400">Gérez les différents frais et tarifs de l'école</p>
            </div>
          </div>
          
          {onAdd && (
            <button
              onClick={onAdd}
              className="inline-flex items-center px-4 py-2 bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600 text-white font-medium rounded-lg transition-colors duration-200"
            >
              <Plus className="h-5 w-5 mr-2" />
              Ajouter un frais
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
                placeholder="Rechercher un frais..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 dark:focus:ring-emerald-400 dark:focus:border-emerald-400"
              />
            </div>
          </div>
          
          <div className="flex gap-2">
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 dark:focus:ring-emerald-400 dark:focus:border-emerald-400"
            >
              <option value="">Tous les types</option>
              <option value="inscription">Inscription</option>
              <option value="mensualite">Mensualité</option>
              <option value="activite">Activité</option>
              <option value="materiel">Matériel</option>
              <option value="autre">Autre</option>
            </select>
            
            <select
              value={niveauFilter}
              onChange={(e) => setNiveauFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 dark:focus:ring-emerald-400 dark:focus:border-emerald-400"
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
          </div>
        </div>
      </div>

      {/* Liste des frais */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-slate-700">
            <thead className="bg-gray-50 dark:bg-slate-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Frais
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Montant
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Niveau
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
              {filteredFrais.map((frais) => (
                <tr key={frais.id} className="hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900 dark:text-white">
                        {frais.nom}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {frais.description}
                      </div>
                      {frais.obligatoire && (
                        <div className="mt-1">
                          <AdminEcoleBadge variant="error" size="sm">Obligatoire</AdminEcoleBadge>
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getTypeBadge(frais.type)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                      {formatMontant(frais.montant)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {frais.niveau || 'Tous niveaux'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatutBadge(frais.statut)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      {onEdit && (
                        <button
                          onClick={() => onEdit(frais)}
                          className="inline-flex items-center px-3 py-1.5 text-sm text-yellow-600 dark:text-yellow-400 hover:bg-yellow-50 dark:hover:bg-yellow-900/50 rounded-lg transition-colors duration-200"
                        >
                          <Edit className="h-4 w-4 mr-1" />
                          Modifier
                        </button>
                      )}
                      {onDelete && (
                        <button
                          onClick={() => onDelete(frais)}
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
          
          {filteredFrais.length === 0 && (
            <div className="text-center py-12">
              <DollarSign className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500" />
              <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">Aucun frais trouvé</h3>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                {searchTerm || typeFilter || niveauFilter
                  ? 'Aucun frais ne correspond à vos critères de recherche.'
                  : 'Commencez par créer votre premier frais scolaire.'
                }
              </p>
              {onAdd && !searchTerm && !typeFilter && !niveauFilter && (
                <div className="mt-6">
                  <button
                    onClick={onAdd}
                    className="inline-flex items-center px-4 py-2 bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600 text-white font-medium rounded-lg transition-colors duration-200"
                  >
                    <Plus className="h-5 w-5 mr-2" />
                    Ajouter un frais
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

export default FraisScolaires;
