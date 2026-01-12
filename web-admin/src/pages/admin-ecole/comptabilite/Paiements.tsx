import React, { useState } from 'react';
import { CreditCard, Search, Eye, Plus, CheckCircle, XCircle, Clock } from 'lucide-react';
import { AdminEcoleBadge } from '../../../components/ui/AdminEcole/AdminEcoleBadge';

interface Paiement {
  id: string;
  eleveId: string;
  eleveNom: string;
  eleveClasse: string;
  fraisId: string;
  fraisNom: string;
  montant: number;
  montantPaye: number;
  datePaiement?: string;
  dateEcheance: string;
  methodePaiement?: 'especes' | 'virement' | 'mobile_money' | 'cheque';
  statut: 'paye' | 'partiel' | 'impaye' | 'retard';
  reference?: string;
  remarques?: string;
}

interface PaiementsProps {
  onAdd?: () => void;
  onView?: (paiement: Paiement) => void;
  onEdit?: (paiement: Paiement) => void;
}

const Paiements: React.FC<PaiementsProps> = ({
  onAdd,
  onView,
  onEdit
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statutFilter, setStatutFilter] = useState('');
  const [classeFilter, setClasseFilter] = useState('');

  // Données fictives
  const mockPaiements: Paiement[] = [
    {
      id: '1',
      eleveId: '1',
      eleveNom: 'Jean Mukendi',
      eleveClasse: '6ème A',
      fraisId: '1',
      fraisNom: 'Frais d\'inscription',
      montant: 50000,
      montantPaye: 50000,
      datePaiement: '2024-09-01',
      dateEcheance: '2024-09-01',
      methodePaiement: 'especes',
      statut: 'paye',
      reference: 'PAY-001'
    },
    {
      id: '2',
      eleveId: '2',
      eleveNom: 'Marie Tshiala',
      eleveClasse: '6ème A',
      fraisId: '2',
      fraisNom: 'Mensualité Septembre',
      montant: 25000,
      montantPaye: 15000,
      datePaiement: '2024-09-05',
      dateEcheance: '2024-09-30',
      methodePaiement: 'mobile_money',
      statut: 'partiel',
      reference: 'PAY-002'
    },
    {
      id: '3',
      eleveId: '3',
      eleveNom: 'Paul Kabongo',
      eleveClasse: 'Terminale A',
      fraisId: '3',
      fraisNom: 'Mensualité Septembre',
      montant: 35000,
      montantPaye: 0,
      dateEcheance: '2024-09-30',
      statut: 'impaye'
    },
    {
      id: '4',
      eleveId: '4',
      eleveNom: 'Grace Kasongo',
      eleveClasse: '5ème B',
      fraisId: '2',
      fraisNom: 'Mensualité Août',
      montant: 25000,
      montantPaye: 0,
      dateEcheance: '2024-08-31',
      statut: 'retard'
    },
    {
      id: '5',
      eleveId: '5',
      eleveNom: 'David Mbuyi',
      eleveClasse: '4ème C',
      fraisId: '4',
      fraisNom: 'Activités sportives',
      montant: 15000,
      montantPaye: 15000,
      datePaiement: '2024-09-10',
      dateEcheance: '2024-09-15',
      methodePaiement: 'virement',
      statut: 'paye',
      reference: 'PAY-005'
    }
  ];

  // Filtrage des paiements
  const filteredPaiements = mockPaiements.filter(paiement => {
    const matchesSearch = paiement.eleveNom.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         paiement.fraisNom.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         paiement.reference?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatut = !statutFilter || paiement.statut === statutFilter;
    const matchesClasse = !classeFilter || paiement.eleveClasse === classeFilter;
    
    return matchesSearch && matchesStatut && matchesClasse;
  });

  const getStatutBadge = (statut: Paiement['statut']) => {
    switch (statut) {
      case 'paye':
        return <AdminEcoleBadge variant="success">Payé</AdminEcoleBadge>;
      case 'partiel':
        return <AdminEcoleBadge variant="warning">Partiel</AdminEcoleBadge>;
      case 'impaye':
        return <AdminEcoleBadge variant="error">Impayé</AdminEcoleBadge>;
      case 'retard':
        return <AdminEcoleBadge variant="error">En retard</AdminEcoleBadge>;
      default:
        return <AdminEcoleBadge variant="neutral">Inconnu</AdminEcoleBadge>;
    }
  };

  const getMethodeBadge = (methode?: Paiement['methodePaiement']) => {
    if (!methode) return null;
    
    switch (methode) {
      case 'especes':
        return <AdminEcoleBadge variant="neutral" size="sm">Espèces</AdminEcoleBadge>;
      case 'virement':
        return <AdminEcoleBadge variant="primary" size="sm">Virement</AdminEcoleBadge>;
      case 'mobile_money':
        return <AdminEcoleBadge variant="info" size="sm">Mobile Money</AdminEcoleBadge>;
      case 'cheque':
        return <AdminEcoleBadge variant="warning" size="sm">Chèque</AdminEcoleBadge>;
      default:
        return null;
    }
  };

  const formatMontant = (montant: number) => {
    return new Intl.NumberFormat('fr-CD', {
      style: 'currency',
      currency: 'CDF',
      minimumFractionDigits: 0
    }).format(montant);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR');
  };

  const getStatutIcon = (statut: Paiement['statut']) => {
    switch (statut) {
      case 'paye':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'partiel':
        return <Clock className="h-5 w-5 text-yellow-500" />;
      case 'impaye':
      case 'retard':
        return <XCircle className="h-5 w-5 text-red-500" />;
      default:
        return null;
    }
  };

  // Statistiques rapides
  const stats = {
    total: mockPaiements.length,
    payes: mockPaiements.filter(p => p.statut === 'paye').length,
    impayes: mockPaiements.filter(p => p.statut === 'impaye' || p.statut === 'retard').length,
    montantTotal: mockPaiements.reduce((sum, p) => sum + p.montantPaye, 0)
  };

  return (
    <div className="space-y-6">
      {/* Header avec statistiques */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/50 rounded-lg">
              <CreditCard className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Paiements</h1>
              <p className="text-gray-600 dark:text-gray-400">Suivi des paiements des élèves</p>
            </div>
          </div>
          
          {onAdd && (
            <button
              onClick={onAdd}
              className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-medium rounded-lg transition-colors duration-200"
            >
              <Plus className="h-5 w-5 mr-2" />
              Nouveau paiement
            </button>
          )}
        </div>

        {/* Statistiques rapides */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-gray-50 dark:bg-slate-700 rounded-lg p-4">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{stats.total}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Total paiements</div>
          </div>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">{stats.payes}</div>
            <div className="text-sm text-green-600 dark:text-green-400">Payés</div>
          </div>
          <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-4">
            <div className="text-2xl font-bold text-red-600 dark:text-red-400">{stats.impayes}</div>
            <div className="text-sm text-red-600 dark:text-red-400">Impayés</div>
          </div>
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              {formatMontant(stats.montantTotal)}
            </div>
            <div className="text-sm text-blue-600 dark:text-blue-400">Montant collecté</div>
          </div>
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
                placeholder="Rechercher un élève, frais ou référence..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:focus:ring-blue-400 dark:focus:border-blue-400"
              />
            </div>
          </div>
          
          <div className="flex gap-2">
            <select
              value={statutFilter}
              onChange={(e) => setStatutFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:focus:ring-blue-400 dark:focus:border-blue-400"
            >
              <option value="">Tous les statuts</option>
              <option value="paye">Payé</option>
              <option value="partiel">Partiel</option>
              <option value="impaye">Impayé</option>
              <option value="retard">En retard</option>
            </select>
            
            <select
              value={classeFilter}
              onChange={(e) => setClasseFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:focus:ring-blue-400 dark:focus:border-blue-400"
            >
              <option value="">Toutes les classes</option>
              <option value="6ème A">6ème A</option>
              <option value="5ème B">5ème B</option>
              <option value="4ème C">4ème C</option>
              <option value="Terminale A">Terminale A</option>
            </select>
          </div>
        </div>
      </div>

      {/* Liste des paiements */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-slate-700">
            <thead className="bg-gray-50 dark:bg-slate-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Élève
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Frais
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Montant
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Échéance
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
              {filteredPaiements.map((paiement) => (
                <tr key={paiement.id} className="hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      {getStatutIcon(paiement.statut)}
                      <div className="ml-3">
                        <div className="text-sm font-medium text-gray-900 dark:text-white">
                          {paiement.eleveNom}
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          {paiement.eleveClasse}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 dark:text-white">{paiement.fraisNom}</div>
                    {paiement.reference && (
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        Réf: {paiement.reference}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-semibold text-gray-900 dark:text-white">
                      {formatMontant(paiement.montantPaye)} / {formatMontant(paiement.montant)}
                    </div>
                    {paiement.methodePaiement && (
                      <div className="mt-1">
                        {getMethodeBadge(paiement.methodePaiement)}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 dark:text-white">
                      {formatDate(paiement.dateEcheance)}
                    </div>
                    {paiement.datePaiement && (
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        Payé le {formatDate(paiement.datePaiement)}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatutBadge(paiement.statut)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      {onView && (
                        <button
                          onClick={() => onView(paiement)}
                          className="inline-flex items-center px-3 py-1.5 text-sm text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/50 rounded-lg transition-colors duration-200"
                        >
                          <Eye className="h-4 w-4 mr-1" />
                          Voir
                        </button>
                      )}
                      {onEdit && (
                        <button
                          onClick={() => onEdit(paiement)}
                          className="inline-flex items-center px-3 py-1.5 text-sm text-yellow-600 dark:text-yellow-400 hover:bg-yellow-50 dark:hover:bg-yellow-900/50 rounded-lg transition-colors duration-200"
                        >
                          Modifier
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {filteredPaiements.length === 0 && (
            <div className="text-center py-12">
              <CreditCard className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500" />
              <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">Aucun paiement trouvé</h3>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                {searchTerm || statutFilter || classeFilter
                  ? 'Aucun paiement ne correspond à vos critères de recherche.'
                  : 'Aucun paiement enregistré pour le moment.'
                }
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Paiements;
