import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Save, 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Shield, 
  School,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle
} from 'lucide-react';
import {
  SuperAdminCard,
  SuperAdminButton,
  SuperAdminInput,
  SuperAdminAlert
} from '../../components/ui/superadmin';

interface School {
  id: number;
  name: string;
  city: string;
  code: string;
}

interface AdminFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  role: 'DIRECTEUR' | 'ADMIN' | 'SECRETAIRE' | 'COMPTABLE' | '';
  schoolId: number | '';
  permissions: string[];
  sendWelcomeEmail: boolean;
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  password?: string;
  confirmPassword?: string;
  role?: string;
  schoolId?: string;
}

const AdminCreate: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [schools, setSchools] = useState<School[]>([]);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState<AdminFormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: '',
    schoolId: '',
    permissions: [],
    sendWelcomeEmail: true
  });
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    fetchSchools();
  }, []);

  const fetchSchools = async () => {
    // Mock data - simulation d'appel API
    const mockSchools: School[] = [
      { id: 1, name: 'École Primaire Saint-Joseph', city: 'Kinshasa', code: 'EPSJ001' },
      { id: 2, name: 'Complexe Scolaire La Sagesse', city: 'Lubumbashi', code: 'CSLS002' },
      { id: 3, name: 'Institut Technique Mwanga', city: 'Goma', code: 'ITM003' },
      { id: 4, name: 'École Secondaire Espoir', city: 'Mbuji-Mayi', code: 'ESE004' },
      { id: 5, name: 'Collège Cardinal Malula', city: 'Kisangani', code: 'CCM005' },
      { id: 6, name: 'École Excellence', city: 'Bukavu', code: 'EE006' }
    ];
    
    setSchools(mockSchools);
  };

  const rolePermissions = {
    'DIRECTEUR': [
      'manage_students',
      'manage_teachers', 
      'manage_staff',
      'view_reports',
      'manage_finances',
      'manage_school_settings',
      'approve_enrollments',
      'manage_schedules'
    ],
    'ADMIN': [
      'manage_students',
      'manage_teachers',
      'view_reports',
      'approve_enrollments',
      'manage_schedules'
    ],
    'SECRETAIRE': [
      'manage_students',
      'view_basic_reports',
      'approve_enrollments'
    ],
    'COMPTABLE': [
      'manage_finances',
      'view_financial_reports',
      'manage_payments'
    ]
  };

  const handleInputChange = (field: keyof AdminFormData, value: string | boolean | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Auto-assign permissions based on role
    if (field === 'role' && value && typeof value === 'string') {
      setFormData(prev => ({
        ...prev,
        permissions: rolePermissions[value as keyof typeof rolePermissions] || []
      }));
    }

    // Clear error when user starts typing
    if (errors[field as keyof FormErrors]) {
      setErrors(prev => ({
        ...prev,
        [field]: undefined
      }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Validation des champs requis
    if (!formData.firstName.trim()) {
      newErrors.firstName = 'Le prénom est requis';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Le nom est requis';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'L\'email est requis';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Format d\'email invalide';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Le téléphone est requis';
    } else if (!/^\+?[0-9\s-()]{8,}$/.test(formData.phone)) {
      newErrors.phone = 'Format de téléphone invalide';
    }

    if (!formData.password) {
      newErrors.password = 'Le mot de passe est requis';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Le mot de passe doit contenir au moins 8 caractères';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Confirmez le mot de passe';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Les mots de passe ne correspondent pas';
    }

    if (!formData.role) {
      newErrors.role = 'Le rôle est requis';
    }

    if (!formData.schoolId) {
      newErrors.schoolId = 'L\'école est requise';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      // Simulation d'appel API
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      console.log('Création administrateur:', formData);
      
      // Redirection vers la liste des administrateurs
      navigate('/superadmin/admins-ecoles');
    } catch (error) {
      console.error('Erreur lors de la création:', error);
    } finally {
      setLoading(false);
    }
  };

  const selectedSchool = schools.find(school => school.id === formData.schoolId);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <SuperAdminButton 
            variant="outline" 
            icon={ArrowLeft}
            onClick={() => navigate('/superadmin/admins-ecoles')}
          >
            Retour
          </SuperAdminButton>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center">
              <User className="w-8 h-8 mr-3 text-blue-600" />
              Créer un Administrateur
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Ajoutez un nouvel administrateur pour gérer une école
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Informations personnelles */}
          <div className="lg:col-span-2 space-y-6">
            <SuperAdminCard>
              <div className="p-6">
                <div className="flex items-center mb-6">
                  <User className="w-5 h-5 mr-2 text-blue-600" />
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                    Informations Personnelles
                  </h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Prénom *
                    </label>
                    <SuperAdminInput
                      type="text"
                      value={formData.firstName}
                      onChange={(e) => handleInputChange('firstName', e.target.value)}
                      placeholder="Entrez le prénom"
                      error={errors.firstName}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Nom *
                    </label>
                    <SuperAdminInput
                      type="text"
                      value={formData.lastName}
                      onChange={(e) => handleInputChange('lastName', e.target.value)}
                      placeholder="Entrez le nom"
                      error={errors.lastName}
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Email *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <SuperAdminInput
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        placeholder="admin@ecole.cd"
                        className="pl-10"
                        error={errors.email}
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Téléphone *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <SuperAdminInput
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        placeholder="+243 81 234 5678"
                        className="pl-10"
                        error={errors.phone}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </SuperAdminCard>

            {/* Sécurité */}
            <SuperAdminCard>
              <div className="p-6">
                <div className="flex items-center mb-6">
                  <Shield className="w-5 h-5 mr-2 text-blue-600" />
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                    Sécurité
                  </h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Mot de passe *
                    </label>
                    <div className="relative">
                      <SuperAdminInput
                        type={showPassword ? "text" : "password"}
                        value={formData.password}
                        onChange={(e) => handleInputChange('password', e.target.value)}
                        placeholder="Minimum 8 caractères"
                        error={errors.password}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Confirmer le mot de passe *
                    </label>
                    <div className="relative">
                      <SuperAdminInput
                        type={showConfirmPassword ? "text" : "password"}
                        value={formData.confirmPassword}
                        onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                        placeholder="Répétez le mot de passe"
                        error={errors.confirmPassword}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </SuperAdminCard>
          </div>

          {/* Affectation et permissions */}
          <div className="space-y-6">
            <SuperAdminCard>
              <div className="p-6">
                <div className="flex items-center mb-6">
                  <School className="w-5 h-5 mr-2 text-blue-600" />
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                    Affectation
                  </h2>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      École *
                    </label>
                    <select
                      value={formData.schoolId}
                      onChange={(e) => handleInputChange('schoolId', parseInt(e.target.value))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Sélectionner une école</option>
                      {schools.map(school => (
                        <option key={school.id} value={school.id}>
                          {school.name} - {school.city}
                        </option>
                      ))}
                    </select>
                    {errors.schoolId && (
                      <p className="mt-1 text-sm text-red-600 flex items-center">
                        <AlertCircle className="w-5 h-5 mr-1" />
                        {errors.schoolId}
                      </p>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Rôle *
                    </label>
                    <select
                      value={formData.role}
                      onChange={(e) => handleInputChange('role', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Sélectionner un rôle</option>
                      <option value="DIRECTEUR">Directeur</option>
                      <option value="ADMIN">Administrateur</option>
                      <option value="SECRETAIRE">Secrétaire</option>
                      <option value="COMPTABLE">Comptable</option>
                    </select>
                    {errors.role && (
                      <p className="mt-1 text-sm text-red-600 flex items-center">
                        <AlertCircle className="w-5 h-5 mr-1" />
                        {errors.role}
                      </p>
                    )}
                  </div>
                </div>

                {selectedSchool && (
                  <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <h3 className="font-medium text-blue-900 dark:text-blue-100 mb-2">
                      École sélectionnée
                    </h3>
                    <div className="text-sm text-blue-700 dark:text-blue-300">
                      <p className="font-medium">{selectedSchool.name}</p>
                      <p className="flex items-center">
                        <MapPin className="w-5 h-5 mr-1" />
                        {selectedSchool.city}
                      </p>
                      <p>Code: {selectedSchool.code}</p>
                    </div>
                  </div>
                )}
              </div>
            </SuperAdminCard>

            {/* Permissions */}
            {formData.role && (
              <SuperAdminCard>
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <Shield className="w-5 h-5 mr-2 text-blue-600" />
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                      Permissions
                    </h2>
                  </div>
                  
                  <div className="space-y-2">
                    {formData.permissions.map(permission => (
                      <div key={permission} className="flex items-center text-sm">
                        <CheckCircle className="w-6 h-6 text-green-500 mr-2" />
                        <span className="text-gray-700 dark:text-gray-300">
                          {permission.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </SuperAdminCard>
            )}

            {/* Options */}
            <SuperAdminCard>
              <div className="p-6">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Options
                </h2>
                
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="sendWelcomeEmail"
                    checked={formData.sendWelcomeEmail}
                    onChange={(e) => handleInputChange('sendWelcomeEmail', e.target.checked)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <label htmlFor="sendWelcomeEmail" className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                    Envoyer un email de bienvenue
                  </label>
                </div>
              </div>
            </SuperAdminCard>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end space-x-4 pt-6 border-t border-gray-200 dark:border-gray-700">
          <SuperAdminButton
            type="button"
            variant="outline"
            onClick={() => navigate('/superadmin/admins-ecoles')}
          >
            Annuler
          </SuperAdminButton>
          <SuperAdminButton
            type="submit"
            variant="primary"
            icon={Save}
            disabled={loading}
          >
            {loading ? 'Création...' : 'Créer l\'administrateur'}
          </SuperAdminButton>
        </div>
      </form>
    </div>
  );
};

export default AdminCreate;
