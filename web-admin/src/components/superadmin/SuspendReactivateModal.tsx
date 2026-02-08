/**
 * 🔴 MODAL SUSPEND/REACTIVATE - Composant de suspension et réactivation d'école
 * 
 * Ce composant affiche une modal permettant de :
 * - Suspendre une école avec saisie de la raison
 * - Réactiver une école suspendue avec saisie de la raison
 * 
 * Actions effectuées côté backend :
 * - Changement de statut de l'école
 * - Notification SMS/Email à l'admin de l'école
 * - Création d'une entrée dans les Audit Logs
 * 
 * @author Taasisi Team
 */

import React, { useState } from 'react';
import { AlertTriangle, CheckCircle, X, Ban, RotateCcw, Loader2 } from 'lucide-react';
import type { Ecole } from '../../types/superadmin';
import { EcoleService } from '../../services/EcoleService';

// =============================================================================
// TYPES
// =============================================================================

interface SuspendReactivateModalProps {
  /** École concernée */
  ecole: Ecole;
  /** Type d'action : suspendre ou réactiver */
  action: 'suspendre' | 'reactiver';
  /** Callback appelé à la fermeture */
  onClose: () => void;
  /** Callback appelé après succès */
  onSuccess: (ecole: Ecole) => void;
}

// =============================================================================
// COMPOSANT
// =============================================================================

export const SuspendReactivateModal: React.FC<SuspendReactivateModalProps> = ({
  ecole,
  action,
  onClose,
  onSuccess,
}) => {
  // État local
  const [raison, setRaison] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Détermine si c'est une suspension ou réactivation
  const isSuspension = action === 'suspendre';

  // Configuration selon l'action
  const config = {
    suspendre: {
      title: 'Suspendre l\'école',
      subtitle: 'Cette action va immédiatement couper l\'accès à tous les utilisateurs.',
      icon: Ban,
      iconColor: 'text-red-600',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
      buttonColor: 'bg-red-600 hover:bg-red-700',
      buttonText: 'Suspendre l\'école',
      placeholder: 'Ex: Impayé depuis 2 mois, Non-respect des conditions...',
      warningText: '⚠️ L\'admin de l\'école recevra une notification SMS et Email.',
    },
    reactiver: {
      title: 'Réactiver l\'école',
      subtitle: 'L\'accès sera restauré pour tous les utilisateurs.',
      icon: RotateCcw,
      iconColor: 'text-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      buttonColor: 'bg-green-600 hover:bg-green-700',
      buttonText: 'Réactiver l\'école',
      placeholder: 'Ex: Paiement reçu, Situation régularisée...',
      warningText: '✅ L\'admin de l\'école recevra une notification de réactivation.',
    },
  };

  const currentConfig = config[action];
  const IconComponent = currentConfig.icon;

  /**
   * Soumet l'action (suspension ou réactivation)
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!raison.trim()) {
      setError('La raison est obligatoire');
      return;
    }

    if (raison.trim().length < 10) {
      setError('La raison doit contenir au moins 10 caractères');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      let updatedEcole: Ecole;

      if (isSuspension) {
        updatedEcole = await EcoleService.suspendre(ecole.id, raison.trim());
      } else {
        updatedEcole = await EcoleService.reactiver(ecole.id, raison.trim());
      }

      // Succès - notifier le parent
      onSuccess(updatedEcole);
    } catch (err: any) {
      console.error('Erreur:', err);
      setError(
        err.response?.data?.detail || 
        `Erreur lors de la ${isSuspension ? 'suspension' : 'réactivation'} de l'école`
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    // Overlay sombre
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-full items-center justify-center p-4">
        {/* Backdrop */}
        <div 
          className="fixed inset-0 bg-black/50 transition-opacity"
          onClick={onClose}
        />

        {/* Modal */}
        <div className="relative w-full max-w-lg transform overflow-hidden rounded-xl bg-white shadow-2xl transition-all">
          {/* Header */}
          <div className={`${currentConfig.bgColor} ${currentConfig.borderColor} border-b px-6 py-4`}>
            <div className="flex items-center gap-3">
              <div className={`rounded-full p-2 ${currentConfig.iconColor} bg-white shadow-sm`}>
                <IconComponent className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {currentConfig.title}
                </h3>
                <p className="text-sm text-gray-600">
                  {currentConfig.subtitle}
                </p>
              </div>
            </div>

            {/* Bouton fermer */}
            <button
              onClick={onClose}
              className="absolute right-4 top-4 rounded-full p-1 text-gray-500 hover:bg-white hover:text-gray-700 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Body */}
          <form onSubmit={handleSubmit} className="p-6">
            {/* Informations de l'école */}
            <div className="mb-6 rounded-lg bg-gray-50 p-4">
              <div className="flex items-center gap-3">
                <div className="flex-shrink-0">
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg">
                    {ecole.nom.charAt(0)}
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{ecole.nom}</h4>
                  <p className="text-sm text-gray-600">
                    {ecole.ville}, {ecole.province}
                  </p>
                  {ecole.admin_email && (
                    <p className="text-sm text-gray-500">
                      Admin: {ecole.admin_email}
                    </p>
                  )}
                </div>
              </div>

              {/* Statut actuel */}
              <div className="mt-3 flex items-center gap-2 text-sm">
                <span className="text-gray-500">Statut actuel:</span>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  ecole.statut === 'actif' 
                    ? 'bg-green-100 text-green-800' 
                    : ecole.statut === 'suspendu'
                    ? 'bg-red-100 text-red-800'
                    : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {ecole.statut === 'actif' && <CheckCircle className="h-3 w-3 mr-1" />}
                  {ecole.statut === 'suspendu' && <Ban className="h-3 w-3 mr-1" />}
                  {ecole.statut.charAt(0).toUpperCase() + ecole.statut.slice(1)}
                </span>
              </div>
            </div>

            {/* Champ raison */}
            <div className="mb-4">
              <label htmlFor="raison" className="block text-sm font-medium text-gray-700 mb-1">
                Raison <span className="text-red-500">*</span>
              </label>
              <textarea
                id="raison"
                value={raison}
                onChange={(e) => setRaison(e.target.value)}
                placeholder={currentConfig.placeholder}
                rows={3}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 resize-none"
                disabled={isLoading}
              />
              <p className="mt-1 text-xs text-gray-500">
                Minimum 10 caractères - Cette raison sera enregistrée dans les logs d'audit
              </p>
            </div>

            {/* Avertissement */}
            <div className={`mb-4 rounded-lg p-3 ${isSuspension ? 'bg-amber-50 text-amber-800' : 'bg-green-50 text-green-800'}`}>
              <div className="flex items-start gap-2">
                <AlertTriangle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                <p className="text-sm">{currentConfig.warningText}</p>
              </div>
            </div>

            {/* Message d'erreur */}
            {error && (
              <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
                {error}
              </div>
            )}

            {/* Actions */}
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
                disabled={isLoading}
              >
                Annuler
              </button>
              <button
                type="submit"
                className={`px-4 py-2 text-sm font-medium text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors flex items-center gap-2 ${currentConfig.buttonColor} ${
                  isLoading ? 'opacity-75 cursor-not-allowed' : ''
                }`}
                disabled={isLoading || !raison.trim()}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    {isSuspension ? 'Suspension...' : 'Réactivation...'}
                  </>
                ) : (
                  <>
                    <IconComponent className="h-4 w-4" />
                    {currentConfig.buttonText}
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SuspendReactivateModal;
