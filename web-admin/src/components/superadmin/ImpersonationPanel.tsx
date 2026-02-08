/**
 * 🔄 IMPERSONATION PANEL - Panneau de démarrage d'impersonnalisation
 * 
 * Ce composant s'affiche dans les détails d'une école et permet
 * au SuperAdmin de démarrer une session "Log-in As" pour le support.
 * 
 * @author Taasisi Team
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserCog, Clock, Shield, AlertTriangle, Loader2, CheckCircle } from 'lucide-react';
import { ImpersonationService } from '../../services/EcoleService';
import type { Ecole } from '../../types/superadmin';

// =============================================================================
// TYPES
// =============================================================================

interface ImpersonationPanelProps {
  /** École à impersonner */
  ecole: Ecole;
}

// =============================================================================
// COMPOSANT
// =============================================================================

export const ImpersonationPanel: React.FC<ImpersonationPanelProps> = ({ ecole }) => {
  const navigate = useNavigate();
  
  // États
  const [raison, setRaison] = useState('');
  const [duree, setDuree] = useState(30); // 30 minutes par défaut
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showConfirm, setShowConfirm] = useState(false);

  /**
   * Options de durée disponibles
   */
  const dureeOptions = [
    { value: 15, label: '15 minutes' },
    { value: 30, label: '30 minutes' },
    { value: 60, label: '1 heure' },
    { value: 120, label: '2 heures' },
  ];

  /**
   * Démarre la session d'impersonnalisation
   */
  const handleStartImpersonation = async () => {
    if (!raison.trim()) {
      setError('Veuillez indiquer une raison');
      return;
    }

    if (raison.trim().length < 5) {
      setError('La raison doit contenir au moins 5 caractères');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      await ImpersonationService.start({
        ecole_id: ecole.uuid || ecole.id.toString(),
        raison: raison.trim(),
        duree_minutes: duree,
      });

      // Succès - rediriger vers le dashboard de l'école
      navigate('/admin-ecole/dashboard');
    } catch (err: any) {
      console.error('Erreur impersonnalisation:', err);
      setError(
        err.response?.data?.detail || 
        'Erreur lors du démarrage de la session. Veuillez réessayer.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Vérifier si l'école peut être impersonnée
  const canImpersonate = ecole.statut === 'actif';

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-4">
        <div className="flex items-center gap-3 text-white">
          <div className="p-2 bg-white/20 rounded-lg">
            <UserCog className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-semibold">Support Client - {ecole.nom}</h3>
            <p className="text-sm text-white/80">
              Session "Log-in As" pour le support technique
            </p>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="p-6">
        {/* Message si école non active */}
        {!canImpersonate && (
          <div className="mb-4 p-4 rounded-lg bg-amber-50 border border-amber-200">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-amber-800 font-medium">École non accessible</p>
                <p className="text-sm text-amber-700">
                  Cette école est actuellement {ecole.statut}. 
                  L'impersonnalisation n'est possible que pour les écoles actives.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Formulaire */}
        {canImpersonate && !showConfirm && (
          <div className="space-y-4">
            {/* Raison */}
            <div>
              <label htmlFor="raison" className="block text-sm font-medium text-gray-700 mb-1">
                Raison de la connexion <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="raison"
                value={raison}
                onChange={(e) => setRaison(e.target.value)}
                placeholder="Ex: Support ticket #1234, Configuration initiale..."
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
              <p className="mt-1 text-xs text-gray-500">
                Cette raison sera enregistrée dans les logs d'audit
              </p>
            </div>

            {/* Durée */}
            <div>
              <label htmlFor="duree" className="block text-sm font-medium text-gray-700 mb-1">
                Durée de la session
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {dureeOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setDuree(option.value)}
                    className={`px-3 py-2 rounded-lg border text-sm font-medium transition-colors ${
                      duree === option.value
                        ? 'bg-indigo-50 border-indigo-300 text-indigo-700'
                        : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Message d'erreur */}
            {error && (
              <div className="p-3 rounded-lg bg-red-50 text-red-700 text-sm">
                {error}
              </div>
            )}

            {/* Bouton */}
            <button
              type="button"
              onClick={() => setShowConfirm(true)}
              disabled={!raison.trim()}
              className="w-full py-3 px-4 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
            >
              <UserCog className="h-5 w-5" />
              Se connecter en tant qu'admin
            </button>
          </div>
        )}

        {/* Confirmation */}
        {canImpersonate && showConfirm && (
          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-amber-50 border border-amber-200">
              <div className="flex items-start gap-3">
                <Shield className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-amber-800">
                  <p className="font-medium mb-2">Confirmer l'impersonnalisation</p>
                  <ul className="space-y-1 text-amber-700">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4" />
                      École: <strong>{ecole.nom}</strong>
                    </li>
                    <li className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      Durée: <strong>{duree} minutes</strong>
                    </li>
                    <li className="flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4" />
                      Raison: <strong>{raison}</strong>
                    </li>
                  </ul>
                  <p className="mt-2 text-xs">
                    Cette action sera enregistrée dans les logs d'audit avec votre identifiant.
                  </p>
                </div>
              </div>
            </div>

            {/* Message d'erreur */}
            {error && (
              <div className="p-3 rounded-lg bg-red-50 text-red-700 text-sm">
                {error}
              </div>
            )}

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setShowConfirm(false)}
                disabled={isLoading}
                className="flex-1 py-2 px-4 bg-white border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={handleStartImpersonation}
                disabled={isLoading}
                className="flex-1 py-2 px-4 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-75 transition-colors flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Connexion...
                  </>
                ) : (
                  <>
                    <CheckCircle className="h-4 w-4" />
                    Confirmer
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Footer - Avertissement sécurité */}
      <div className="px-6 py-3 bg-gray-50 border-t border-gray-200">
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <Shield className="h-4 w-4" />
          <span>
            Toutes les actions effectuées pendant l'impersonnalisation sont tracées et auditées.
          </span>
        </div>
      </div>
    </div>
  );
};

export default ImpersonationPanel;
