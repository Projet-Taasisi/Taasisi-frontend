/**
 * 💰 PAYMENTS HISTORY - Historique des paiements
 * 
 * Page d'historique des paiements avec :
 * - Liste de tous les paiements
 * - Filtres par période, école, statut
 * - Export des données
 * - Statistiques financières
 * 
 * @author Taasisi Team
 * @version 1.0.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  Search,
  Filter,
  Download,
  TrendingUp,
  Loader2,
  School,
  Receipt,
} from 'lucide-react';
import {
  SuperAdminCard,
  SuperAdminButton,
  SuperAdminInput,
  SuperAdminStats
} from '../../components/ui/SuperAdmin';

import type { Paiement, StatutPaiement, ModePaiement } from '../../types/superadmin';
import { PaiementService } from '../../services/EcoleService';

// =============================================================================
// COMPOSANT
// =============================================================================

const PaymentsHistory: React.FC = () => {
  // États
  const [paiements, setPaiements] = useState<(Paiement & { ecole_nom: string })[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Filtres
  const [searchTerm, setSearchTerm] = useState('');
  const [statutFilter, setStatutFilter] = useState<StatutPaiement | ''>('');
  const [methodeFilter, setMethodeFilter] = useState<ModePaiement | ''>('');
  const [periodeFilter, setPeriodeFilter] = useState<'7days' | '30days' | '90days' | 'all'>('30days');
  const [showFilters, setShowFilters] = useState(false);

  // =============================================================================
  // CHARGEMENT
  // =============================================================================

  // Fonction de chargement des paiements depuis l'API
  const fetchPaiements = async () => {
    setLoading(true);
    try {
      const response = await PaiementService.getAll({
        statut: statutFilter || undefined,
        limit: 100,
      });

      // Transformer les données pour la compatibilité UI
      const paiementsData = response.paiements.map((p) => ({
        ...p,
        ecole_nom: p.ecole_nom || p.ecole?.nom || 'N/A',
        methode: p.mode_paiement,
        reference: p.reference_transaction,
      }));

      setPaiements(paiementsData);
    } catch (error) {
      console.error('Erreur chargement paiements:', error);
      setPaiements([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPaiements();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statutFilter, methodeFilter]);

  // =============================================================================
  // HELPERS
  // =============================================================================

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatCurrency = (amount: number, currency: string = 'USD') => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency
    }).format(amount);
  };

  const getMethodeIcon = (methode?: ModePaiement) => {
    switch (methode) {
      case 'orange_money':
      case 'mobile_money_orange': return '🍊';
      case 'airtel_money':
      case 'mobile_money_airtel': return '📱';
      case 'mpesa':
      case 'mobile_money_mpesa': return '💳';
      case 'carte_bancaire': return '💳';
      case 'virement':
      case 'virement_bancaire': return '🏦';
      default: return '💰';
    }
  };

  const getMethodeLabel = (methode?: ModePaiement) => {
    switch (methode) {
      case 'orange_money':
      case 'mobile_money_orange': return 'Orange Money';
      case 'airtel_money':
      case 'mobile_money_airtel': return 'Airtel Money';
      case 'mpesa':
      case 'mobile_money_mpesa': return 'M-Pesa';
      case 'carte_bancaire': return 'Carte bancaire';
      case 'virement':
      case 'virement_bancaire': return 'Virement';
      default: return methode || 'Inconnu';
    }
  };

  // =============================================================================
  // FILTRAGE
  // =============================================================================

  const filteredPaiements = useMemo(() => {
    const now = new Date();
    
    return paiements.filter(p => {
      // Recherche
      if (searchTerm) {
        const search = searchTerm.toLowerCase();
        if (!p.ecole_nom.toLowerCase().includes(search) && 
            !(p.reference || '').toLowerCase().includes(search)) {
          return false;
        }
      }
      
      // Statut
      if (statutFilter && p.statut !== statutFilter) {
        return false;
      }
      
      // Méthode
      if (methodeFilter && (p.mode_paiement !== methodeFilter && p.methode !== methodeFilter)) {
        return false;
      }
      
      // Période
      const paymentDate = new Date(p.date_paiement);
      const daysDiff = Math.ceil((now.getTime() - paymentDate.getTime()) / (1000 * 60 * 60 * 24));
      
      if (periodeFilter === '7days' && daysDiff > 7) return false;
      if (periodeFilter === '30days' && daysDiff > 30) return false;
      if (periodeFilter === '90days' && daysDiff > 90) return false;
      
      return true;
    });
  }, [paiements, searchTerm, statutFilter, methodeFilter, periodeFilter]);

  // =============================================================================
  // STATISTIQUES
  // =============================================================================

  const stats = useMemo(() => {
    const confirmes = filteredPaiements.filter(p => p.statut === 'confirme');
    const enAttente = filteredPaiements.filter(p => p.statut === 'en_attente');
    const echoues = filteredPaiements.filter(p => p.statut === 'echoue');
    
    const totalConfirme = confirmes.reduce((sum, p) => sum + p.montant, 0);
    const totalEnAttente = enAttente.reduce((sum, p) => sum + p.montant, 0);

    return {
      totalConfirme,
      totalEnAttente,
      nbConfirmes: confirmes.length,
      nbEnAttente: enAttente.length,
      nbEchoues: echoues.length,
    };
  }, [filteredPaiements]);

  // Compter filtres actifs
  const activeFiltersCount = [statutFilter, methodeFilter].filter(Boolean).length;

  // =============================================================================
  // RENDER
  // =============================================================================

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center">
            <Receipt className="w-8 h-8 mr-3 text-green-600" />
            Historique des Paiements
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Suivi de tous les paiements des écoles
          </p>
        </div>
        <SuperAdminButton variant="outline" icon={Download}>
          Exporter CSV
        </SuperAdminButton>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <SuperAdminStats
          title="Revenus Confirmés"
          value={formatCurrency(stats.totalConfirme)}
          icon={TrendingUp}
          variant="success"
        />
        <SuperAdminStats
          title="En Attente"
          value={formatCurrency(stats.totalEnAttente)}
          icon={Clock}
          variant="warning"
        />
        <SuperAdminStats
          title="Paiements Confirmés"
          value={stats.nbConfirmes}
          icon={CheckCircle}
          variant="info"
        />
        <SuperAdminStats
          title="Échecs"
          value={stats.nbEchoues}
          icon={AlertTriangle}
          variant="error"
        />
      </div>

      {/* Filtres */}
      <SuperAdminCard>
        <div className="p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex-1 max-w-md">
              <SuperAdminInput
                placeholder="Rechercher par école ou référence..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                icon={Search}
              />
            </div>
            
            <div className="flex items-center gap-3">
              {/* Sélecteur de période rapide */}
              <div className="flex bg-gray-100 rounded-lg p-1">
                {(['7days', '30days', '90days', 'all'] as const).map((periode) => (
                  <button
                    key={periode}
                    onClick={() => setPeriodeFilter(periode)}
                    className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                      periodeFilter === periode
                        ? 'bg-white shadow text-blue-600'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    {periode === '7days' ? '7j' : 
                     periode === '30days' ? '30j' : 
                     periode === '90days' ? '90j' : 'Tout'}
                  </button>
                ))}
              </div>
              
              <SuperAdminButton 
                variant={showFilters ? "primary" : "outline"} 
                icon={Filter} 
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
              >
                Plus
                {activeFiltersCount > 0 && (
                  <span className="ml-2 px-2 py-0.5 text-xs bg-blue-100 text-blue-700 rounded-full">
                    {activeFiltersCount}
                  </span>
                )}
              </SuperAdminButton>
            </div>
          </div>

          {showFilters && (
            <div className="mt-4 pt-4 border-t border-gray-200 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Statut</label>
                <select
                  value={statutFilter}
                  onChange={(e) => setStatutFilter(e.target.value as StatutPaiement)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="">Tous les statuts</option>
                  <option value="confirme">Confirmé</option>
                  <option value="en_attente">En attente</option>
                  <option value="echoue">Échoué</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Méthode</label>
                <select
                  value={methodeFilter}
                  onChange={(e) => setMethodeFilter(e.target.value as ModePaiement)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="">Toutes les méthodes</option>
                  <option value="orange_money">Orange Money</option>
                  <option value="airtel_money">Airtel Money</option>
                  <option value="mpesa">M-Pesa</option>
                  <option value="carte_bancaire">Carte bancaire</option>
                  <option value="virement">Virement</option>
                </select>
              </div>
            </div>
          )}
        </div>
      </SuperAdminCard>

      {/* Liste des paiements */}
      <SuperAdminCard>
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">École</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Référence</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Méthode</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Montant</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredPaiements.map((paiement) => (
                  <tr key={paiement.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{formatDate(paiement.date_paiement)}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="h-8 w-8 rounded-lg bg-blue-100 flex items-center justify-center">
                          <School className="h-4 w-4 text-blue-600" />
                        </div>
                        <div className="ml-3">
                          <div className="text-sm font-medium text-gray-900">{paiement.ecole_nom}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <code className="text-xs bg-gray-100 px-2 py-1 rounded">
                        {paiement.reference}
                      </code>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center text-sm">
                        <span className="mr-2">{getMethodeIcon(paiement.methode)}</span>
                        {getMethodeLabel(paiement.methode)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-lg font-semibold text-gray-900">
                        {formatCurrency(paiement.montant, paiement.devise)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        paiement.statut === 'confirme' ? 'bg-green-100 text-green-800' :
                        paiement.statut === 'en_attente' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {paiement.statut === 'confirme' && <CheckCircle className="w-3 h-3 mr-1" />}
                        {paiement.statut === 'en_attente' && <Clock className="w-3 h-3 mr-1" />}
                        {paiement.statut === 'echoue' && <AlertTriangle className="w-3 h-3 mr-1" />}
                        {paiement.statut === 'confirme' ? 'Confirmé' :
                         paiement.statut === 'en_attente' ? 'En attente' : 'Échoué'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {!loading && filteredPaiements.length === 0 && (
          <div className="text-center py-12">
            <Receipt className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">Aucun paiement trouvé</h3>
          </div>
        )}
      </SuperAdminCard>
    </div>
  );
};

export default PaymentsHistory;
