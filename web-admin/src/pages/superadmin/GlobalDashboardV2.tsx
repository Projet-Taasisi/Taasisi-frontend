/**
 * 📊 GLOBAL DASHBOARD - Tableau de bord SuperAdmin
 * 
 * Dashboard principal avec :
 * - KPIs temps réel
 * - Graphiques de tendances
 * - Alertes importantes
 * - Accès rapides
 * 
 * @author Taasisi Team
 * @version 2.0.0 - Version améliorée avec graphiques
 */

import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  School, 
  Users, 
  DollarSign, 
  AlertTriangle,
  Activity,
  Megaphone,
  Shield,
  ArrowUpRight,
  ChevronRight,
  Loader2,
  RefreshCw,
  MapPin,
  Ban,
  CreditCard
} from 'lucide-react';
import {
  SuperAdminCard,
  SuperAdminButton
} from '../../components/ui/superadmin';

import type { DashboardSuperAdmin } from '../../types/superadmin';
import { DashboardService } from '../../services/EcoleService';
import { useSuperAdminPermissions } from '../../hooks/useSuperAdminPermissions';

// =============================================================================
// COMPOSANTS INTERNES
// =============================================================================

interface MiniChartProps {
  data: number[];
  color: string;
}

const MiniChart: React.FC<MiniChartProps> = ({ data, color }) => {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;

  return (
    <div className="flex items-end gap-1 h-12">
      {data.map((value, i) => (
        <div
          key={i}
          className={`w-2 rounded-t ${color}`}
          style={{
            height: `${((value - min) / range) * 100}%`,
            minHeight: '4px',
          }}
        />
      ))}
    </div>
  );
};

interface AlertCardProps {
  type: 'warning' | 'error' | 'info';
  title: string;
  description: string;
  action?: { label: string; onClick: () => void };
}

