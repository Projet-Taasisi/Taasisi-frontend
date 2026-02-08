/**
 * 🔄 IMPERSONATION BANNER - Bandeau de session d'impersonnalisation
 * 
 * Ce composant affiche un bandeau fixe en haut de l'écran lorsque
 * le SuperAdmin est connecté en tant qu'admin d'école (Log-in As).
 * 
 * Fonctionnalités :
 * - Affiche le nom de l'école impersonnée
 * - Timer de session avec compte à rebours
 * - Bouton pour terminer l'impersonnalisation
 * - Style visuel distinctif (orange/jaune) pour éviter la confusion
 * 
 * @author Taasisi Team
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserCog, Clock, ArrowLeft, AlertTriangle } from 'lucide-react';
import { ImpersonationService } from '../../services/EcoleService';
import type { ImpersonationState } from '../../types/superadmin';

// Define ImpersonationBannerProps to satisfy the type requirement, even if empty for now
interface ImpersonationBannerProps {}

// =============================================================================
// COMPOSANT PRINCIPAL
// =============================================================================

export const ImpersonationBanner: React.FC<ImpersonationBannerProps> = () => {
  const navigate = useNavigate();
  const [state, setState] = useState<ImpersonationState>({ isImpersonating: false });
  const [remainingTime, setRemainingTime] = useState<number>(0);

  // Vérifier l'état de l'impersonnalisation au montage
  useEffect(() => {
    const checkState = () => {
      const currentState = ImpersonationService.getState();
      setState(currentState || { isImpersonating: false });
      
      if (currentState?.isImpersonating) {
        setRemainingTime(ImpersonationService.getRemainingTime());
      }
    };

    checkState();

    // Vérifier toutes les secondes
    const interval = setInterval(checkState, 1000);

    return () => clearInterval(interval);
  }, []);

  // Mise à jour du timer
  useEffect(() => {
    if (!state?.isImpersonating) return;

    const timer = setInterval(() => {
      const remaining = ImpersonationService.getRemainingTime();
      setRemainingTime(remaining);

      // Si le temps est écoulé, terminer automatiquement
      if (remaining <= 0) {
        handleEndImpersonation();
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [state.isImpersonating]);

  /**
   * Formate le temps restant en MM:SS
   */
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  /**
   * Termine la session d'impersonnalisation
   */
  const handleEndImpersonation = () => {
    ImpersonationService.end();
    setState({ isImpersonating: false });
    navigate('/superadmin/dashboard/global');
  };

  // Ne rien afficher si pas en impersonnalisation
  if (!state || !state.isImpersonating) {
    return null;
  }

  // Déterminer le niveau d'urgence (orange si < 5min, rouge si < 1min)
  const isUrgent = remainingTime < 300; // < 5 minutes
  const isCritical = remainingTime < 60; // < 1 minute

  return (
    <div 
      className={`fixed top-0 left-0 right-0 z-[100] shadow-lg transition-colors duration-300 ${
        isCritical 
          ? 'bg-gradient-to-r from-red-600 to-red-500' 
          : isUrgent 
          ? 'bg-gradient-to-r from-orange-500 to-amber-500'
          : 'bg-gradient-to-r from-amber-500 to-yellow-500'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">
          {/* Partie gauche - Info impersonnalisation */}
          <div className="flex items-center gap-4">
            {/* Icône */}
            <div className="flex items-center gap-2 text-white">
              <div className="relative">
                <UserCog className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
                </span>
              </div>
              <span className="font-medium text-sm">Mode Support</span>
            </div>

            {/* Séparateur */}
            <div className="h-6 w-px bg-white/30"></div>

            {/* Nom de l'école */}
            <div className="text-white">
              <span className="text-sm opacity-80">Connecté en tant que:</span>
              <span className="ml-2 font-semibold text-sm">{state?.ecoleNom}</span>
            </div>

            {/* Raison */}
            {state?.raison && (
              <>
                <div className="h-6 w-px bg-white/30 hidden md:block"></div>
                <div className="hidden md:flex items-center gap-1 text-white/80 text-sm">
                  <span>Raison:</span>
                  <span className="italic">{state.raison}</span>
                </div>
              </>
            )}
          </div>

          {/* Partie droite - Timer et bouton */}
          <div className="flex items-center gap-4">
            {/* Timer */}
            <div className={`flex items-center gap-2 px-3 py-1 rounded-full ${
              isCritical 
                ? 'bg-white/30 animate-pulse' 
                : 'bg-white/20'
            }`}>
              <Clock className="h-4 w-4 text-white" />
              <span className={`font-mono font-bold text-sm text-white ${
                isCritical ? 'text-white' : ''
              }`}>
                {formatTime(remainingTime)}
              </span>
            </div>

            {/* Avertissement si critique */}
            {isCritical && (
              <div className="hidden sm:flex items-center gap-1 text-white animate-pulse">
                <AlertTriangle className="h-4 w-4" />
                <span className="text-xs font-medium">Session expire bientôt!</span>
              </div>
            )}

            {/* Bouton retour */}
            <button
              onClick={handleEndImpersonation}
              className="flex items-center gap-2 px-4 py-1.5 bg-white text-gray-800 rounded-full font-medium text-sm hover:bg-gray-100 transition-colors shadow-sm"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Revenir à mon compte</span>
              <span className="sm:hidden">Quitter</span>
            </button>
          </div>
        </div>
      </div>

      {/* Barre de progression */}
      <div className="h-1 bg-white/20">
        <div 
          className="h-full bg-white/50 transition-all duration-1000"
          style={{ 
            width: `${Math.max(0, (remainingTime / (30 * 60)) * 100)}%` // 30 min max
          }}
        />
      </div>
    </div>
  );
};

export default ImpersonationBanner;
