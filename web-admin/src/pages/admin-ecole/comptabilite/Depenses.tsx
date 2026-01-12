import React, { useState } from 'react';
import { 
  Search, 
  Plus, 
  Edit, 
  Trash2, 
  Eye,
  Calendar,
  DollarSign,
  FileText,
  User,
  Building,
  TrendingUp,
  TrendingDown,

} from 'lucide-react';
import { useAdminEcoleAuth } from '../../../hooks/admin-ecole/useAdminEcoleAuth';

interface Depense {
  id: string;
  description: string;
  montant: number;
  categorie: 'salaires' | 'fournitures' | 'maintenance' | 'utilities' | 'transport' | 'formation' | 'autres';
  date: string;
  beneficiaire: string;
  statut: 'en_attente' | 'approuve' | 'paye' | 'rejete';
  numeroFacture?: string;
  fournisseur?: string;
  methodePaiement?: 'especes' | 'cheque' | 'virement' | 'mobile_money';
  notes?: string;
  pieceJointe?: string;
  approuvePar?: string;
  dateApprobation?: string;
}

const Depenses: React.FC = () => {
  useAdminEcoleAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [categorieFilter, setCategorieFilter] = useState<string>('all');
  const [statutFilter, setStatutFilter] = useState<string>('all');
  const [dateFilter, setDateFilter] = useState<string>('all');

  // Données mockées
  const mockDepenses: Depense[] = [
    {
      id: '1',
      description: 'Salaire enseignants - Janvier 2024',
      montant: 2500000,
      categorie: 'salaires',
      date: '2024-01-31',
      beneficiaire: 'Corps enseignant',
      statut: 'paye',
      methodePaiement: 'virement',
      approuvePar: 'Directeur',
      dateApprobation: '2024-01-30'
    },
    {
      id: '2',
      description: 'Fournitures scolaires - Papeterie',
      montant: 150000,
      categorie: 'fournitures',
      date: '2024-01-15',
      beneficiaire: 'Bureau Plus SARL',
      statut: 'approuve',
      numeroFacture: 'FAC-2024-001',
      fournisseur: 'Bureau Plus SARL',
      methodePaiement: 'cheque',
      approuvePar: 'Comptable'
    },
    {
      id: '3',
      description: 'Réparation système électrique',
      montant: 75000,
      categorie: 'maintenance',
      date: '2024-01-12',
      beneficiaire: 'Électricité Moderne',
      statut: 'en_attente',
      numeroFacture: 'REP-001',
      fournisseur: 'Électricité Moderne'
    },
    {
      id: '4',
      description: 'Facture électricité - Décembre',
      montant: 45000,
      categorie: 'utilities',
      date: '2024-01-08',
      beneficiaire: 'SNEL',
      statut: 'paye',
      numeroFacture: 'ELEC-2023-12',
      methodePaiement: 'mobile_money'
    },
    {
      id: '5',
      description: 'Formation continue enseignants',
      montant: 200000,
      categorie: 'formation',
      date: '2024-01-20',
      beneficiaire: 'Centre de Formation Pédagogique',
      statut: 'rejete',
      notes: 'Budget insuffisant pour ce trimestre'
    }
  ];

  // Filtrage des dépenses
  const filteredDepenses = mockDepenses.filter(depense => {
    const matchesSearch = depense.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         depense.beneficiaire.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategorie = categorieFilter === 'all' || depense.categorie === categorieFilter;
    const matchesStatut = statutFilter === 'all' || depense.statut === statutFilter;
    
    let matchesDate = true;
    if (dateFilter !== 'all') {
      const depenseDate = new Date(depense.date);
      const now = new Date();
      switch (dateFilter) {
        case 'this_month':
          matchesDate = depenseDate.getMonth() === now.getMonth() && 
                       depenseDate.getFullYear() === now.getFullYear();
          break;
        case 'last_month': {
          const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1);
          matchesDate = depenseDate.getMonth() === lastMonth.getMonth() && 
                       depenseDate.getFullYear() === lastMonth.getFullYear();
          break;
        }
        case 'this_year':
          matchesDate = depenseDate.getFullYear() === now.getFullYear();
          break;
      }
    }
    
    return matchesSearch && matchesCategorie && matchesStatut && matchesDate;
  });

  // Calculs statistiques
  const totalDepenses = filteredDepenses.reduce((sum, dep) => sum + dep.montant, 0);
  const depensesApprouvees = filteredDepenses.filter(d => d.statut === 'approuve').length;
  const depensesEnAttente = filteredDepenses.filter(d => d.statut === 'en_attente').length;
  const depensesPayees = filteredDepenses.filter(d => d.statut === 'paye').length;

  // Fonctions de gestion
  const handleAddDepense = () => {
    alert('Fonctionnalité à implémenter : Ajouter une dépense');
  };

  const handleEditDepense = (id: string) => {
    alert(`Fonctionnalité à implémenter : Modifier la dépense ${id}`);
  };

  const handleDeleteDepense = (id: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette dépense ?')) {
      alert(`Fonctionnalité à implémenter : Supprimer la dépense ${id}`);
    }
  };

  const handleViewDepense = (id: string) => {
    alert(`Fonctionnalité à implémenter : Voir les détails de la dépense ${id}`);
  };

  const handleApproveDepense = (id: string) => {
    alert(`Fonctionnalité à implémenter : Approuver la dépense ${id}`);
  };

  // Fonctions utilitaires
  const formatMontant = (montant: number) => {
    return new Intl.NumberFormat('fr-CD', {
      style: 'currency',
      currency: 'CDF',
      minimumFractionDigits: 0
    }).format(montant);
  };

  const getStatutBadge = (statut: Depense['statut']) => {
    const statutConfig = {
      en_attente: { color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300', label: 'En attente' },
      approuve: { color: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300', label: 'Approuvé' },
      paye: { color: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300', label: 'Payé' },
      rejete: { color: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300', label: 'Rejeté' }
    };

    const config = statutConfig[statut];
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
        {config.label}
      </span>
    );
  };

  const getCategorieBadge = (categorie: Depense['categorie']) => {
    const categorieConfig = {
      salaires: { color: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300', label: 'Salaires' },
      fournitures: { color: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300', label: 'Fournitures' },
      maintenance: { color: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300', label: 'Maintenance' },
      utilities: { color: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300', label: 'Services' },
      transport: { color: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300', label: 'Transport' },
      formation: { color: 'bg-pink-100 text-pink-800 dark:bg-pink-900/30 dark:text-pink-300', label: 'Formation' },
      autres: { color: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300', label: 'Autres' }
    };

    const config = categorieConfig[categorie];
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
        {config.label}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Suivi des Dépenses
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Gestion et suivi de toutes les dépenses de l'établissement
          </p>
        </div>
        
        <button
          onClick={handleAddDepense}
          className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
        >
          <Plus className="w-5 h-5 mr-2" />
          Nouvelle Dépense
        </button>
      </div>

      {/* Statistiques rapides */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
              <DollarSign className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total dépenses</p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                {formatMontant(totalDepenses)}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
              <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Payées</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {depensesPayees}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center">
            <div className="p-2 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg">
              <TrendingDown className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">En attente</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {depensesEnAttente}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
              <FileText className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Approuvées</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {depensesApprouvees}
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
                placeholder="Rechercher par description ou bénéficiaire..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
          </div>

          <select
            value={categorieFilter}
            onChange={(e) => setCategorieFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          >
            <option value="all">Toutes les catégories</option>
            <option value="salaires">Salaires</option>
            <option value="fournitures">Fournitures</option>
            <option value="maintenance">Maintenance</option>
            <option value="utilities">Services</option>
            <option value="transport">Transport</option>
            <option value="formation">Formation</option>
            <option value="autres">Autres</option>
          </select>

          <select
            value={statutFilter}
            onChange={(e) => setStatutFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          >
            <option value="all">Tous les statuts</option>
            <option value="en_attente">En attente</option>
            <option value="approuve">Approuvé</option>
            <option value="paye">Payé</option>
            <option value="rejete">Rejeté</option>
          </select>

          <select
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          >
            <option value="all">Toutes les périodes</option>
            <option value="this_month">Ce mois</option>
            <option value="last_month">Mois dernier</option>
            <option value="this_year">Cette année</option>
          </select>
        </div>
      </div>

      {/* Liste des dépenses */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-900">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Description
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Catégorie
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Montant
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Bénéficiaire
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {filteredDepenses.map((depense) => (
                <tr key={depense.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm font-medium text-gray-900 dark:text-white">
                        {depense.description}
                      </div>
                      {depense.numeroFacture && (
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          N° {depense.numeroFacture}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getCategorieBadge(depense.categorie)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900 dark:text-white">
                      {formatMontant(depense.montant)}
                    </div>
                    {depense.methodePaiement && (
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        {depense.methodePaiement.replace('_', ' ')}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <User className="w-4 h-4 mr-2 text-gray-400" />
                      <span className="text-sm text-gray-900 dark:text-white">
                        {depense.beneficiaire}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center text-sm text-gray-900 dark:text-white">
                      <Calendar className="w-4 h-4 mr-1 text-gray-400" />
                      {new Date(depense.date).toLocaleDateString('fr-FR')}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatutBadge(depense.statut)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end space-x-2">
                      {depense.statut === 'en_attente' && (
                        <button
                          onClick={() => handleApproveDepense(depense.id)}
                          className="text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300"
                          title="Approuver"
                        >
                          <Building className="w-4 h-4" />
                        </button>
                      )}
                      <button
                        onClick={() => handleViewDepense(depense.id)}
                        className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                        title="Voir les détails"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleEditDepense(depense.id)}
                        className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300"
                        title="Modifier"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteDepense(depense.id)}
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

        {filteredDepenses.length === 0 && (
          <div className="text-center py-12">
            <DollarSign className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">
              Aucune dépense trouvée
            </h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Aucune dépense ne correspond aux critères de recherche.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Depenses;
