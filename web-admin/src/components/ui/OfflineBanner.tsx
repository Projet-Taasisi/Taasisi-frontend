import React, { useState, useEffect, useCallback } from 'react';
import { WifiOff, RefreshCcw, AlertTriangle } from 'lucide-react';

/**
 * Composant de bannière de mode hors-ligne.
 * Affiche un message d'avertissement et un compte à rebours aléatoire pour la reconnexion.
 */
export const OfflineBanner: React.FC = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [countdown, setCountdown] = useState(30); // Valeur initiale par défaut
  const [isVisible, setIsVisible] = useState(!navigator.onLine);

  // Fonction pour générer un délai de reconnexion aléatoire (entre 10 et 240 secondes)
  const getRandomRetryDelay = useCallback(() => {
    return Math.floor(Math.random() * (240 - 10 + 1)) + 10;
  }, []);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setTimeout(() => setIsVisible(false), 3000); // Garder visible un peu après reconnexion
    };

    const handleOffline = () => {
      setIsOnline(false);
      setCountdown(getRandomRetryDelay());
      setIsVisible(true);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    let timer: number;
    if (!isOnline) {
      timer = window.setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            // Nouveau cycle aléatoire si le compte à rebours atteint zéro
            return getRandomRetryDelay();
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      if (timer) clearInterval(timer);
    };
  }, [isOnline, getRandomRetryDelay]);

  if (!isVisible) return null;

  return (
    <div 
      className={`fixed top-0 left-0 right-0 z-[9999] transition-all duration-500 transform ${
        isOnline ? '-translate-y-full opacity-0' : 'translate-y-0 opacity-100'
      }`}
    >
      <div className={`${
        isOnline ? 'bg-emerald-600' : 'bg-amber-600'
      } text-white px-4 py-3 shadow-lg flex items-center justify-center gap-3 md:gap-6`}>
        
        {isOnline ? (
          <>
            <div className="bg-white/20 p-1.5 rounded-full">
              <RefreshCcw className="w-5 h-5 animate-spin-slow" />
            </div>
            <p className="font-medium">Connexion rétablie ! Synchronisation en cours...</p>
          </>
        ) : (
          <>
            <div className="bg-white/20 p-1.5 rounded-full hidden sm:block">
              <WifiOff className="w-5 h-5 animate-pulse" />
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-center sm:text-left">
              <span className="font-bold flex items-center justify-center gap-2">
                <AlertTriangle className="w-4 h-4 sm:hidden" />
                Mode Hors-ligne
              </span>
              <span className="text-sm sm:text-base opacity-90">
                Certaines fonctionnalités peuvent être limitées. 
                Tentative de reconnexion automatique dans <span className="font-mono font-bold bg-black/20 px-2 py-0.5 rounded">{countdown}s</span>
              </span>
            </div>
            <button 
              onClick={() => window.location.reload()}
              className="ml-auto bg-white/10 hover:bg-white/20 px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors border border-white/20"
            >
              Forcer
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default OfflineBanner;
