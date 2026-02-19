/**
 * 🏫 SCHOOLS MANAGEMENT - Gestion des écoles avec filtres avancés
 * 
 * Page de liste des écoles avec :
 * - Filtres par province RDC, pack, statut
 * - Recherche textuelle
 * - Actions en lot
 * - Boutons suspendre/réactiver
 * - Appel API réel via EcoleService
 * 
 * @author Taasisi Team
 * @version 2.0.0 - Refactorisé pour backend SuperAdmin
 */

import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Search, 
  Plus, 
  Filter, 
  Eye, 
  School, 
  Users, 
  MapPin, 
  CheckCircle,
  AlertTriangle,
  Ban,
  RotateCcw,
  RefreshCw,
  Loader2,
  CreditCard,
  X
} from 'lucide-react';
import {
  SuperAdminCard,
  SuperAdminButton,
  SuperAdminInput,
  SuperAdminStats
} from '../../components/ui/superadmin';
import { useNotifications } from '../../hooks/useNotifications';

// Composants SuperAdmin
import { 
  SuspendReactivateModal,
  PROVINCES_RDC,
  getStatutColor,
  getStatutLabel,
  getPackLabel
} from '../../components/superadmin';
import type { 
  Ecole, 
  EcoleFilters, 
  ProvinceRDC, 
  PackAbonnement, 
  StatutEcole 
} from '../../types/superadmin';

// Service API
import { EcoleService, DashboardService } from '../../services/EcoleService';
import type { DashboardSuperAdmin } from '../../types/superadmin';

// =============================================================================
// COMPOSANT
// =============================================================================

