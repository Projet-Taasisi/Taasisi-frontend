/**
 * PROMOTION MODAL - Accorder un essai gratuit
 * 
 * Modal pour accorder des essais gratuits à une ou plusieurs écoles.
 * Utilise PromotionService.grantFreeTrial() pour appeler le backend.
 * 
 * @author Taasisi Team
 * @version 1.0.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import {
  X,
  Gift,
  Search,
  CheckCircle2,
  AlertCircle,
  Loader2,
  School,
  Calendar,
  Package,
  FileText,
  Bell,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { SuperAdminButton } from '../ui/superadmin';
import { PromotionService, EcoleService } from '../../services/EcoleService';
import type {
  PromotionEssaiGratuitRequest,
  PromotionEssaiGratuitResponse,
  PromotionEcoleResultat,
  PackAbonnement,
  Ecole,
} from '../../types/superadmin';
import { PACKS_CONFIG } from '../../types/superadmin';
import { clsx } from 'clsx';

// =============================================================================
// TYPES
// =============================================================================

interface PromotionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

type ModalStep = 'form' | 'results';

// =============================================================================
// COMPOSANT
// =============================================================================

const PromotionModal: React.FC<PromotionModalProps> = ({ isOpen, onClose, onSuccess }) => {
  // États du formulaire
  const [selectedEcoleIds, setSelectedEcoleIds] = useState<number[]>([]);
  const [dureeJours, setDureeJours] = useState(30);
  const [pack, setPack] = useState<PackAbonnement>('pro');
  const [raison, setRaison] = useState('');
  const [notifierEcoles, setNotifierEcoles] = useState(true);

  // États UI
  const [step, setStep] = useState<ModalStep>('form');
  const [loading, setLoading] = useState(false);
  const [ecoles, setEcoles] = useState<Ecole[]>([]);
  const [ecolesLoading, setEcolesLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showEcoleList, setShowEcoleList] = useState(false);
  const [results, setResults] = useState<PromotionEssaiGratuitResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Charger les écoles au montage
  useEffect(() => {
    if (isOpen) {
      fetchEcoles();
    }
  }, [isOpen]);

  // Reset quand on ferme
  useEffect(() => {
    if (!isOpen) {
      setSelectedEcoleIds([]);
      setDureeJours(30);
      setPack('pro');
      setRaison('');
      setNotifierEcoles(true);
      setStep('form');
      setResults(null);
      setError(null);
      setSearchTerm('');
    }
  }, [isOpen]);

  const fetchEcoles = async () => {
    setEcolesLoading(true);
    try {
      const res = await EcoleService.getAll({ limit: 200, statut: 'actif' });
      setEcoles(res.ecoles);
    } catch {
      setEcoles([]);
    } finally {
      setEcolesLoading(false);
    }
  };

  // Filtrage des écoles
  const filteredEcoles = useMemo(() => {
    if (!searchTerm) return ecoles;
    const lower = searchTerm.toLowerCase();
    return ecoles.filter(e =>
      e.nom.toLowerCase().includes(lower) ||
      e.province.toLowerCase().includes(lower) ||
      e.admin_email?.toLowerCase().includes(lower)
    );
  }, [ecoles, searchTerm]);

  // Toggle sélection école
  const toggleEcole = (id: number) => {
    setSelectedEcoleIds(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  // Sélectionner / dé-sélectionner tout
  const toggleAll = () => {
    if (selectedEcoleIds.length === filteredEcoles.length) {
      setSelectedEcoleIds([]);
    } else {
      setSelectedEcoleIds(filteredEcoles.map(e => e.id));
    }
  };

  // Soumettre
  const handleSubmit = async () => {
    if (selectedEcoleIds.length === 0) {
      setError('Veuillez sélectionner au moins une école.');
      return;
    }
    if (!raison.trim()) {
      setError('Veuillez indiquer une raison.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const request: PromotionEssaiGratuitRequest = {
        ecole_ids: selectedEcoleIds,
        duree_jours: dureeJours,
        pack,
        raison: raison.trim(),
        notifier_ecoles: notifierEcoles,
      };

      const response = await PromotionService.grantFreeTrial(request);
      setResults(response);
      setStep('results');
      if (response.success && onSuccess) {
        onSuccess();
      }
    } catch (err: unknown) {
      const axiosErr = err as { response?: { status?: number; data?: { detail?: string } } };
      if (axiosErr?.response?.status === 429) {
        setError('Trop de requêtes. Veuillez réessayer dans quelques minutes.');
      } else {
        setError(axiosErr?.response?.data?.detail || 'Erreur lors de l\'octroi de l\'essai gratuit.');
      }
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden mx-4">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-emerald-500 to-teal-600">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/20 rounded-lg">
              <Gift className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Accorder un Essai Gratuit</h2>
              <p className="text-sm text-white/80">
                {step === 'form' ? 'Sélectionnez les écoles et configurez l\'essai' : 'Résultats de l\'opération'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-white/20 transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto max-h-[calc(90vh-140px)] p-6">
          {step === 'form' ? (
            <div className="space-y-6">
              {/* Erreur */}
              {error && (
                <div className="flex items-center gap-2 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-red-700 dark:text-red-300 text-sm">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  {error}
                </div>
              )}

              {/* Sélection des écoles */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  <School className="w-4 h-4" />
                  Écoles ciblées
                  <span className="text-xs text-gray-500 font-normal">
                    ({selectedEcoleIds.length} sélectionnée{selectedEcoleIds.length !== 1 ? 's' : ''})
                  </span>
                </label>

                {/* Barre de recherche */}
                <div className="relative mb-2">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onFocus={() => setShowEcoleList(true)}
                    placeholder="Rechercher une école..."
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-sm focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowEcoleList(!showEcoleList)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showEcoleList ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>

                {/* Liste des écoles */}
                {showEcoleList && (
                  <div className="border border-gray-200 dark:border-gray-700 rounded-xl max-h-48 overflow-y-auto">
                    {ecolesLoading ? (
                      <div className="flex items-center justify-center py-6">
                        <Loader2 className="w-5 h-5 animate-spin text-emerald-500" />
                      </div>
                    ) : filteredEcoles.length === 0 ? (
                      <p className="text-center py-4 text-sm text-gray-500">Aucune école trouvée</p>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={toggleAll}
                          className="w-full px-4 py-2 text-xs font-medium text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 border-b border-gray-200 dark:border-gray-700 text-left"
                        >
                          {selectedEcoleIds.length === filteredEcoles.length ? 'Tout désélectionner' : 'Tout sélectionner'}
                        </button>
                        {filteredEcoles.map((ecole) => (
                          <label
                            key={ecole.id}
                            className={clsx(
                              "flex items-center gap-3 px-4 py-2.5 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors",
                              selectedEcoleIds.includes(ecole.id) && "bg-emerald-50 dark:bg-emerald-900/10"
                            )}
                          >
                            <input
                              type="checkbox"
                              checked={selectedEcoleIds.includes(ecole.id)}
                              onChange={() => toggleEcole(ecole.id)}
                              className="rounded border-gray-300 text-emerald-500 focus:ring-emerald-500"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{ecole.nom}</p>
                              <p className="text-xs text-gray-500 truncate">{ecole.province} • {ecole.admin_email}</p>
                            </div>
                          </label>
                        ))}
                      </>
                    )}
                  </div>
                )}
              </div>

              {/* Durée */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  <Calendar className="w-4 h-4" />
                  Durée de l'essai : <span className="text-emerald-600">{dureeJours} jours</span>
                </label>
                <input
                  type="range"
                  min={1}
                  max={365}
                  value={dureeJours}
                  onChange={(e) => setDureeJours(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>1 jour</span>
                  <span>6 mois</span>
                  <span>1 an</span>
                </div>
              </div>

              {/* Pack */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  <Package className="w-4 h-4" />
                  Pack de l'essai
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {(Object.keys(PACKS_CONFIG) as PackAbonnement[]).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPack(p)}
                      className={clsx(
                        "px-4 py-3 rounded-xl border-2 text-sm font-medium transition-all",
                        pack === p
                          ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300"
                          : "border-gray-200 dark:border-gray-700 hover:border-gray-300 text-gray-600 dark:text-gray-400"
                      )}
                    >
                      <div className="font-bold">{PACKS_CONFIG[p].nom}</div>
                      <div className="text-xs text-gray-500 mt-0.5">${PACKS_CONFIG[p].prix_mensuel_usd}/mois</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Raison */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  <FileText className="w-4 h-4" />
                  Raison <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={raison}
                  onChange={(e) => setRaison(e.target.value)}
                  placeholder="Ex: Promotion de lancement, partenariat ONG, compensation service..."
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-sm focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none resize-none"
                />
              </div>

              {/* Notification */}
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                <div className="flex items-center gap-3">
                  <Bell className="w-4 h-4 text-gray-500" />
                  <div>
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Notifier les écoles</p>
                    <p className="text-xs text-gray-500">Envoyer un email/SMS aux admins des écoles</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setNotifierEcoles(!notifierEcoles)}
                  className={clsx(
                    "relative w-11 h-6 rounded-full transition-colors",
                    notifierEcoles ? "bg-emerald-500" : "bg-gray-300 dark:bg-gray-600"
                  )}
                >
                  <span className={clsx(
                    "absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform shadow-sm",
                    notifierEcoles && "translate-x-5"
                  )} />
                </button>
              </div>
            </div>
          ) : (
            /* Étape Résultats */
            <div className="space-y-4">
              {results && (
                <>
                  {/* Résumé */}
                  <div className={clsx(
                    "p-4 rounded-xl border",
                    results.ecoles_en_erreur === 0
                      ? "bg-emerald-50 border-emerald-200 dark:bg-emerald-900/20 dark:border-emerald-800"
                      : "bg-amber-50 border-amber-200 dark:bg-amber-900/20 dark:border-amber-800"
                  )}>
                    <div className="flex items-center gap-2 mb-2">
                      {results.ecoles_en_erreur === 0 ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      ) : (
                        <AlertCircle className="w-5 h-5 text-amber-600" />
                      )}
                      <span className="font-semibold text-gray-900 dark:text-white">
                        {results.message}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-4 mt-3">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gray-900 dark:text-white">{results.total_ecoles}</div>
                        <div className="text-xs text-gray-500">Total</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-emerald-600">{results.ecoles_traitees}</div>
                        <div className="text-xs text-gray-500">Réussies</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-red-600">{results.ecoles_en_erreur}</div>
                        <div className="text-xs text-gray-500">Erreurs</div>
                      </div>
                    </div>
                  </div>

                  {/* Détails par école */}
                  <div className="space-y-2">
                    {results.resultats.map((r: PromotionEcoleResultat) => (
                      <div
                        key={r.ecole_id}
                        className={clsx(
                          "flex items-center justify-between px-4 py-3 rounded-xl border",
                          r.succes
                            ? "bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700"
                            : "bg-red-50 dark:bg-red-900/10 border-red-200 dark:border-red-800"
                        )}
                      >
                        <div className="flex items-center gap-3">
                          {r.succes ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                          ) : (
                            <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
                          )}
                          <div>
                            <p className="text-sm font-medium text-gray-900 dark:text-white">{r.ecole_nom}</p>
                            <p className="text-xs text-gray-500">{r.message}</p>
                          </div>
                        </div>
                        {r.date_fin_essai && (
                          <span className="text-xs text-gray-500">
                            Jusqu'au {new Date(r.date_fin_essai).toLocaleDateString('fr-FR')}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 flex items-center justify-end gap-3">
          {step === 'form' ? (
            <>
              <SuperAdminButton variant="outline" onClick={onClose}>
                Annuler
              </SuperAdminButton>
              <SuperAdminButton
                variant="primary"
                onClick={handleSubmit}
                loading={loading}
                disabled={loading || selectedEcoleIds.length === 0 || !raison.trim()}
                className="!bg-emerald-600 hover:!bg-emerald-700"
              >
                <Gift className="w-4 h-4 mr-2" />
                Accorder l'essai ({selectedEcoleIds.length} école{selectedEcoleIds.length !== 1 ? 's' : ''})
              </SuperAdminButton>
            </>
          ) : (
            <SuperAdminButton variant="primary" onClick={onClose}>
              Fermer
            </SuperAdminButton>
          )}
        </div>
      </div>
    </div>
  );
};

export default PromotionModal;
