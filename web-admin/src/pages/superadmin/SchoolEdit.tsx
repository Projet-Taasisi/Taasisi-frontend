import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Save,
  School as SchoolIcon,
  MapPin,
  Phone,
  Mail,
  User,
  Building,
  FileText,
  AlertCircle
} from 'lucide-react';
import {
  SuperAdminCard,
  SuperAdminButton,
  SuperAdminInput
} from '../../components/ui/superadmin';
import { LoadingSpinner } from '../../components/ui/LoadingSpinner';
import { useNotifications } from '../../hooks/useNotifications';
import { apiClient } from '../../api';
import { useSchoolDetails } from '../../hooks/superadmin/useSchoolDetails';

interface SchoolFormData {
  name: string;
  code: string;
  type: 'primaire' | 'secondaire' | 'superieur' | 'maternelle';
  address: string;
  city: string;
  province: string;
  postalCode?: string;
  phone: string;
  email: string;
  website?: string;
  description?: string;
  director: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
  };
  capacity: {
    maxStudents: number;
    maxTeachers: number;
    classrooms: number;
  };
}

const SchoolEdit: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { showSuccess, showError } = useNotifications();

  const { school, loading, error, fetchSchool } = useSchoolDetails(id || '');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [formData, setFormData] = useState<SchoolFormData>({
    name: '',
    code: '',
    type: 'primaire',
    address: '',
    city: '',
    province: '',
    postalCode: '',
    phone: '',
    email: '',
    website: '',
    description: '',
    director: {
      firstName: '',
      lastName: '',
      email: '',
      phone: ''
    },
    capacity: {
      maxStudents: 0,
      maxTeachers: 0,
      classrooms: 0
    }
  });

  useEffect(() => {
    if (school) {
      setFormData({
        name: school.name,
        code: school.code,
        type: school.type as 'primaire' | 'secondaire' | 'superieur' | 'maternelle',
        address: school.address,
        city: school.city,
        province: school.province,
        postalCode: school.postalCode || '',
        phone: school.phone,
        email: school.email,
        website: school.website || '',
        description: school.description || '',
        director: {
          firstName: school.director.firstName,
          lastName: school.director.lastName,
          email: school.director.email,
          phone: school.director.phone
        },
        capacity: {
          maxStudents: school.stats.capacity,
          maxTeachers: school.stats.totalTeachers,
          classrooms: school.stats.classrooms
        }
      });
    }
  }, [school]);

  const provinces = useMemo(() => [
    'Kinshasa', 'Kongo Central', 'Kwango', 'Kwilu', 'Mai-Ndombe',
    'Kasaï', 'Kasaï Central', 'Kasaï Oriental', 'Lomami', 'Sankuru',
    'Maniema', 'Sud-Kivu', 'Nord-Kivu', 'Ituri', 'Haut-Uélé', 'Bas-Uélé',
    'Tshopo', 'Mongala', 'Nord-Ubangi', 'Sud-Ubangi', 'Équateur',
    'Tshuapa', 'Haut-Katanga', 'Lualaba', 'Haut-Lomami', 'Tanganyika'
  ], []);

  const handleInputChange = (field: string, value: string | number) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...(prev[parent as keyof SchoolFormData] as object),
          [child]: value
        }
      }));
      if (errors[field]) {
        setErrors(prev => ({ ...prev, [field]: '' }));
      }
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }));
      if (errors[field]) {
        setErrors(prev => ({ ...prev, [field]: '' }));
      }
    }
  };

  const handleSubmit = async () => {
    const newErrors: Record<string, string> = {};

    // Validation (similaire à SchoolCreate)
    if (!formData.name.trim()) newErrors.name = 'Le nom de l\'école est requis';
    if (!formData.code.trim()) newErrors.code = 'Le code de l\'école est requis';
    if (!formData.address.trim()) newErrors.address = 'L\'adresse est requise';
    if (!formData.city.trim()) newErrors.city = 'La ville est requise';
    if (!formData.phone.trim()) newErrors.phone = 'Le téléphone est requis';
    if (!formData.email.trim()) newErrors.email = 'L\'email est requis';
    if (!formData.director.firstName.trim()) newErrors['director.firstName'] = 'Le prénom du directeur est requis';
    if (!formData.director.lastName.trim()) newErrors['director.lastName'] = 'Le nom du directeur est requis';
    if (!formData.director.email.trim()) newErrors['director.email'] = 'L\'email du directeur est requis';
    if (!formData.director.phone.trim()) newErrors['director.phone'] = 'Le téléphone du directeur est requis';

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email && !emailRegex.test(formData.email)) {
      newErrors.email = 'Format d\'email invalide';
    }
    if (formData.director.email && !emailRegex.test(formData.director.email)) {
      newErrors['director.email'] = 'Format d\'email invalide';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Map frontend fields to backend French fields
      const backendPayload = {
        nom: formData.name,
        code: formData.code,
        type: 'generale' as const,
        adresse: formData.address,
        ville: formData.city,
        province: formData.province,
        telephone: formData.phone,
        email: formData.email,
      };

      const response = await apiClient.put(`/api/school/api/ecoles/${id}`, backendPayload);
      showSuccess('Succès', `L'école ${response.data.nom} a été mise à jour avec succès.`);
      navigate('/superadmin/ecoles');
    } catch (apiError: any) {
      console.error('Erreur lors de la mise à jour:', apiError);
      const errorMessage = apiError.response?.data?.detail || apiError.message || 'Une erreur inconnue est survenue.';
      showError('Erreur', `Échec de la mise à jour de l'école: ${errorMessage}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <LoadingSpinner className="h-12 w-12 text-blue-600 mx-auto" />
          <p className="mt-4 text-gray-600">Chargement des détails de l'école...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <h3 className="mt-2 text-sm font-medium text-red-600">Erreur de chargement</h3>
        <p className="mt-1 text-sm text-gray-500">{error}</p>
        <SuperAdminButton
          variant="primary"
          className="mt-4"
          onClick={fetchSchool}
        >
          Réessayer
        </SuperAdminButton>
      </div>
    );
  }

  if (!school) {
    return (
      <div className="text-center py-12">
        <SchoolIcon className="mx-auto h-12 w-12 text-gray-400" />
        <h3 className="mt-2 text-sm font-medium text-gray-900">École non trouvée</h3>
        <p className="mt-1 text-sm text-gray-500">L'école demandée n'existe pas.</p>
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
              <SchoolIcon className="w-8 h-8 mr-3 text-blue-600" />
              Modifier l'École: {school.name}
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Mettez à jour les informations de l'école existante
            </p>
          </div>
        </div>
        <SuperAdminButton
          variant="primary"
          loading={isSubmitting}
          icon={Save}
          onClick={handleSubmit}
        >
          {isSubmitting ? 'Mise à jour en cours...' : 'Enregistrer les modifications'}
        </SuperAdminButton>
      </div>

      <div className="space-y-6">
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
              <SuperAdminInput
                label="Nom de l'école *"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                error={errors.name}
                placeholder="Ex: École Primaire Saint-Joseph"
              />

              <SuperAdminInput
                label="Code de l'école *"
                value={formData.code}
                onChange={(e) => handleInputChange('code', e.target.value.toUpperCase())}
                error={errors.code}
                placeholder="Ex: EPSJ001"
              />

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Type d'école *
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => handleInputChange('type', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="maternelle">Maternelle</option>
                  <option value="primaire">Primaire</option>
                  <option value="secondaire">Secondaire</option>
                  <option value="superieur">Supérieur</option>
                </select>
              </div>

              <SuperAdminInput
                label="Site web"
                value={formData.website}
                onChange={(e) => handleInputChange('website', e.target.value)}
                placeholder="https://www.ecole.cd"
              />
            </div>

            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Description de l'école..."
              />
            </div>
          </div>
        </SuperAdminCard>

        {/* Localisation */}
        <SuperAdminCard>
          <div className="p-6">
            <div className="flex items-center mb-6">
              <MapPin className="w-5 h-5 mr-2 text-blue-600" />
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Localisation
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <SuperAdminInput
                  label="Adresse *"
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  error={errors.address}
                  placeholder="123 Avenue de la Paix"
                />
              </div>

              <SuperAdminInput
                label="Ville *"
                value={formData.city}
                onChange={(e) => handleInputChange('city', e.target.value)}
                error={errors.city}
                placeholder="Kinshasa"
              />

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Province *
                </label>
                <select
                  value={formData.province}
                  onChange={(e) => handleInputChange('province', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.province ? 'border-red-300' : 'border-gray-300'
                    }`}
                >
                  <option value="">Sélectionner une province</option>
                  {provinces.map(province => (
                    <option key={province} value={province}>{province}</option>
                  ))}
                </select>
                {errors.province && (
                  <p className="text-sm text-red-600 flex items-center">
                    <AlertCircle className="w-5 h-5 mr-1" />
                    {errors.province}
                  </p>
                )}
              </div>

              <SuperAdminInput
                label="Code postal"
                value={formData.postalCode}
                onChange={(e) => handleInputChange('postalCode', e.target.value)}
                placeholder="12345"
              />
            </div>
          </div>
        </SuperAdminCard>

        {/* Contact */}
        <SuperAdminCard>
          <div className="p-6">
            <div className="flex items-center mb-6">
              <Phone className="w-5 h-5 mr-2 text-blue-600" />
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Informations de Contact
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <SuperAdminInput
                label="Téléphone *"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                error={errors.phone}
                placeholder="+243 81 234 5678"
                icon={Phone}
              />

              <SuperAdminInput
                label="Email *"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                error={errors.email}
                placeholder="contact@ecole.cd"
                icon={Mail}
              />
            </div>
          </div>
        </SuperAdminCard>

        {/* Directeur */}
        <SuperAdminCard>
          <div className="p-6">
            <div className="flex items-center mb-6">
              <User className="w-5 h-5 mr-2 text-blue-600" />
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Directeur de l'École
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <SuperAdminInput
                label="Prénom *"
                value={formData.director.firstName}
                onChange={(e) => handleInputChange('director.firstName', e.target.value)}
                error={errors['director.firstName']}
                placeholder="Marie"
              />

              <SuperAdminInput
                label="Nom *"
                value={formData.director.lastName}
                onChange={(e) => handleInputChange('director.lastName', e.target.value)}
                error={errors['director.lastName']}
                placeholder="Kabila"
              />

              <SuperAdminInput
                label="Email *"
                type="email"
                value={formData.director.email}
                onChange={(e) => handleInputChange('director.email', e.target.value)}
                error={errors['director.email']}
                placeholder="marie.kabila@ecole.cd"
                icon={Mail}
              />

              <SuperAdminInput
                label="Téléphone *"
                value={formData.director.phone}
                onChange={(e) => handleInputChange('director.phone', e.target.value)}
                error={errors['director.phone']}
                placeholder="+243 81 234 5678"
                icon={Phone}
              />
            </div>
          </div>
        </SuperAdminCard>

        {/* Capacités */}
        <SuperAdminCard>
          <div className="p-6">
            <div className="flex items-center mb-6">
              <FileText className="w-5 h-5 mr-2 text-blue-600" />
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Capacités de l'École
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <SuperAdminInput
                label="Nombre max d'élèves *"
                type="number"
                value={formData.capacity.maxStudents}
                onChange={(e) => handleInputChange('capacity.maxStudents', parseInt(e.target.value) || 0)}
                error={errors['capacity.maxStudents']}
                placeholder="500"
              />

              <SuperAdminInput
                label="Nombre max d'enseignants *"
                type="number"
                value={formData.capacity.maxTeachers}
                onChange={(e) => handleInputChange('capacity.maxTeachers', parseInt(e.target.value) || 0)}
                error={errors['capacity.maxTeachers']}
                placeholder="30"
              />

              <SuperAdminInput
                label="Nombre de salles de classe *"
                type="number"
                value={formData.capacity.classrooms}
                onChange={(e) => handleInputChange('capacity.classrooms', parseInt(e.target.value) || 0)}
                error={errors['capacity.classrooms']}
                placeholder="20"
              />
            </div>
          </div>
        </SuperAdminCard>

        {/* Actions */}
        <div className="flex items-center justify-end space-x-4">
          <SuperAdminButton
            variant="outline"
            onClick={() => navigate('/superadmin/ecoles')}
          >
            Annuler
          </SuperAdminButton>

          <SuperAdminButton
            variant="primary"
            loading={isSubmitting}
            icon={Save}
            onClick={handleSubmit}
          >
            {isSubmitting ? 'Mise à jour en cours...' : 'Enregistrer les modifications'}
          </SuperAdminButton>
        </div>
      </div>
    </div>
  );
};

export default SchoolEdit;
