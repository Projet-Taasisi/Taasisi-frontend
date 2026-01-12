import React, { useState, useEffect } from 'react';
import { 
  School, 
  Save,
  MapPin,
  Phone,
  User
} from 'lucide-react';
import { SuperAdminModal } from './SuperAdminModal';
import { SuperAdminButton } from './SuperAdminButton';
import { SuperAdminInput } from './SuperAdminInput';

interface School {
  id: number;
  name: string;
  code: string;
  type: 'primaire' | 'secondaire' | 'technique' | 'universitaire';
  status: 'active' | 'inactive' | 'pending';
  address: string;
  city: string;
  province: string;
  phone: string;
  email: string;
  website?: string;
  totalStudents: number;
  totalTeachers: number;
  totalStaff: number;
  createdAt: string;
  lastActivity: string;
  director: {
    name: string;
    email: string;
    phone: string;
  };
}

interface SchoolEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  school: School | null;
  onSave: (updatedSchool: School) => void;
}

export const SchoolEditModal: React.FC<SchoolEditModalProps> = ({
  isOpen,
  onClose,
  school,
  onSave
}) => {
  const [formData, setFormData] = useState<Partial<School>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (school) {
      setFormData(school);
      setErrors({});
    }
  }, [school]);

  const handleInputChange = (field: string, value: string | number) => {
    if (field.startsWith('director.')) {
      const directorField = field.split('.')[1];
      setFormData(prev => ({
        ...prev,
        director: {
          ...prev.director!,
          [directorField]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }));
    }
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name?.trim()) {
      newErrors.name = 'Le nom de l\'école est requis';
    }

    if (!formData.code?.trim()) {
      newErrors.code = 'Le code de l\'école est requis';
    }

    if (!formData.email?.trim()) {
      newErrors.email = 'L\'email est requis';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Format d\'email invalide';
    }

    if (!formData.phone?.trim()) {
      newErrors.phone = 'Le téléphone est requis';
    }

    if (!formData.address?.trim()) {
      newErrors.address = 'L\'adresse est requise';
    }

    if (!formData.city?.trim()) {
      newErrors.city = 'La ville est requise';
    }

    if (!formData.province?.trim()) {
      newErrors.province = 'La province est requise';
    }

    if (!formData.director?.name?.trim()) {
      newErrors['director.name'] = 'Le nom du directeur est requis';
    }

    if (!formData.director?.email?.trim()) {
      newErrors['director.email'] = 'L\'email du directeur est requis';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.director.email)) {
      newErrors['director.email'] = 'Format d\'email invalide';
    }

    if (!formData.director?.phone?.trim()) {
      newErrors['director.phone'] = 'Le téléphone du directeur est requis';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) return;

    setIsLoading(true);
    try {
      // Simuler un appel API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      onSave(formData as School);
      onClose();
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!school) return null;

  return (
    <SuperAdminModal
      isOpen={isOpen}
      onClose={onClose}
      title="Modifier l'École"
      size="xl"
    >
      <div className="p-6">
        {/* En-tête */}
        <div className="flex items-center space-x-4 mb-6">
          <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <School className="h-6 w-6 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Modification des informations
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Code: {school.code}
            </p>
          </div>
        </div>

        {/* Formulaire */}
        <div className="space-y-6">
          {/* Informations générales */}
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
            <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
              <School className="h-4 w-4 mr-2 text-blue-600" />
              Informations Générales
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <SuperAdminInput
                label="Nom de l'école"
                value={formData.name || ''}
                onChange={(e) => handleInputChange('name', e.target.value)}
                error={errors.name}
                required
              />
              <SuperAdminInput
                label="Code"
                value={formData.code || ''}
                onChange={(e) => handleInputChange('code', e.target.value)}
                error={errors.code}
                required
              />
              <div className="md:col-span-1">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Type d'établissement
                </label>
                <select
                  value={formData.type || ''}
                  onChange={(e) => handleInputChange('type', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option value="primaire">École Primaire</option>
                  <option value="secondaire">École Secondaire</option>
                  <option value="technique">Institut Technique</option>
                  <option value="universitaire">Université</option>
                </select>
              </div>
              <div className="md:col-span-1">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Statut
                </label>
                <select
                  value={formData.status || ''}
                  onChange={(e) => handleInputChange('status', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option value="active">Actif</option>
                  <option value="inactive">Inactif</option>
                  <option value="pending">En attente</option>
                </select>
              </div>
            </div>
          </div>

          {/* Localisation */}
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
            <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
              <MapPin className="h-4 w-4 mr-2 text-green-600" />
              Localisation
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <SuperAdminInput
                  label="Adresse"
                  value={formData.address || ''}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  error={errors.address}
                  required
                />
              </div>
              <SuperAdminInput
                label="Ville"
                value={formData.city || ''}
                onChange={(e) => handleInputChange('city', e.target.value)}
                error={errors.city}
                required
              />
              <SuperAdminInput
                label="Province"
                value={formData.province || ''}
                onChange={(e) => handleInputChange('province', e.target.value)}
                error={errors.province}
                required
              />
            </div>
          </div>

          {/* Contact */}
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
            <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
              <Phone className="h-4 w-4 mr-2 text-purple-600" />
              Contact
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <SuperAdminInput
                label="Téléphone"
                value={formData.phone || ''}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                error={errors.phone}
                required
              />
              <SuperAdminInput
                label="Email"
                type="email"
                value={formData.email || ''}
                onChange={(e) => handleInputChange('email', e.target.value)}
                error={errors.email}
                required
              />
              <div className="md:col-span-2">
                <SuperAdminInput
                  label="Site web (optionnel)"
                  value={formData.website || ''}
                  onChange={(e) => handleInputChange('website', e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Directeur */}
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
            <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
              <User className="h-4 w-4 mr-2 text-indigo-600" />
              Directeur
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <SuperAdminInput
                  label="Nom complet"
                  value={formData.director?.name || ''}
                  onChange={(e) => handleInputChange('director.name', e.target.value)}
                  error={errors['director.name']}
                  required
                />
              </div>
              <SuperAdminInput
                label="Email"
                type="email"
                value={formData.director?.email || ''}
                onChange={(e) => handleInputChange('director.email', e.target.value)}
                error={errors['director.email']}
                required
              />
              <SuperAdminInput
                label="Téléphone"
                value={formData.director?.phone || ''}
                onChange={(e) => handleInputChange('director.phone', e.target.value)}
                error={errors['director.phone']}
                required
              />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end space-x-3 mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
          <SuperAdminButton
            variant="outline"
            onClick={onClose}
            disabled={isLoading}
          >
            Annuler
          </SuperAdminButton>
          <SuperAdminButton
            variant="primary"
            onClick={handleSave}
            loading={isLoading}
            icon={Save}
          >
            {isLoading ? 'Sauvegarde...' : 'Sauvegarder'}
          </SuperAdminButton>
        </div>
      </div>
    </SuperAdminModal>
  );
};
