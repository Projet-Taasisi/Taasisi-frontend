import React from 'react';
import { useNotifications } from '../../hooks/useNotifications';
import Button from '../ui/Button';
import { CheckCircle, XCircle, AlertTriangle, Info, Bell, Zap } from 'lucide-react';

const NotificationDemo: React.FC = () => {
  const { showSuccess, showError, showWarning, showInfo } = useNotifications();

  const handleSuccess = () => {
    showSuccess(
      'Opération réussie !',
      'Les données ont été sauvegardées avec succès dans la base de données.',
      4000
    );
  };

  const handleError = () => {
    showError(
      'Erreur de connexion',
      'Impossible de se connecter au serveur. Vérifiez votre connexion internet.',
      0 // Persist error notifications
    );
  };

  const handleWarning = () => {
    showWarning(
      'Attention requise',
      'Certaines données sont manquantes. Veuillez compléter tous les champs obligatoires.',
      6000
    );
  };

  const handleInfo = () => {
    showInfo(
      'Nouvelle fonctionnalité',
      'Le système de notifications en temps réel est maintenant actif !',
      5000
    );
  };

  const handleMultipleNotifications = () => {
    showInfo('Démarrage du processus...', 'Initialisation en cours', 2000);
    setTimeout(() => {
      showWarning('Traitement...', 'Vérification des données', 2000);
    }, 1000);
    setTimeout(() => {
      showSuccess('Terminé !', 'Toutes les opérations ont été complétées', 3000);
    }, 2500);
  };

  const handleCriticalAlert = () => {
    showError(
      'Alerte Sécurité',
      'Tentative de connexion suspecte détectée. Changez votre mot de passe immédiatement.',
      0
    );
  };

  return (
    <div className="bg-gradient-to-br from-white to-edu-gray-50 rounded-edu-xl shadow-edu-lg p-6 border border-edu-gray-200 hover:shadow-edu-xl transition-all duration-300">
      <div className="flex items-center space-x-3 mb-4">
        <div className="p-2 bg-gradient-to-r from-edu-primary-500 to-edu-secondary-500 rounded-edu-lg">
          <Bell className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-edu-gray-900">
            Centre de Notifications
          </h3>
          <p className="text-sm text-edu-gray-600">
            Testez les différents types de notifications système
          </p>
        </div>
      </div>
      
      <div className="space-y-4">
        {/* Notifications de base */}
        <div>
          <h4 className="text-sm font-medium text-edu-gray-700 mb-3">Notifications Standards</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <Button
              variant="primary"
              size="sm"
              onClick={handleSuccess}
              leftIcon={<CheckCircle className="w-4 h-4" />}
              className="hover:scale-105 transition-transform"
            >
              Succès
            </Button>
            
            <Button
              variant="danger"
              size="sm"
              onClick={handleError}
              leftIcon={<XCircle className="w-4 h-4" />}
              className="hover:scale-105 transition-transform"
            >
              Erreur
            </Button>
            
            <Button
              variant="secondary"
              size="sm"
              onClick={handleWarning}
              leftIcon={<AlertTriangle className="w-4 h-4" />}
              className="hover:scale-105 transition-transform"
            >
              Attention
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              onClick={handleInfo}
              leftIcon={<Info className="w-4 h-4" />}
              className="hover:scale-105 transition-transform"
            >
              Info
            </Button>
          </div>
        </div>

        {/* Notifications avancées */}
        <div>
          <h4 className="text-sm font-medium text-edu-gray-700 mb-3">Scénarios Avancés</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Button
              variant="primary"
              size="sm"
              onClick={handleMultipleNotifications}
              leftIcon={<Zap className="w-4 h-4" />}
              className="hover:scale-105 transition-transform"
            >
              Séquence Multiple
            </Button>
            
            <Button
              variant="danger"
              size="sm"
              onClick={handleCriticalAlert}
              leftIcon={<AlertTriangle className="w-4 h-4" />}
              className="hover:scale-105 transition-transform animate-pulse"
            >
              Alerte Critique
            </Button>
          </div>
        </div>
      </div>

      {/* Instructions */}
      <div className="mt-6 p-4 bg-edu-primary-50 rounded-edu-lg border-l-4 border-edu-primary-500">
        <p className="text-xs text-edu-primary-700">
          <strong>💡 Astuce :</strong> Les notifications apparaissent en haut à droite. 
          Les erreurs restent affichées jusqu'à fermeture manuelle.
        </p>
      </div>
    </div>
  );
};

export default NotificationDemo;
