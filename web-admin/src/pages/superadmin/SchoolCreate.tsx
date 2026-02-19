/**
 * 🏫 SCHOOL CREATE - Création d'une nouvelle école (Provisioning)
 * 
 * Formulaire de création d'école adapté au contexte RDC :
 * - Sélection des 26 provinces
 * - Validation téléphone +243
 * - Sélection du pack d'abonnement
 * - Appel API backend pour provisioning complet
 * 
 * @author Taasisi Team
 * @version 2.0.0 - Refactorisé pour backend SuperAdmin
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Save,
  School,
  Building,
  User,
  CreditCard,
  CheckCircle,
  Loader2,
  Mail,
  AlertTriangle
} from 'lucide-react';
import {
  SuperAdminCard,
  SuperAdminButton,
  SuperAdminInput
} from '../../components/ui/superadmin';
import { useNotifications } from '../../hooks/useNotifications';

// Nouveaux composants SuperAdmin RDC
import {
  ProvinceSelect,
  PackSelect,
  PhoneInputRDC,
  PACKS_CONFIG
} from '../../components/superadmin';
import type {
  ProvinceRDC,
  PackAbonnement,
  TypeEcole,
  EcoleCreateInput
} from '../../types/superadmin';

// Service API
import { EcoleService } from '../../services/EcoleService';

// =============================================================================
// TYPES
// =============================================================================

interface FormState {
  // École
  nom: string;
  province: ProvinceRDC | '';
  ville: string;
  adresse: string;
  type_ecole: TypeEcole;

  // Admin
  admin: {
    prenom: string;
    nom: string;
    email: string;
    telephone: string;
  };

  // Abonnement
  pack: PackAbonnement | '';
}

interface FormErrors {
  [key: string]: string;
}

interface SubmitSuccess {
  ecole_nom: string;
  admin_email: string;
  mot_de_passe: string;
}

// =============================================================================
// COMPOSANT
// =============================================================================

const SchoolCreate: React.FC = () => {
  const navigate = useNavigate();
  const { showSuccess, showError } = useNotifications();

  // États
  const [formData, setFormData] = useState<FormState>({
    nom: '',
    province: '',
    ville: '',
    adresse: '',
    type_ecole: 'secondaire',
    admin: {
      prenom: '',
      nom: '',
      email: '',
      telephone: '+243',
    },
    pack: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<SubmitSuccess | null>(null);

  // Types d'écoles disponibles
  const typesEcole: { value: TypeEcole; label: string }[] = [
    { value: 'maternelle', label: 'Maternelle' },
    { value: 'primaire', label: 'Primaire' },
    { value: 'secondaire', label: 'Secondaire' },
    { value: 'technique', label: 'Technique/Professionnel' },
    { value: 'universitaire', label: 'Universitaire/Supérieur' },
  ];

  /**
   * Met à jour un champ du formulaire
   */
  const handleChange = (field: string, value: string) => {
    if (field.startsWith('admin.')) {
      const adminField = field.replace('admin.', '');
      setFormData(prev => ({
        ...prev,
        admin: { ...prev.admin, [adminField]: value },
      }));
    } else {
      setFormData(prev => ({ ...prev, [field]: value }));
    }

    // Effacer l'erreur du champ
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  /**
   * Valide le formulaire
   */
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Validation école
    if (!formData.nom.trim()) {
      newErrors.nom = 'Le nom de l\'école est requis';
    } else if (formData.nom.length < 3) {
      newErrors.nom = 'Le nom doit contenir au moins 3 caractères';
    }

    if (!formData.province) {
      newErrors.province = 'La province est requise';
    }

    if (!formData.ville.trim()) {
      newErrors.ville = 'La ville est requise';
    }

    // Validation admin
    if (!formData.admin.prenom.trim()) {
      newErrors['admin.prenom'] = 'Le prénom est requis';
    }

    if (!formData.admin.nom.trim()) {
      newErrors['admin.nom'] = 'Le nom est requis';
    }

    if (!formData.admin.email.trim()) {
      newErrors['admin.email'] = 'L\'email est requis';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.admin.email)) {
      newErrors['admin.email'] = 'Format d\'email invalide';
    }

    if (!formData.admin.telephone || formData.admin.telephone.length < 13) {
      newErrors['admin.telephone'] = 'Le numéro de téléphone est incomplet';
    } else if (!/^\+243[0-9]{9}$/.test(formData.admin.telephone.replace(/\s/g, ''))) {
      newErrors['admin.telephone'] = 'Format invalide (+243 suivi de 9 chiffres)';
    }

    // Validation abonnement
    if (!formData.pack) {
      newErrors.pack = 'Veuillez sélectionner un pack';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Soumet le formulaire
   */
  const handleSubmit = async () => {
    if (!validateForm()) {
      showError('Erreur', 'Veuillez corriger les erreurs dans le formulaire.');
      return;
    }

    setIsSubmitting(true);

    try {
      // Construire les données pour l'API
      const createData: EcoleCreateInput = {
        nom: formData.nom.trim(),
        province: formData.province as ProvinceRDC,
        ville: formData.ville.trim(),
        adresse: formData.adresse.trim() || undefined,
        type_ecole: formData.type_ecole,
        admin: {
          prenom: formData.admin.prenom.trim(),
          nom: formData.admin.nom.trim(),
          email: formData.admin.email.trim().toLowerCase(),
          telephone: formData.admin.telephone.replace(/\s/g, ''),
        },
        pack: formData.pack as PackAbonnement,
        date_debut_abonnement: new Date().toISOString().split('T')[0],
      };

      // Appel API
      const response = await EcoleService.create(createData);

      // Succès - afficher le mot de passe temporaire
      setSubmitSuccess({
        ecole_nom: response.ecole.nom,
        admin_email: response.admin_compte.email,
        mot_de_passe: response.admin_compte.mot_de_passe_temporaire,
      });

      showSuccess('Succès', `L'école ${response.ecole.nom} a été créée.`);

    } catch (err: unknown) {
      console.error('Erreur création école:', err);
      let msg = 'Erreur lors de la création de l\'école. Veuillez réessayer.';
      if (err instanceof Error && 'response' in err) {
        const axiosErr = err as { response?: { data?: { detail?: unknown } } };
        const detail = axiosErr.response?.data?.detail;
        // detail peut être string, objet Pydantic, ou tableau d'objets Pydantic
        if (typeof detail === 'string') {
          msg = detail;
        } else if (Array.isArray(detail)) {
          msg = detail.map((d: any) => (typeof d === 'string' ? d : d.msg || JSON.stringify(d))).join('; ');
        } else if (detail && typeof detail === 'object') {
          msg = (detail as any).msg || JSON.stringify(detail);
        }
      }
      showError('Erreur', msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  // =============================================================================
  // RENDER - Succès
  // =============================================================================

  if (submitSuccess) {
    return (
      <div className="max-w-2xl mx-auto">
        <SuperAdminCard>
          <div className="p-8 text-center">
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              École créée avec succès !
            </h2>
            <p className="text-gray-600 mb-6">
              L'école <strong>{submitSuccess.ecole_nom}</strong> a été créée et les notifications ont été envoyées.
            </p>

            {/* Informations de connexion */}
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6 text-left">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-amber-800 mb-2">
                    Informations de connexion (à noter !)
                  </p>
                  <div className="space-y-2 text-sm text-amber-700">
                    <p>
                      <span className="font-medium">Email admin :</span>{' '}
                      <code className="bg-amber-100 px-1 py-0.5 rounded">
                        {submitSuccess.admin_email}
                      </code>
                    </p>
                    <p>
                      <span className="font-medium">Mot de passe temporaire :</span>{' '}
                      <code className="bg-amber-100 px-2 py-1 rounded font-mono text-lg">
                        {submitSuccess.mot_de_passe}
                      </code>
                    </p>
                  </div>
                  <p className="mt-2 text-xs text-amber-600">
                    L'admin devra changer ce mot de passe à la première connexion.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-center gap-4">
              <SuperAdminButton
                variant="outline"
                onClick={() => {
                  setSubmitSuccess(null);
                  setFormData({
                    nom: '',
                    province: '',
                    ville: '',
                    adresse: '',
                    type_ecole: 'secondaire',
                    admin: { prenom: '', nom: '', email: '', telephone: '+243' },
                    pack: '',
                  });
                }}
              >
                Créer une autre école
              </SuperAdminButton>
              <SuperAdminButton
                variant="primary"
                onClick={() => navigate('/superadmin/ecoles')}
              >
                Voir la liste des écoles
              </SuperAdminButton>
            </div>
          </div>
        </SuperAdminCard>
      </div>
    );
  }

  // =============================================================================
  // RENDER - Formulaire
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
              Créer une Nouvelle École
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Provisioning complet avec création de l'admin et notifications
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {/* Section 1: Informations de l'école */}
        <SuperAdminCard>
          <div className="p-6">
            <div className="flex items-center mb-6">
              <Building className="w-5 h-5 mr-2 text-blue-600" />
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Informations de l'École
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Nom */}
              <SuperAdminInput
                label="Nom de l'école"
                value={formData.nom}
                onChange={(e) => handleChange('nom', e.target.value)}
                error={errors.nom}
                placeholder="Ex: Lycée Lumumba"
                required
              />

              {/* Type */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Type d'école <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.type_ecole}
                  onChange={(e) => handleChange('type_ecole', e.target.value)}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800"
                >
                  {typesEcole.map(type => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Province - Nouveau composant */}
              <ProvinceSelect
                value={formData.province}
                onChange={(value) => handleChange('province', value)}
                required
                error={errors.province}
              />

              {/* Ville */}
              <SuperAdminInput
                label="Ville"
                value={formData.ville}
                onChange={(e) => handleChange('ville', e.target.value)}
                error={errors.ville}
                placeholder="Ex: Kinshasa"
                required
              />

              {/* Adresse (optionnel) */}
              <div className="md:col-span-2">
                <SuperAdminInput
                  label="Adresse complète"
                  value={formData.adresse}
                  onChange={(e) => handleChange('adresse', e.target.value)}
                  placeholder="Ex: 123 Avenue de la Paix, Commune de Gombe"
                />
              </div>
            </div>
          </div>
        </SuperAdminCard>

        {/* Section 2: Administrateur de l'école */}
        <SuperAdminCard>
          <div className="p-6">
            <div className="flex items-center mb-6">
              <User className="w-5 h-5 mr-2 text-blue-600" />
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Administrateur de l'École
              </h2>
            </div>
            <p className="text-sm text-gray-500 mb-6">
              Un compte sera créé pour cet administrateur avec un mot de passe temporaire.
              Les identifiants seront envoyés par SMS et Email.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Prénom */}
              <SuperAdminInput
                label="Prénom"
                value={formData.admin.prenom}
                onChange={(e) => handleChange('admin.prenom', e.target.value)}
                error={errors['admin.prenom']}
                placeholder="Ex: Jean"
                required
              />

              {/* Nom */}
              <SuperAdminInput
                label="Nom"
                value={formData.admin.nom}
                onChange={(e) => handleChange('admin.nom', e.target.value)}
                error={errors['admin.nom']}
                placeholder="Ex: Mukendi"
                required
              />

              {/* Email */}
              <SuperAdminInput
                label="Email"
                type="email"
                value={formData.admin.email}
                onChange={(e) => handleChange('admin.email', e.target.value)}
                error={errors['admin.email']}
                placeholder="admin@ecole.cd"
                icon={Mail}
                required
              />

              {/* Téléphone - Nouveau composant */}
              <PhoneInputRDC
                value={formData.admin.telephone}
                onChange={(value) => handleChange('admin.telephone', value)}
                label="Téléphone"
                required
                error={errors['admin.telephone']}
              />
            </div>
          </div>
        </SuperAdminCard>

        {/* Section 3: Pack d'abonnement */}
        <SuperAdminCard>
          <div className="p-6">
            <div className="flex items-center mb-6">
              <CreditCard className="w-5 h-5 mr-2 text-blue-600" />
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Pack d'Abonnement
              </h2>
            </div>
            <p className="text-sm text-gray-500 mb-6">
              Sélectionnez le pack qui correspond aux besoins de l'école.
            </p>

            {/* Pack Select - Nouveau composant */}
            <PackSelect
              value={formData.pack}
              onChange={(value) => handleChange('pack', value)}
              variant="cards"
            />

            {errors.pack && (
              <p className="mt-2 text-sm text-red-600">{errors.pack}</p>
            )}

            {/* Récapitulatif prix */}
            {formData.pack && (
              <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 dark:text-gray-300">Pack sélectionné:</span>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {PACKS_CONFIG[formData.pack as PackAbonnement].nom}
                  </span>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-gray-700 dark:text-gray-300">Tarif mensuel:</span>
                  <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                    ${PACKS_CONFIG[formData.pack as PackAbonnement].prix_mensuel_usd}/mois
                  </span>
                </div>
              </div>
            )}
          </div>
        </SuperAdminCard>

        {/* Bouton de soumission */}
        <div className="flex items-center justify-end gap-4">
          <SuperAdminButton
            variant="outline"
            onClick={() => navigate('/superadmin/ecoles')}
            disabled={isSubmitting}
          >
            Annuler
          </SuperAdminButton>
          <SuperAdminButton
            variant="primary"
            icon={isSubmitting ? Loader2 : Save}
            onClick={handleSubmit}
            loading={isSubmitting}
          >
            Créer l'École
          </SuperAdminButton>
        </div>
      </div>
    </div>
  );
};

export default SchoolCreate;
