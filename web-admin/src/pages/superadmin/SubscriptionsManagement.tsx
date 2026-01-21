/**
 * 💳 SUBSCRIPTIONS MANAGEMENT - Gestion des abonnements
 * 
 * Page de gestion des abonnements avec :
 * - Liste des abonnements de toutes les écoles
 * - Filtres par pack, statut, expiration
 * - Actions : prolonger, modifier pack
 * - Alertes pour expirations imminentes
 * 
 * @author Taasisi Team
 * @version 1.0.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  CreditCard, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  Search,
  Filter,
  RefreshCw,
  DollarSign,
  School,
  ChevronRight,
  Edit,
  Loader2,
} from 'lucide-react';
import {
  SuperAdminCard,
  SuperAdminButton,
  SuperAdminInput,
  SuperAdminStats
} from '../../components/ui/SuperAdmin';

import { PACKS_CONFIG, getPackLabel } from '../../components/superadmin';
import type { Abonnement, PackAbonnement, StatutAbonnement } from '../../types/superadmin';
import { AbonnementService, DashboardService } from '../../services/EcoleService';
import type { DashboardSuperAdmin } from '../../types/superadmin';

// =============================================================================
// TYPES LOCAUX
// =============================================================================

interface AbonnementWithEcole extends Abonnement {
  ecole_nom: string;
  ecole_province: string;
}

// =============================================================================
// COMPOSANT
// =============================================================================

const SubscriptionsManagement: React.FC = () => {
  const navigate = useNavigate();
  
  // États
  const [abonnements, setAbonnements] = useState<AbonnementWithEcole[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [globalStats, setGlobalStats] = useState<DashboardSuperAdmin | null>(null);
  
  // Filtres
  const [searchTerm, setSearchTerm] = useState('');
  const [packFilter, setPackFilter] = useState<PackAbonnement | ''>('');
  const [statutFilter, setStatutFilter] = useState<StatutAbonnement | ''>('');
  const [expirationFilter, setExpirationFilter] = useState<'all' | '7days' | '30days' | 'expired'>('all');
  const [showFilters, setShowFilters] = useState(false);

  // =============================================================================
  // CHARGEMENT
  // =============================================================================

  const fetchAbonnements = async () => {
    setLoading(true);
    setError(null);

    try {
      // Appels parallèles
      const [abRes, statsRes] = await Promise.all([
        AbonnementService.getAll({
          pack: packFilter || undefined,
          statut: statutFilter || undefined,
          limit: 100,
        }),
        DashboardService.getStats()
      ]);
      
      // Le backend retourne déjà les données au bon format
      const abonnementsData: AbonnementWithEcole[] = abRes.abonnements.map((ab) => ({
        ...ab,
        ecole_nom: ab.ecole_nom || 'N/A',
        ecole_province: ab.ecole_province || 'N/A',
        montant_mensuel: ab.montant_mensuel || PACKS_CONFIG[ab.pack as PackAbonnement]?.prix_mensuel_usd || 0,
        devise: 'USD' as const,
        auto_renouvellement: ab.auto_renouvellement ?? true,
      }));

      setAbonnements(abonnementsData);
      setGlobalStats(statsRes);
    } catch (err: unknown) {
      console.error('Erreur:', err);
      const detail = (err as { response?: { data?: { detail?: string } } }).response?.data?.detail;
      setError(typeof detail === 'string' ? detail : 'Erreur lors du chargement des abonnements.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAbonnements();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [packFilter, statutFilter]);

  // =============================================================================
  // HELPERS
  // =============================================================================

  const getDaysUntilExpiration = (dateFin: string): number => {
    const expiration = new Date(dateFin);
    const now = new Date();
    return Math.ceil((expiration.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // =============================================================================
  // FILTRAGE
  // =============================================================================

  const filteredAbonnements = useMemo(() => {
    return abonnements.filter(ab => {
      // Recherche
      if (searchTerm && !ab.ecole_nom.toLowerCase().includes(searchTerm.toLowerCase())) {
        return false;
      }
      
      // Pack
      if (packFilter && ab.pack !== packFilter) {
        return false;
      }
      
      // Statut
      if (statutFilter && ab.statut !== statutFilter) {
        return false;
      }
      
      // Expiration
      const daysLeft = getDaysUntilExpiration(ab.date_fin);
      if (expirationFilter === '7days' && daysLeft > 7) return false;
      if (expirationFilter === '30days' && daysLeft > 30) return false;
      if (expirationFilter === 'expired' && daysLeft >= 0) return false;
      
      return true;
    });
  }, [abonnements, searchTerm, packFilter, statutFilter, expirationFilter]);

  // =============================================================================
  // STATISTIQUES
  // =============================================================================

  // Statistiques
  const stats = useMemo(() => {
    if (globalStats) {
      return {
        actifs: globalStats.ecoles_actives, // On pourrait utiliser total_abonnements si dispo, mais ecoles_actives est un bon proxy
        expires: globalStats.ecoles_suspendues, // Proxy pour expirés
        expirantBientot: globalStats.abonnements_expirant_30j,
        revenuMensuel: globalStats.revenu_mensuel_usd || 0
      };
    }

    const actifs = abonnements.filter(a => a.statut === 'actif').length;
    const expires = abonnements.filter(a => a.statut === 'expire').length;
    const expirantBientot = abonnements.filter(a => {
      const days = getDaysUntilExpiration(a.date_fin);
      return days > 0 && days <= 30;
    }).length;
    const revenuMensuel = abonnements
      .filter(a => a.statut === 'actif')
      .reduce((sum, a) => sum + a.montant_mensuel, 0);

    return { actifs, expires, expirantBientot, revenuMensuel };
  }, [abonnements, globalStats]);

  // Compter filtres actifs
  const activeFiltersCount = [packFilter, statutFilter, expirationFilter !== 'all'].filter(Boolean).length;

  // =============================================================================
  // RENDER
  // =============================================================================

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center">
            <CreditCard className="w-8 h-8 mr-3 text-blue-600" />
            Gestion des Abonnements
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Suivez et gérez les abonnements de toutes les écoles
          </p>
        </div>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <SuperAdminStats
          title="Abonnements Actifs"
          value={stats.actifs}
          icon={CheckCircle}
          variant="success"
        />
        <SuperAdminStats
          title="Expirent sous 30j"
          value={stats.expirantBientot}
          icon={AlertTriangle}
          variant="warning"
        />
        <SuperAdminStats
          title="Expirés"
          value={stats.expires}
          icon={Clock}
          variant="error"
        />
        <SuperAdminStats
          title="Revenu Mensuel"
          value={`$${stats.revenuMensuel.toLocaleString()}`}
          icon={DollarSign}
          variant="info"
        />
      </div>

      {/* Filtres */}
      <SuperAdminCard>
        <div className="p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex-1 max-w-md">
              <SuperAdminInput
                placeholder="Rechercher une école..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                icon={Search}
              />
            </div>
            
            <div className="flex items-center gap-3">
              <SuperAdminButton 
                variant={showFilters ? "primary" : "outline"} 
                icon={Filter} 
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
              >
                Filtres
                {activeFiltersCount > 0 && (
                  <span className="ml-2 px-2 py-0.5 text-xs bg-blue-100 text-blue-700 rounded-full">
                    {activeFiltersCount}
                  </span>
                )}
              </SuperAdminButton>
              
              <SuperAdminButton 
                variant="outline" 
                icon={RefreshCw} 
                size="sm"
                onClick={fetchAbonnements}
              >
                Actualiser
              </SuperAdminButton>
            </div>
          </div>

          {showFilters && (
            <div className="mt-4 pt-4 border-t border-gray-200 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Pack</label>
                <select
                  value={packFilter}
                  onChange={(e) => setPackFilter(e.target.value as PackAbonnement)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="">Tous les packs</option>
                  <option value="starter">Starter</option>
                  <option value="pro">Pro</option>
                  <option value="enterprise">Enterprise</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Statut</label>
                <select
                  value={statutFilter}
                  onChange={(e) => setStatutFilter(e.target.value as StatutAbonnement)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="">Tous les statuts</option>
                  <option value="actif">Actif</option>
                  <option value="expire">Expiré</option>
                  <option value="essai">Période d'essai</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Expiration</label>
                <select
                  value={expirationFilter}
                  onChange={(e) => setExpirationFilter(e.target.value as 'all' | '7days' | '30days' | 'expired')}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="all">Tous</option>
                  <option value="7days">Expire dans 7 jours</option>
                  <option value="30days">Expire dans 30 jours</option>
                  <option value="expired">Déjà expirés</option>
                </select>
              </div>
            </div>
          )}
        </div>
      </SuperAdminCard>

      {/* Liste des abonnements */}
      <SuperAdminCard>
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <AlertTriangle className="mx-auto h-12 w-12 text-red-400" />
            <p className="mt-2 text-gray-600">{error}</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">École</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Pack</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tarif</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Expiration</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Statut</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredAbonnements.map((ab) => {
                  const daysLeft = getDaysUntilExpiration(ab.date_fin);
                  const isExpiringSoon = daysLeft > 0 && daysLeft <= 30;
                  const isExpired = daysLeft < 0;

                  return (
                    <tr key={ab.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                            <School className="h-5 w-5 text-white" />
                          </div>
                          <div className="ml-4">
                            <div className="font-medium text-gray-900">{ab.ecole_nom}</div>
                            <div className="text-sm text-gray-500">{ab.ecole_province}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium ${
                          ab.pack === 'enterprise' 
                            ? 'bg-gradient-to-r from-amber-100 to-orange-100 text-orange-800' 
                            : ab.pack === 'pro' 
                            ? 'bg-purple-100 text-purple-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}>
                          {getPackLabel(ab.pack)}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-lg font-semibold text-gray-900">
                          ${ab.montant_mensuel}
                        </span>
                        <span className="text-sm text-gray-500">/mois</span>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <div className="text-sm text-gray-900">{formatDate(ab.date_fin)}</div>
                          {isExpiringSoon && (
                            <div className="text-xs text-amber-600 flex items-center mt-1">
                              <AlertTriangle className="w-3 h-3 mr-1" />
                              {daysLeft} jour(s) restants
                            </div>
                          )}
                          {isExpired && (
                            <div className="text-xs text-red-600 flex items-center mt-1">
                              <Clock className="w-3 h-3 mr-1" />
                              Expiré depuis {Math.abs(daysLeft)} jours
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          ab.statut === 'actif' ? 'bg-green-100 text-green-800' :
                          ab.statut === 'expire' ? 'bg-red-100 text-red-800' :
                          ab.statut === 'essai' ? 'bg-blue-100 text-blue-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {ab.statut === 'actif' && <CheckCircle className="w-3 h-3 mr-1" />}
                          {ab.statut === 'expire' && <Clock className="w-3 h-3 mr-1" />}
                          {ab.statut.charAt(0).toUpperCase() + ab.statut.slice(1)}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <SuperAdminButton
                            variant="outline"
                            size="sm"
                            onClick={() => navigate(`/superadmin/ecoles/${ab.ecole_id}`)}
                          >
                            <ChevronRight className="h-4 w-4" />
                          </SuperAdminButton>
                          <SuperAdminButton
                            variant="outline"
                            size="sm"
                            icon={Edit}
                          >
                            Modifier
                          </SuperAdminButton>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {!loading && filteredAbonnements.length === 0 && (
          <div className="text-center py-12">
            <CreditCard className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">Aucun abonnement trouvé</h3>
          </div>
        )}
      </SuperAdminCard>
    </div>
  );
};

export default SubscriptionsManagement;