const SchoolsManagement: React.FC = () => {
  const navigate = useNavigate();
  const { showSuccess } = useNotifications();
  
  // États des données
  const [ecoles, setEcoles] = useState<Ecole[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [totalCount, setTotalCount] = useState(0);
  const [globalStats, setGlobalStats] = useState<DashboardSuperAdmin | null>(null);
  
  // États des filtres
  const [filters, setFilters] = useState<EcoleFilters>({
    page: 1,
    limit: 20,
    province: undefined,
    statut: undefined,
    pack: undefined,
    recherche: '',
  });
  const [showFilters, setShowFilters] = useState(false);
  
  // États de sélection
  const [selectedEcoles, setSelectedEcoles] = useState<number[]>([]);
  
  // États des modals
  const [suspendModal, setSuspendModal] = useState<{ show: boolean; ecole: Ecole | null }>({
    show: false,
    ecole: null,
  });
  const [reactivateModal, setReactivateModal] = useState<{ show: boolean; ecole: Ecole | null }>({
    show: false,
    ecole: null,
  });

  // =============================================================================
  // CHARGEMENT DES DONNÉES
  // =============================================================================

  const fetchEcoles = async () => {
    setLoading(true);
    setError(null);

    try {
      const [ecolesRes, statsRes] = await Promise.all([
        EcoleService.getAll(filters),
        DashboardService.getStats()
      ]);
      
      setEcoles(ecolesRes.ecoles);
      setTotalCount(ecolesRes.total);
      setGlobalStats(statsRes);
    } catch (err: unknown) {
      console.error('Erreur chargement écoles:', err);
      setError('Erreur lors du chargement des écoles. Veuillez réessayer.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEcoles();
  }, [filters]);

  // =============================================================================
  // STATISTIQUES
  // =============================================================================

  // Statistiques
  const stats = useMemo(() => {
    if (globalStats) {
      return {
        actives: globalStats.ecoles_actives,
        suspendues: globalStats.ecoles_suspendues,
        enAttente: globalStats.ecoles_en_attente,
        totalEleves: globalStats.total_eleves
      };
    }

    // Fallback sur les données locales si le dashboard échoue
    const actives = ecoles.filter(e => e.statut === 'actif').length;
    const suspendues = ecoles.filter(e => e.statut === 'suspendu').length;
    const enAttente = ecoles.filter(e => e.statut === 'en_attente').length;
    const totalEleves = ecoles.reduce((sum, e) => sum + e.nombre_eleves, 0);

    return { actives, suspendues, enAttente, totalEleves };
  }, [ecoles, globalStats]);

  // =============================================================================
  // HANDLERS
  // =============================================================================

  const handleSearch = (value: string) => {
    setFilters(prev => ({ ...prev, recherche: value, page: 1 }));
  };

  const handleFilterChange = <K extends keyof EcoleFilters>(key: K, value: EcoleFilters[K]) => {
    setFilters(prev => ({ ...prev, [key]: value || undefined, page: 1 }));
  };

  const clearFilters = () => {
    setFilters({
      page: 1,
      limit: 20,
      province: undefined,
      statut: undefined,
      pack: undefined,
      recherche: '',
    });
  };

  const handleSelectEcole = (id: number) => {
    setSelectedEcoles(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedEcoles.length === ecoles.length) {
      setSelectedEcoles([]);
    } else {
      setSelectedEcoles(ecoles.map(e => e.id));
    }
  };

  const handleSchoolUpdated = (updatedEcole: Ecole) => {
    setEcoles(prev => prev.map(e => e.id === updatedEcole.id ? updatedEcole : e));
    setSuspendModal({ show: false, ecole: null });
    setReactivateModal({ show: false, ecole: null });
    showSuccess('Succès', `L'école ${updatedEcole.nom} a été mise à jour.`);
  };

  // Compter les filtres actifs
  const activeFiltersCount = [
    filters.province,
    filters.statut,
    filters.pack,
  ].filter(Boolean).length;

  // =============================================================================
  // RENDER
  // =============================================================================

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center">
            <School className="w-8 h-8 mr-3 text-blue-600" />
            Gestion des Écoles
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            {totalCount} écoles dans le système Taasisi
          </p>
        </div>
        <SuperAdminButton 
          variant="primary" 
          icon={Plus}
          onClick={() => navigate('/superadmin/ecoles/create')}
        >
          Nouvelle École
        </SuperAdminButton>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <SuperAdminStats
          title="Total Écoles"
          value={totalCount}
          icon={School}
          variant="default"
        />
        <SuperAdminStats
          title="Écoles Actives"
          value={stats.actives}
          icon={CheckCircle}
          variant="success"
        />
        <SuperAdminStats
          title="Suspendues"
          value={stats.suspendues}
          icon={Ban}
          variant="error"
        />
        <SuperAdminStats
          title="Total Élèves"
          value={(stats.totalEleves ?? 0).toLocaleString()}
          icon={Users}
          variant="info"
        />
      </div>

      {/* Filtres et recherche */}
      <SuperAdminCard>
        <div className="p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Barre de recherche */}
            <div className="flex-1 max-w-md">
              <SuperAdminInput
                placeholder="Rechercher par nom, ville..."
                value={filters.recherche || ''}
                onChange={(e) => handleSearch(e.target.value)}
                icon={Search}
              />
            </div>
            
            {/* Boutons de filtre */}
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
                onClick={fetchEcoles}
              >
                Actualiser
              </SuperAdminButton>
            </div>
          </div>

          {/* Panneau de filtres avancés */}
          {showFilters && (
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Filtre Province */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Province
                  </label>
                  <select
                    value={filters.province || ''}
                    onChange={(e) => handleFilterChange('province', e.target.value as ProvinceRDC)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Toutes les provinces</option>
                    {PROVINCES_RDC.map(province => (
                      <option key={province} value={province}>{province}</option>
                    ))}
                  </select>
                </div>

                {/* Filtre Statut */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Statut
                  </label>
                  <select
                    value={filters.statut || ''}
                    onChange={(e) => handleFilterChange('statut', e.target.value as StatutEcole)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Tous les statuts</option>
                    <option value="actif">Actif</option>
                    <option value="suspendu">Suspendu</option>
                    <option value="en_attente">En attente</option>
                  </select>
                </div>

                {/* Filtre Pack */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Pack d'abonnement
                  </label>
                  <select
                    value={filters.pack || ''}
                    onChange={(e) => handleFilterChange('pack', e.target.value as PackAbonnement)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Tous les packs</option>
                    <option value="starter">Starter</option>
                    <option value="pro">Pro</option>
                    <option value="enterprise">Enterprise</option>
                  </select>
                </div>
              </div>

              {/* Bouton effacer */}
              {activeFiltersCount > 0 && (
                <div className="mt-4">
                  <button
                    onClick={clearFilters}
                    className="text-sm text-blue-600 hover:text-blue-800 flex items-center"
                  >
                    <X className="w-4 h-4 mr-1" />
                    Effacer tous les filtres
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </SuperAdminCard>

      {/* Actions en lot */}
      {selectedEcoles.length > 0 && (
        <SuperAdminCard variant="elevated">
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-blue-700 dark:text-blue-300">
                {selectedEcoles.length} école(s) sélectionnée(s)
              </span>
              <div className="flex items-center gap-2">
                <SuperAdminButton variant="outline" size="sm">
                  Exporter
                </SuperAdminButton>
                <SuperAdminButton 
                  variant="outline" 
                  size="sm"
                  onClick={() => setSelectedEcoles([])}
                >
                  Désélectionner
                </SuperAdminButton>
              </div>
            </div>
          </div>
        </SuperAdminCard>
      )}

      {/* Tableau des écoles */}
      <SuperAdminCard>
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
            <span className="ml-3 text-gray-600">Chargement des écoles...</span>
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <AlertTriangle className="mx-auto h-12 w-12 text-red-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">{error}</h3>
            <SuperAdminButton 
              variant="primary" 
              className="mt-4"
              onClick={fetchEcoles}
            >
              Réessayer
            </SuperAdminButton>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-800">
                <tr>
                  <th className="px-6 py-3 text-left">
                    <input
                      type="checkbox"
                      checked={selectedEcoles.length === ecoles.length && ecoles.length > 0}
                      onChange={handleSelectAll}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    École
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Localisation
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Pack
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Effectifs
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Statut
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
                {ecoles.map((ecole) => (
                  <tr key={ecole.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                    <td className="px-6 py-4">
                      <input
                        type="checkbox"
                        checked={selectedEcoles.includes(ecole.id)}
                        onChange={() => handleSelectEcole(ecole.id)}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                            <span className="text-white font-bold">
                              {ecole.nom.charAt(0)}
                            </span>
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900 dark:text-white">
                            {ecole.nom}
                          </div>
                          <div className="text-sm text-gray-500">
                            {ecole.admin_email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center text-sm text-gray-900 dark:text-white">
                        <MapPin className="h-4 w-4 mr-1 text-gray-400" />
                        <div>
                          <div>{ecole.ville}</div>
                          <div className="text-xs text-gray-500">{ecole.province}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium ${
                        ecole.pack === 'enterprise' 
                          ? 'bg-gradient-to-r from-amber-100 to-orange-100 text-orange-800' 
                          : ecole.pack === 'pro' 
                          ? 'bg-purple-100 text-purple-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}>
                        <CreditCard className="w-3 h-3 mr-1" />
                        {getPackLabel(ecole.pack)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900 dark:text-white">
                        <div className="flex items-center mb-1">
                          <Users className="h-3 w-3 mr-1 text-blue-500" />
                          {ecole.nombre_eleves} élèves
                        </div>
                        <div className="flex items-center text-xs text-gray-500">
                          {ecole.nombre_enseignants} enseignants
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatutColor(ecole.statut)}`}>
                        {ecole.statut === 'actif' && <CheckCircle className="w-3 h-3 mr-1" />}
                        {ecole.statut === 'suspendu' && <Ban className="w-3 h-3 mr-1" />}
                        {ecole.statut === 'en_attente' && <AlertTriangle className="w-3 h-3 mr-1" />}
                        {getStatutLabel(ecole.statut)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <SuperAdminButton 
                          variant="outline" 
                          size="sm" 
                          icon={Eye}
                          onClick={() => navigate(`/superadmin/ecoles/${ecole.id}`)}
                        >
                          Voir
                        </SuperAdminButton>
                        
                        {ecole.statut === 'actif' && (
                          <button
                            onClick={() => setSuspendModal({ show: true, ecole })}
                            className="p-1.5 text-red-600 hover:bg-red-50 rounded transition-colors"
                            title="Suspendre"
                          >
                            <Ban className="h-4 w-4" />
                          </button>
                        )}
                        
                        {ecole.statut === 'suspendu' && (
                          <button
                            onClick={() => setReactivateModal({ show: true, ecole })}
                            className="p-1.5 text-green-600 hover:bg-green-50 rounded transition-colors"
                            title="Réactiver"
                          >
                            <RotateCcw className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        
        {/* Message si aucun résultat */}
        {!loading && !error && ecoles.length === 0 && (
          <div className="text-center py-12">
            <School className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">
              Aucune école trouvée
            </h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {activeFiltersCount > 0 
                ? 'Essayez de modifier vos critères de recherche.'
                : 'Commencez par créer une nouvelle école.'}
            </p>
          </div>
        )}

        {/* Pagination */}
        {!loading && ecoles.length > 0 && (
          <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
            <div className="text-sm text-gray-500">
              Affichage de {(filters.page! - 1) * filters.limit! + 1} à {Math.min(filters.page! * filters.limit!, totalCount)} sur {totalCount} écoles
            </div>
            <div className="flex gap-2">
              <SuperAdminButton
                variant="outline"
                size="sm"
                disabled={filters.page === 1}
                onClick={() => setFilters(prev => ({ ...prev, page: prev.page! - 1 }))}
              >
                Précédent
              </SuperAdminButton>
              <SuperAdminButton
                variant="outline"
                size="sm"
                disabled={filters.page! * filters.limit! >= totalCount}
                onClick={() => setFilters(prev => ({ ...prev, page: prev.page! + 1 }))}
              >
                Suivant
              </SuperAdminButton>
            </div>
          </div>
        )}
      </SuperAdminCard>

      {/* Modals */}
      {suspendModal.show && suspendModal.ecole && (
        <SuspendReactivateModal
          ecole={suspendModal.ecole}
          action="suspendre"
          onClose={() => setSuspendModal({ show: false, ecole: null })}
          onSuccess={handleSchoolUpdated}
        />
      )}
      
      {reactivateModal.show && reactivateModal.ecole && (
        <SuspendReactivateModal
          ecole={reactivateModal.ecole}
          action="reactiver"
          onClose={() => setReactivateModal({ show: false, ecole: null })}
          onSuccess={handleSchoolUpdated}
        />
      )}
    </div>
  );
};

export default SchoolsManagement;
