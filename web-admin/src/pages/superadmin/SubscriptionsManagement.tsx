/**
 * 💳 SUBSCRIPTIONS MANAGEMENT - Gestion des abonnements
 * 
 * Version Premium - Alignée sur le Backend SuperAdmin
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
  School,
  ChevronRight,
  Edit,
  Loader2,
  Gift,
  ArrowUpRight,
  TrendingUp,
  History,
  Info
} from 'lucide-react';
import * as Tabs from '@radix-ui/react-tabs';
import {
  SuperAdminCard,
  SuperAdminButton,
  SuperAdminInput,
  SuperAdminStats
} from '../../components/ui/superadmin';

import { PACKS_CONFIG, getPackLabel } from '../../components/superadmin';
import type { Abonnement, PackAbonnement, StatutAbonnement } from '../../types/superadmin';
import { AbonnementService, DashboardService } from '../../services/EcoleService';
import type { DashboardSuperAdmin } from '../../types/superadmin';
import PromotionModal from '../../components/superadmin/PromotionModal';
import { useNotifications } from '../../hooks/useNotifications';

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
  const { showError, showSuccess } = useNotifications();
  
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
  const [showPromotionModal, setShowPromotionModal] = useState(false);

  // =============================================================================
  // CHARGEMENT
  // =============================================================================

  const fetchData = async () => {
    setLoading(true);
    setError(null);

    try {
      const [abRes, statsRes] = await Promise.all([
        AbonnementService.getAll({
          pack: packFilter || undefined,
          statut: statutFilter || undefined,
          limit: 100,
        }),
        DashboardService.getStats()
      ]);
      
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
    } catch (err: any) {
      console.error('Erreur:', err);
      const detail = err.response?.data?.detail;
      const message = typeof detail === 'string' ? detail : 'Erreur réseau lors du chargement des données.';
      setError(message);
      showError(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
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
      if (searchTerm && !ab.ecole_nom.toLowerCase().includes(searchTerm.toLowerCase())) return false;
      if (packFilter && ab.pack !== packFilter) return false;
      if (statutFilter && ab.statut !== statutFilter) return false;
      
      const daysLeft = getDaysUntilExpiration(ab.date_fin);
      if (expirationFilter === '7days' && daysLeft > 7) return false;
      if (expirationFilter === '30days' && daysLeft > 30) return false;
      if (expirationFilter === 'expired' && daysLeft >= 0) return false;
      
      return true;
    });
  }, [abonnements, searchTerm, packFilter, statutFilter, expirationFilter]);

  // =============================================================================
  // RENDER - Composants internes
  // =============================================================================

  const renderMetrics = () => {
    if (!globalStats) return null;
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <SuperAdminStats
          title="MRR (Revenu Mensuel)"
          value={`$${(globalStats.revenu_mensuel_usd || 0).toLocaleString()}`}
          icon={TrendingUp}
          variant="info"
          trend={{ value: globalStats.taux_croissance_mensuel || 0, isUp: (globalStats.taux_croissance_mensuel || 0) >= 0 }}
        />
        <SuperAdminStats
          title="Abonnements Actifs"
          value={globalStats.ecoles_actives}
          icon={CheckCircle}
          variant="success"
        />
        <SuperAdminStats
          title="Expirent sous 7j"
          value={globalStats.abonnements_expirant_7j}
          icon={AlertTriangle}
          variant="warning"
        />
        <SuperAdminStats
          title="Paiements en attente"
          value={globalStats.paiements_en_attente}
          icon={Clock}
          variant="error"
        />
      </div>
    );
  };

  const renderTable = () => (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-separate border-spacing-0">
        <thead className="bg-slate-50 dark:bg-slate-800/50">
          <tr>
            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200 dark:border-slate-700">École</th>
            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200 dark:border-slate-700">Pack & Tarif</th>
            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200 dark:border-slate-700">Échéance</th>
            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200 dark:border-slate-700">Statut</th>
            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200 dark:border-slate-700">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
          {filteredAbonnements.map((ab) => {
            const daysLeft = getDaysUntilExpiration(ab.date_fin);
            const isExpiringSoon = daysLeft > 0 && daysLeft <= 30;
            const isExpired = daysLeft < 0;

            return (
              <tr key={ab.id} className="group hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500/10 to-indigo-500/10 dark:from-blue-500/20 dark:to-indigo-500/20 flex items-center justify-center text-blue-600 border border-blue-200/50 dark:border-blue-800/50">
                      <School className="h-5 w-5" />
                    </div>
                    <div className="ml-4">
                      <div className="font-semibold text-slate-900 dark:text-white">{ab.ecole_nom}</div>
                      <div className="text-xs text-slate-500">{ab.ecole_province}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="space-y-1">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                      ab.pack === 'enterprise' 
                        ? 'bg-amber-100 text-amber-700 border border-amber-200' 
                        : ab.pack === 'pro' 
                        ? 'bg-purple-100 text-purple-700 border border-purple-200'
                        : 'bg-slate-100 text-slate-700 border border-slate-200'
                    }`}>
                      {getPackLabel(ab.pack)}
                    </span>
                    <div className="text-sm font-bold text-slate-900 dark:text-white">
                      ${ab.montant_mensuel} <small className="text-slate-500 font-normal">/mois</small>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm">
                  <div className="flex flex-col">
                    <span className="font-medium text-slate-700 dark:text-slate-300">{formatDate(ab.date_fin)}</span>
                    {isExpiringSoon && (
                      <span className="text-[10px] text-amber-600 font-bold flex items-center mt-1 animate-pulse">
                        <Clock className="w-3 h-3 mr-1" /> EXPIRE DANS {daysLeft}J
                      </span>
                    )}
                    {isExpired && (
                      <span className="text-[10px] text-red-600 font-bold flex items-center mt-1">
                        <AlertTriangle className="w-3 h-3 mr-1" /> EXPIRÉ
                      </span>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ring-1 ring-inset ${
                    ab.statut === 'actif' ? 'bg-emerald-50 text-emerald-700 ring-emerald-200' :
                    ab.statut === 'expire' ? 'bg-red-50 text-red-700 ring-red-200' :
                    ab.statut === 'essai' ? 'bg-blue-50 text-blue-700 ring-blue-200' :
                    'bg-slate-50 text-slate-700 ring-slate-200'
                  }`}>
                    <span className={`w-1.5 h-1.5 rounded-full mr-2 ${
                      ab.statut === 'actif' ? 'bg-emerald-500' :
                      ab.statut === 'expire' ? 'bg-red-500' :
                      ab.statut === 'essai' ? 'bg-blue-500' :
                      'bg-slate-400'
                    }`} />
                    {ab.statut === 'essai' ? 'Essai' : ab.statut.charAt(0).toUpperCase() + ab.statut.slice(1)}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => navigate(`/superadmin/ecoles/${ab.ecole_id}`)}
                      className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                      title="Détails"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                    <button
                      className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
                      title="Modifier"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {filteredAbonnements.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="h-20 w-20 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                <CreditCard className="h-10 w-10 text-slate-400" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Aucun résultat</h3>
            <p className="text-slate-500 text-sm max-w-xs">Ajustez vos filtres ou essayez une recherche différente.</p>
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-700 mb-2">
            <DollarSign className="w-3 h-3 mr-1" /> FINANCE & LICENCES
          </div>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight dark:text-white">
            Abonnements
          </h1>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl font-medium">
            Pilotez le cycle de vie des licences, surveillez les expirations et gérez les revenus récurrents.
          </p>
        </div>
        
        <div className="flex items-center gap-3">
            <SuperAdminButton
              variant="outline"
              icon={History}
              onClick={() => navigate('/superadmin/payments')}
              className="!border-slate-200 !text-slate-700"
            >
              Historique
            </SuperAdminButton>
            <SuperAdminButton
              variant="primary"
              icon={Gift}
              onClick={() => setShowPromotionModal(true)}
              className="!bg-gradient-to-r !from-indigo-600 !to-violet-600 !shadow-lg !shadow-indigo-200"
            >
              Offrir un essai
            </SuperAdminButton>
        </div>
      </div>

      {/* Metrics Section */}
      {renderMetrics()}

      {/* Main Content Area */}
      <Tabs.Root defaultValue="all" className="w-full">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
           <Tabs.List className="flex bg-slate-100/80 p-1 rounded-xl w-fit">
              <Tabs.Trigger 
                value="all" 
                className="px-6 py-2 text-sm font-bold rounded-lg data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:shadow-sm transition-all text-slate-600"
              >
                Tous
              </Tabs.Trigger>
              <Tabs.Trigger 
                value="active" 
                onClick={() => setStatutFilter('actif')}
                className="px-6 py-2 text-sm font-bold rounded-lg data-[state=active]:bg-white data-[state=active]:text-emerald-600 data-[state=active]:shadow-sm transition-all text-slate-600"
              >
                Actifs
              </Tabs.Trigger>
              <Tabs.Trigger 
                value="trials" 
                onClick={() => setStatutFilter('essai')}
                className="px-6 py-2 text-sm font-bold rounded-lg data-[state=active]:bg-white data-[state=active]:text-indigo-600 data-[state=active]:shadow-sm transition-all text-slate-600"
              >
                Essais
              </Tabs.Trigger>
              <Tabs.Trigger 
                value="expired" 
                onClick={() => setStatutFilter('expire')}
                className="px-6 py-2 text-sm font-bold rounded-lg data-[state=active]:bg-white data-[state=active]:text-red-600 data-[state=active]:shadow-sm transition-all text-slate-600"
              >
                Expirés
              </Tabs.Trigger>
           </Tabs.List>

           <div className="flex items-center gap-3">
              <div className="relative group">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                <input 
                  type="text"
                  placeholder="Rechercher..."
                  className="pl-10 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all w-full sm:w-64"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <button 
                onClick={() => setShowFilters(!showFilters)}
                className={`p-2 rounded-xl border transition-all ${showFilters ? 'bg-blue-50 border-blue-200 text-blue-600' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}
              >
                <Filter className="h-5 w-5" />
              </button>
              <button 
                onClick={fetchData}
                disabled={loading}
                className="p-2 bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-xl transition-all disabled:opacity-50"
              >
                <RefreshCw className={`h-5 w-5 ${loading ? 'animate-spin' : ''}`} />
              </button>
           </div>
        </div>

        {showFilters && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100 mb-6 animate-in fade-in zoom-in-95 duration-200">
                <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase ml-1">Pack</label>
                    <select 
                      className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                      value={packFilter}
                      onChange={(e) => setPackFilter(e.target.value as PackAbonnement)}
                    >
                        <option value="">Tous les packs</option>
                        <option value="starter">Starter</option>
                        <option value="pro">Pro</option>
                        <option value="enterprise">Enterprise</option>
                    </select>
                </div>
                <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase ml-1">Echéance</label>
                    <select 
                      className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                      value={expirationFilter}
                      onChange={(e) => setExpirationFilter(e.target.value as any)}
                    >
                        <option value="all">Toutes périodes</option>
                        <option value="7days">Moins de 7 jours</option>
                        <option value="30days">Moins de 30 jours</option>
                        <option value="expired">Déjà expirés</option>
                    </select>
                </div>
                <div className="flex items-end">
                    <button 
                      onClick={() => {
                        setPackFilter('');
                        setStatutFilter('');
                        setExpirationFilter('all');
                        setSearchTerm('');
                      }}
                      className="w-full py-2 text-sm font-bold text-slate-500 hover:text-slate-900 transition-colors"
                    >
                        Réinitialiser
                    </button>
                </div>
            </div>
        )}

        <SuperAdminCard noPadding className="shadow-xl shadow-slate-200/50 dark:shadow-none overflow-hidden border-slate-200/60 transition-all">
          {loading ? (
             <div className="flex flex-col items-center justify-center py-32 space-y-4">
                <div className="relative">
                    <div className="h-16 w-16 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
                    <CreditCard className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-6 w-6 text-blue-600/50" />
                </div>
                <div className="text-slate-500 font-bold text-sm tracking-widest animate-pulse">SYNCHRONISATION...</div>
             </div>
          ) : (
            <Tabs.Content value="all" className="outline-none focus:ring-0">
               {renderTable()}
            </Tabs.Content>
          )}
        </SuperAdminCard>
      </Tabs.Root>

      {/* Info Notice */}
      <div className="flex items-start gap-4 p-6 bg-blue-50/50 border border-blue-100 rounded-3xl">
        <div className="p-2 bg-blue-100 rounded-xl text-blue-600">
            <Info className="w-5 h-5" />
        </div>
        <div>
            <h4 className="font-bold text-blue-900">Conseil de gestion</h4>
            <p className="text-sm text-blue-700 font-medium leading-relaxed">
                Le MRR (Revenu Mensuel Récurrent) est calculé sur la base des abonnements actifs. 
                Les abonnements en période d'essai ne sont pas comptabilisés dans le revenu avant leur première confirmation de paiement.
            </p>
        </div>
      </div>

      {/* Modal Promotion */}
      <PromotionModal
        isOpen={showPromotionModal}
        onClose={() => setShowPromotionModal(false)}
        onSuccess={fetchData}
      />
    </div>
  );
};

export default SubscriptionsManagement;