const AlertCard: React.FC<AlertCardProps> = ({ type, title, description, action }) => {
  const colors = {
    warning: 'bg-amber-50 border-amber-200 text-amber-800',
    error: 'bg-red-50 border-red-200 text-red-800',
    info: 'bg-blue-50 border-blue-200 text-blue-800',
  };

  const icons = {
    warning: AlertTriangle,
    error: Ban,
    info: Activity,
  };

  const Icon = icons[type];

  return (
    <div className={`p-4 rounded-lg border ${colors[type]}`}>
      <div className="flex items-start gap-3">
        <Icon className="w-5 h-5 flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <h4 className="font-medium">{title}</h4>
          <p className="text-sm mt-1 opacity-80">{description}</p>
          {action && (
            <button
              onClick={action.onClick}
              className="text-sm font-medium mt-2 flex items-center gap-1 hover:underline"
            >
              {action.label}
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

// =============================================================================
// COMPOSANT PRINCIPAL
// =============================================================================

const GlobalDashboardV2: React.FC = () => {
  const navigate = useNavigate();
  
  // Permissions SuperAdmin
  const { hasPermission } = useSuperAdminPermissions();
  
  // États
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<DashboardSuperAdmin | null>(null);
  const [lastRefresh, setLastRefresh] = useState<Date>(new Date());

  // =============================================================================
  // CHARGEMENT
  // =============================================================================

  const fetchStats = async () => {
    setLoading(true);
    
    try {
      // Appel API réel pour les statistiques
      const response: any = await DashboardService.getStats();
      
      // Transformation du format Backend (imbriqué) vers Format Frontend (plat)
      const transformedStats: DashboardSuperAdmin = {
        ...response.kpis,
        revenu_mensuel_usd: response.kpis.mrr_usd,
        abonnements_expirant_bientot: response.alertes?.abonnements_expirent_7j || 0,
        paiements_en_attente: response.alertes?.tickets_support_ouverts || 0,
        ecoles_par_province: (response.repartition_geographique || []).reduce((acc: any, curr: any) => {
          acc[curr.province] = curr.ecoles;
          return acc;
        }, {}),
        ecoles_par_pack: response.ecoles_par_pack || {},
        alertes: [],
        revenu_mensuel_devise: "USD",
        taux_croissance_mensuel: response.croissance?.revenus_mois_percent || 0,
        impaye_total: 0,
        croissance_mensuelle_pourcent: response.croissance?.revenus_mois_percent || 0,
      } as DashboardSuperAdmin;

      setStats(transformedStats);
      setLastRefresh(new Date());
    } catch (err) {
      console.error('Erreur chargement dashboard:', err);
      // Fallback sur des données vides en cas d'erreur
      setStats(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  // =============================================================================
  // DONNÉES DÉRIVÉES
  // =============================================================================

  // Données fictives pour les graphiques (à remplacer par vraies données)
  const chartData = {
    ecoles: [35, 38, 40, 42, 43, 45, 47],
    revenus: [6200, 6800, 7100, 7500, 7900, 8200, 8540],
    eleves: [10200, 10800, 11200, 11600, 12000, 12200, 12450],
  };

  const alerts = useMemo(() => {
    if (!stats) return [];
    
    const list = [];
    
    if (stats.abonnements_expirant_bientot && stats.abonnements_expirant_bientot > 0) {
      list.push({
        type: 'warning' as const,
        title: `${stats.abonnements_expirant_bientot} abonnements expirent bientôt`,
        description: 'Des écoles ont des abonnements qui expirent dans les 30 prochains jours.',
        action: {
          label: 'Voir les abonnements',
          onClick: () => navigate('/superadmin/subscriptions'),
        },
      });
    }
    
    if (stats.paiements_en_attente && stats.paiements_en_attente > 0) {
      list.push({
        type: 'info' as const,
        title: `${stats.paiements_en_attente} paiements en attente`,
        description: 'Des paiements sont en attente de confirmation.',
        action: {
          label: 'Voir les paiements',
          onClick: () => navigate('/superadmin/payments'),
        },
      });
    }
    
    if (stats.ecoles_suspendues > 0) {
      list.push({
        type: 'error' as const,
        title: `${stats.ecoles_suspendues} écoles suspendues`,
        description: 'Ces écoles nécessitent attention.',
        action: {
          label: 'Voir les écoles',
          onClick: () => navigate('/superadmin/ecoles'),
        },
      });
    }
    
    return list;
  }, [stats, navigate]);

  // =============================================================================
  // RENDER
  // =============================================================================

  if (loading && !stats) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-12 w-12 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center">
            <Activity className="w-8 h-8 mr-3 text-blue-600" />
            Tableau de Bord
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Vue d'ensemble du réseau Taasisi
          </p>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-500">
            Dernière mise à jour: {lastRefresh?.toLocaleTimeString('fr-FR') || '--:--'}
          </span>
          <SuperAdminButton 
            variant="outline" 
            icon={RefreshCw}
            onClick={fetchStats}
            disabled={loading}
          >
            Actualiser
          </SuperAdminButton>
        </div>
      </div>

      {/* KPIs principaux */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <SuperAdminCard className="p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Écoles</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                {stats?.total_ecoles}
              </p>
              <p className="text-sm text-green-600 flex items-center mt-2">
                <ArrowUpRight className="w-4 h-4 mr-1" />
                +12% ce mois
              </p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <School className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <div className="mt-4">
            <MiniChart data={chartData.ecoles} color="bg-blue-500" />
          </div>
        </SuperAdminCard>

        <SuperAdminCard className="p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Élèves</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                {stats?.total_eleves?.toLocaleString() || '0'}
              </p>
              <p className="text-sm text-green-600 flex items-center mt-2">
                <ArrowUpRight className="w-4 h-4 mr-1" />
                +8% ce mois
              </p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <Users className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <div className="mt-4">
            <MiniChart data={chartData.eleves} color="bg-green-500" />
          </div>
        </SuperAdminCard>

        <SuperAdminCard className="p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-500">Revenu Mensuel</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                ${stats?.revenu_mensuel_usd?.toLocaleString() || '0'}
              </p>
              <p className="text-sm text-green-600 flex items-center mt-2">
                <ArrowUpRight className="w-4 h-4 mr-1" />
                +15% ce mois
              </p>
            </div>
            <div className="p-3 bg-emerald-100 rounded-lg">
              <DollarSign className="w-6 h-6 text-emerald-600" />
            </div>
          </div>
          <div className="mt-4">
            <MiniChart data={chartData.revenus} color="bg-emerald-500" />
          </div>
        </SuperAdminCard>

        <SuperAdminCard className="p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-500">Enseignants</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                {stats?.total_enseignants}
              </p>
              <p className="text-sm text-green-600 flex items-center mt-2">
                <ArrowUpRight className="w-4 h-4 mr-1" />
                +5% ce mois
              </p>
            </div>
            <div className="p-3 bg-purple-100 rounded-lg">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </SuperAdminCard>
      </div>

      {/* Contenu principal */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Colonne principale */}
        <div className="lg:col-span-2 space-y-6">
          {/* Alertes */}
          {alerts.length > 0 && (
            <SuperAdminCard>
              <div className="p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <AlertTriangle className="w-5 h-5 mr-2 text-amber-500" />
                  Alertes
                </h2>
                <div className="space-y-3">
                  {alerts.map((alert, i) => (
                    <AlertCard key={i} {...alert} />
                  ))}
                </div>
              </div>
            </SuperAdminCard>
          )}

          {/* Répartition par province */}
          <SuperAdminCard>
            <div className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <MapPin className="w-5 h-5 mr-2 text-blue-600" />
                Écoles par Province
              </h2>
              <div className="space-y-3">
                {stats && Object.entries(stats.ecoles_par_province)
                  .sort((a, b) => b[1] - a[1])
                  .map(([province, count]) => (
                    <div key={province} className="flex items-center">
                      <span className="w-32 text-sm text-gray-600 truncate">{province}</span>
                      <div className="flex-1 mx-4">
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-blue-500 rounded-full"
                            style={{
                              width: `${(count / stats.total_ecoles) * 100}%`,
                            }}
                          />
                        </div>
                      </div>
                      <span className="text-sm font-medium text-gray-900">{count}</span>
                    </div>
                  ))}
              </div>
            </div>
          </SuperAdminCard>

          {/* Répartition par pack */}
          <SuperAdminCard>
            <div className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <CreditCard className="w-5 h-5 mr-2 text-purple-600" />
                Écoles par Pack
              </h2>
              <div className="grid grid-cols-3 gap-4">
                {stats && Object.entries(stats.ecoles_par_pack).map(([pack, count]) => (
                  <div
                    key={pack}
                    className={`p-4 rounded-lg border-2 text-center ${
                      pack === 'enterprise'
                        ? 'border-amber-200 bg-amber-50'
                        : pack === 'pro'
                        ? 'border-purple-200 bg-purple-50'
                        : 'border-blue-200 bg-blue-50'
                    }`}
                  >
                    <div className="text-2xl font-bold">{count}</div>
                    <div className="text-sm capitalize">{pack}</div>
                  </div>
                ))}
              </div>
            </div>
          </SuperAdminCard>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Statuts des écoles */}
          <SuperAdminCard>
            <div className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Statut des Écoles
              </h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-green-500 rounded-full mr-3" />
                    <span className="text-gray-600">Actives</span>
                  </div>
                  <span className="font-semibold">{stats?.ecoles_actives}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-red-500 rounded-full mr-3" />
                    <span className="text-gray-600">Suspendues</span>
                  </div>
                  <span className="font-semibold">{stats?.ecoles_suspendues}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-amber-500 rounded-full mr-3" />
                    <span className="text-gray-600">En attente</span>
                  </div>
                  <span className="font-semibold">{stats?.ecoles_en_attente}</span>
                </div>
              </div>
            </div>
          </SuperAdminCard>

          {/* Accès rapides */}
          <SuperAdminCard>
            <div className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Accès Rapides
              </h2>
              <div className="space-y-2">
                {hasPermission('ecoles_create') && (
                  <SuperAdminButton
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => navigate('/superadmin/ecoles/create')}
                  >
                    <School className="w-4 h-4 mr-2" />
                    Nouvelle école
                  </SuperAdminButton>
                )}
                {hasPermission('broadcast') && (
                  <SuperAdminButton
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => navigate('/superadmin/broadcast')}
                  >
                    <Megaphone className="w-4 h-4 mr-2" />
                    Envoyer une annonce
                  </SuperAdminButton>
                )}
                {hasPermission('audit_logs') && (
                  <SuperAdminButton
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => navigate('/superadmin/audit-logs')}
                  >
                    <Shield className="w-4 h-4 mr-2" />
                    Logs d'audit
                  </SuperAdminButton>
                )}
                {hasPermission('team_management') && (
                  <SuperAdminButton
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => navigate('/superadmin/team')}
                  >
                    <Users className="w-4 h-4 mr-2" />
                    Gestion équipe
                  </SuperAdminButton>
                )}
              </div>
            </div>
          </SuperAdminCard>
        </div>
      </div>
    </div>
  );
};

export default GlobalDashboardV2;
