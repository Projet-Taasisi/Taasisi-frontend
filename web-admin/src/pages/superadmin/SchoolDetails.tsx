/**
 * 🏫 SCHOOL DETAILS - Détails complets d'une école
 * 
 * Page affichant les détails d'une école avec :
 * - Informations générales et statistiques
 * - Section impersonnalisation (Log-in As)
 * - Boutons suspension/réactivation
 * - Informations abonnement
 * 
 * @author Taasisi Team
 * @version 2.0.0 - Refactorisé pour backend SuperAdmin
 */

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Edit,
  School,
  MapPin,
  Phone,
  Mail,
  User,
  Users,
  Calendar,
  Activity,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Building,
  CreditCard,
  Ban,
  RotateCcw,
  Loader2,
  Globe
} from 'lucide-react';
import {
  SuperAdminCard,
  SuperAdminButton,
  SuperAdminStats
} from '../../components/ui/SuperAdmin';

// Composants SuperAdmin
import { 
  ImpersonationPanel, 
  SuspendReactivateModal,
  getStatutColor,
  getStatutLabel,
  getPackLabel,
  PACKS_CONFIG
} from '../../components/superadmin';
import type { Ecole, EcoleDetailResponse, PackAbonnement } from '../../types/superadmin';

// Service API
import { EcoleService } from '../../services/EcoleService';

// =============================================================================
// COMPOSANT
// =============================================================================

const SchoolDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  // États
  const [ecole, setEcole] = useState<EcoleDetailResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Modals
  const [showSuspendModal, setShowSuspendModal] = useState(false);
  const [showReactivateModal, setShowReactivateModal] = useState(false);

  // =============================================================================
  // CHARGEMENT DES DONNÉES
  // =============================================================================

  useEffect(() => {
    const fetchDetails = async () => {
      if (!id) return;
      
      setLoading(true);
      setError(null);

      try {
        const data = await EcoleService.getById(id);
        setEcole(data);
      } catch (err: any) {
        console.error('Erreur chargement école:', err);
        setError(
          err.response?.data?.detail || 
          'Erreur lors du chargement des détails de l\'école.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  // =============================================================================
  // HANDLERS
  // =============================================================================

  /**
   * Callback après suspension/réactivation réussie
   */
  const handleSchoolUpdated = (updatedEcole: Ecole) => {
    setEcole(prev => prev ? { ...prev, ...updatedEcole } : null);
    setShowSuspendModal(false);
    setShowReactivateModal(false);
  };

  // =============================================================================
  // HELPERS
  // =============================================================================

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // =============================================================================
  // RENDER - Loading
  // =============================================================================

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-blue-600 mx-auto" />
          <p className="mt-4 text-gray-600">Chargement des détails de l'école...</p>
        </div>
      </div>
    );
  }

  // =============================================================================
  // RENDER - Erreur
  // =============================================================================

  if (error || !ecole) {
    return (
      <div className="text-center py-12">
        <School className="mx-auto h-12 w-12 text-gray-400" />
        <h3 className="mt-2 text-sm font-medium text-gray-900">
          {error || 'École non trouvée'}
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          L'école demandée n'existe pas ou une erreur s'est produite.
        </p>
        <SuperAdminButton 
          variant="primary" 
          className="mt-4"
          onClick={() => navigate('/superadmin/ecoles')}
        >
          Retour à la liste
        </SuperAdminButton>
      </div>
    );
  }

  // =============================================================================
  // RENDER - Page
  // =============================================================================

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <SuperAdminButton
            variant="outline"
            icon={ArrowLeft}
            onClick={() => navigate('/superadmin/ecoles')}
          >
            Retour
          </SuperAdminButton>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center">
              <School className="w-8 h-8 mr-3 text-blue-600" />
              {ecole.nom}
            </h1>
            <div className="flex items-center flex-wrap gap-3 mt-2">
              {/* Badge statut */}
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatutColor(ecole.statut)}`}>
                {ecole.statut === 'actif' && <CheckCircle className="w-3 h-3 mr-1" />}
                {ecole.statut === 'suspendu' && <Ban className="w-3 h-3 mr-1" />}
                {ecole.statut === 'en_attente' && <AlertTriangle className="w-3 h-3 mr-1" />}
                {getStatutLabel(ecole.statut)}
              </span>
              
              {/* Badge pack */}
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800`}>
                <CreditCard className="w-3 h-3 mr-1" />
                Pack {getPackLabel(ecole.pack)}
              </span>
              
              <span className="text-sm text-gray-500">
                <MapPin className="w-4 h-4 inline mr-1" />
                {ecole.ville}, {ecole.province}
              </span>
            </div>
          </div>
        </div>
        
        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Bouton Suspendre/Réactiver selon le statut */}
          {ecole.statut === 'actif' && (
            <SuperAdminButton 
              variant="error" 
              icon={Ban}
              onClick={() => setShowSuspendModal(true)}
            >
              Suspendre
            </SuperAdminButton>
          )}
          {ecole.statut === 'suspendu' && (
            <SuperAdminButton 
              variant="success" 
              icon={RotateCcw}
              onClick={() => setShowReactivateModal(true)}
            >
              Réactiver
            </SuperAdminButton>
          )}
          
          <SuperAdminButton 
            variant="primary" 
            icon={Edit}
            onClick={() => navigate(`/superadmin/ecoles/${id}/edit`)}
          >
            Modifier
          </SuperAdminButton>
        </div>
      </div>

      {/* Statistiques principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <SuperAdminStats
          title="Élèves Inscrits"
          value={ecole.nombre_eleves}
          icon={Users}
          variant="default"
        />
        <SuperAdminStats
          title="Enseignants"
          value={ecole.nombre_enseignants}
          icon={User}
          variant="success"
        />
        <SuperAdminStats
          title="Classes"
          value={ecole.nombre_classes}
          icon={Building}
          variant="info"
        />
        <SuperAdminStats
          title="Dernière connexion"
          value={ecole.derniere_connexion ? formatDate(ecole.derniere_connexion) : 'Jamais'}
          icon={Activity}
          variant="warning"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Colonne principale */}
        <div className="lg:col-span-2 space-y-6">
          {/* Informations générales */}
          <SuperAdminCard>
            <div className="p-6">
              <div className="flex items-center mb-6">
                <Building className="w-5 h-5 mr-2 text-blue-600" />
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Informations Générales
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-2">Type d'école</h3>
                  <p className="text-gray-900 dark:text-white capitalize">{ecole.type_ecole}</p>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-2">Province</h3>
                  <p className="text-gray-900 dark:text-white">{ecole.province}</p>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-2">Ville</h3>
                  <p className="text-gray-900 dark:text-white">{ecole.ville}</p>
                </div>
                
                {ecole.adresse && (
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 mb-2">Adresse</h3>
                    <p className="text-gray-900 dark:text-white">{ecole.adresse}</p>
                  </div>
                )}
                
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-2">Date de création</h3>
                  <p className="text-gray-900 dark:text-white">{formatDate(ecole.date_creation)}</p>
                </div>
              </div>
            </div>
          </SuperAdminCard>

          {/* Contact Admin */}
          <SuperAdminCard>
            <div className="p-6">
              <div className="flex items-center mb-6">
                <User className="w-5 h-5 mr-2 text-blue-600" />
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Administrateur de l'École
                </h2>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xl font-bold">
                  {ecole.admin_nom ? ecole.admin_nom.charAt(0) : 'A'}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                    {ecole.admin_nom || 'Administrateur'}
                  </h3>
                  <div className="space-y-1 mt-2">
                    <div className="flex items-center text-sm text-gray-600">
                      <Mail className="w-4 h-4 mr-2" />
                      <a href={`mailto:${ecole.admin_email}`} className="text-blue-600 hover:text-blue-800">
                        {ecole.admin_email}
                      </a>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Phone className="w-4 h-4 mr-2" />
                      <a href={`tel:${ecole.admin_telephone}`} className="text-blue-600 hover:text-blue-800">
                        {ecole.admin_telephone}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SuperAdminCard>

          {/* Abonnement */}
          <SuperAdminCard>
            <div className="p-6">
              <div className="flex items-center mb-6">
                <CreditCard className="w-5 h-5 mr-2 text-blue-600" />
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Abonnement
                </h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-2">Pack actuel</h3>
                  <div className={`inline-flex items-center px-3 py-1 rounded-lg ${PACKS_CONFIG[ecole.pack as PackAbonnement]?.couleur || 'bg-gray-500'} text-white font-medium`}>
                    {getPackLabel(ecole.pack)}
                  </div>
                </div>
                
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-2">Tarif mensuel</h3>
                  <p className="text-2xl font-bold text-gray-900">
                    ${PACKS_CONFIG[ecole.pack as PackAbonnement]?.prix_mensuel_usd || 0}
                    <span className="text-sm font-normal text-gray-500">/mois</span>
                  </p>
                </div>
                
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-2">Expiration</h3>
                  <p className="text-gray-900 dark:text-white">
                    {ecole.date_expiration_abonnement ? formatDate(ecole.date_expiration_abonnement) : 'N/A'}
                  </p>
                  {/* Avertissement si expiration proche */}
                  {ecole.date_expiration_abonnement && new Date(ecole.date_expiration_abonnement) < new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) && (
                    <p className="text-sm text-amber-600 flex items-center mt-1">
                      <AlertTriangle className="w-4 h-4 mr-1" />
                      Expire bientôt !
                    </p>
                  )}
                </div>
              </div>
            </div>
          </SuperAdminCard>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Panel Impersonnalisation */}
          <ImpersonationPanel ecole={ecole as unknown as Ecole} />

          {/* Actions rapides */}
          <SuperAdminCard>
            <div className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Actions Rapides
              </h2>
              
              <div className="space-y-3">
                <SuperAdminButton 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => navigate(`/superadmin/ecoles/${id}/stats`)}
                >
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Voir les statistiques
                </SuperAdminButton>
                
                <SuperAdminButton 
                  variant="outline" 
                  className="w-full justify-start"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Envoyer un message
                </SuperAdminButton>
                
                <SuperAdminButton 
                  variant="outline" 
                  className="w-full justify-start"
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  Historique d'activité
                </SuperAdminButton>
              </div>
            </div>
          </SuperAdminCard>

          {/* Statut suspension si applicable */}
          {ecole.statut === 'suspendu' && ecole.raison_suspension && (
            <SuperAdminCard>
              <div className="p-6 bg-red-50 rounded-lg">
                <div className="flex items-start gap-3">
                  <Ban className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-medium text-red-800">École suspendue</h3>
                    <p className="text-sm text-red-700 mt-1">
                      {ecole.raison_suspension}
                    </p>
                    {ecole.date_suspension && (
                      <p className="text-xs text-red-600 mt-2">
                        Suspendue le {formatDate(ecole.date_suspension)}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </SuperAdminCard>
          )}
        </div>
      </div>

      {/* Modals */}
      {showSuspendModal && (
        <SuspendReactivateModal
          ecole={ecole as unknown as Ecole}
          action="suspendre"
          onClose={() => setShowSuspendModal(false)}
          onSuccess={handleSchoolUpdated}
        />
      )}
      
      {showReactivateModal && (
        <SuspendReactivateModal
          ecole={ecole as unknown as Ecole}
          action="reactiver"
          onClose={() => setShowReactivateModal(false)}
          onSuccess={handleSchoolUpdated}
        />
      )}
    </div>
  );
};

export default SchoolDetailsPage;
