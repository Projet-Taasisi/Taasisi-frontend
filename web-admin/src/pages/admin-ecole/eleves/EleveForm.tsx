import React, { useState, useEffect } from 'react';
import { ArrowLeft, Save, X, User, Phone, MapPin, Calendar, AlertCircle } from 'lucide-react';
import AdminEcoleCard from '../../../components/ui/admin-ecole/AdminEcoleCard';
import AdminEcoleButton from '../../../components/ui/admin-ecole/AdminEcoleButton';

interface Student {
  id?: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: 'M' | 'F';
  class: string;
  status: 'active' | 'pending' | 'suspended' | 'graduated';
  parentName: string;
  parentPhone: string;
  parentEmail?: string;
  address?: string;
  enrollmentDate: string;
  photo?: string;
  medicalInfo?: string;
  notes?: string;
}

interface EleveFormProps {
  student?: Student;
  onSubmit: (studentData: Partial<Student>) => void;
  onCancel: () => void;
  loading?: boolean;
}

const EleveForm: React.FC<EleveFormProps> = ({
  student,
  onSubmit,
  onCancel,
  loading = false
}) => {
  const [formData, setFormData] = useState<Partial<Student>>({
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    gender: 'M',
    class: '',
    status: 'active',
    parentName: '',
    parentPhone: '',
    parentEmail: '',
    address: '',
    enrollmentDate: new Date().toISOString().split('T')[0],
    medicalInfo: '',
    notes: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Classes disponibles
  const availableClasses = [
    '6ème A', '6ème B', '6ème C',
    '5ème A', '5ème B', '5ème C',
    '4ème A', '4ème B', '4ème C',
    '3ème A', '3ème B', '3ème C',
    '2nde A', '2nde B',
    '1ère A', '1ère B',
    'Terminale A', 'Terminale B'
  ];

  // Initialiser le formulaire avec les données de l'élève si en mode édition
  useEffect(() => {
    if (student) {
      setFormData({
        ...student,
        parentEmail: student.parentEmail || '',
        address: student.address || '',
        medicalInfo: student.medicalInfo || '',
        notes: student.notes || ''
      });
    }
  }, [student]);

  const handleInputChange = (field: keyof Student, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Effacer l'erreur du champ modifié
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Validation des champs obligatoires
    if (!formData.firstName?.trim()) {
      newErrors.firstName = 'Le prénom est obligatoire';
    }

    if (!formData.lastName?.trim()) {
      newErrors.lastName = 'Le nom est obligatoire';
    }

    if (!formData.dateOfBirth) {
      newErrors.dateOfBirth = 'La date de naissance est obligatoire';
    } else {
      // Vérifier que l'élève n'est pas trop jeune ou trop âgé
      const birthDate = new Date(formData.dateOfBirth);
      const today = new Date();
      const age = today.getFullYear() - birthDate.getFullYear();
      
      if (age < 5 || age > 25) {
        newErrors.dateOfBirth = 'L\'âge doit être entre 5 et 25 ans';
      }
    }

    if (!formData.class) {
      newErrors.class = 'La classe est obligatoire';
    }

    if (!formData.parentName?.trim()) {
      newErrors.parentName = 'Le nom du parent/tuteur est obligatoire';
    }

    if (!formData.parentPhone?.trim()) {
      newErrors.parentPhone = 'Le téléphone du parent/tuteur est obligatoire';
    } else {
      // Validation basique du numéro de téléphone
      const phoneRegex = /^(\+243|0)[0-9]{9}$/;
      if (!phoneRegex.test(formData.parentPhone.replace(/\s/g, ''))) {
        newErrors.parentPhone = 'Format de téléphone invalide (ex: +243 812 345 678)';
      }
    }

    if (formData.parentEmail && formData.parentEmail.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.parentEmail)) {
        newErrors.parentEmail = 'Format d\'email invalide';
      }
    }

    if (!formData.enrollmentDate) {
      newErrors.enrollmentDate = 'La date d\'inscription est obligatoire';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const calculateAge = (dateOfBirth: string) => {
    if (!dateOfBirth) return '';
    
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    
    return age > 0 ? `${age} ans` : '';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <AdminEcoleCard>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <AdminEcoleButton
              variant="ghost"
              size="sm"
              icon={ArrowLeft}
              onClick={onCancel}
            >
              Retour
            </AdminEcoleButton>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {student ? 'Modifier l\'élève' : 'Ajouter un élève'}
              </h1>
              <p className="text-gray-600">
                {student 
                  ? `Modification des informations de ${student.firstName} ${student.lastName}`
                  : 'Remplissez les informations pour inscrire un nouvel élève'
                }
              </p>
            </div>
          </div>
        </div>
      </AdminEcoleCard>

      {/* Formulaire */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Informations personnelles */}
        <AdminEcoleCard title="Informations Personnelles" icon={User}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Prénom *
              </label>
              <input
                type="text"
                value={formData.firstName || ''}
                onChange={(e) => handleInputChange('firstName', e.target.value)}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 ${
                  errors.firstName ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder="Entrez le prénom"
              />
              {errors.firstName && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.firstName}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nom *
              </label>
              <input
                type="text"
                value={formData.lastName || ''}
                onChange={(e) => handleInputChange('lastName', e.target.value)}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 ${
                  errors.lastName ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder="Entrez le nom"
              />
              {errors.lastName && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.lastName}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date de naissance *
              </label>
              <input
                type="date"
                value={formData.dateOfBirth || ''}
                onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 ${
                  errors.dateOfBirth ? 'border-red-300' : 'border-gray-300'
                }`}
              />
              {formData.dateOfBirth && (
                <p className="mt-1 text-sm text-gray-500">
                  Âge: {calculateAge(formData.dateOfBirth)}
                </p>
              )}
              {errors.dateOfBirth && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.dateOfBirth}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Genre *
              </label>
              <select
                value={formData.gender || 'M'}
                onChange={(e) => handleInputChange('gender', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              >
                <option value="M">Masculin</option>
                <option value="F">Féminin</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Classe *
              </label>
              <select
                value={formData.class || ''}
                onChange={(e) => handleInputChange('class', e.target.value)}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 ${
                  errors.class ? 'border-red-300' : 'border-gray-300'
                }`}
              >
                <option value="">Sélectionnez une classe</option>
                {availableClasses.map(className => (
                  <option key={className} value={className}>{className}</option>
                ))}
              </select>
              {errors.class && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.class}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Statut
              </label>
              <select
                value={formData.status || 'active'}
                onChange={(e) => handleInputChange('status', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              >
                <option value="active">Actif</option>
                <option value="pending">En attente</option>
                <option value="suspended">Suspendu</option>
                <option value="graduated">Diplômé</option>
              </select>
            </div>
          </div>

          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Adresse
            </label>
            <textarea
              value={formData.address || ''}
              onChange={(e) => handleInputChange('address', e.target.value)}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              placeholder="Adresse complète de l'élève"
            />
          </div>
        </AdminEcoleCard>

        {/* Informations parent/tuteur */}
        <AdminEcoleCard title="Parent/Tuteur" icon={Phone}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nom complet *
              </label>
              <input
                type="text"
                value={formData.parentName || ''}
                onChange={(e) => handleInputChange('parentName', e.target.value)}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 ${
                  errors.parentName ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder="Nom complet du parent/tuteur"
              />
              {errors.parentName && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.parentName}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Téléphone *
              </label>
              <input
                type="tel"
                value={formData.parentPhone || ''}
                onChange={(e) => handleInputChange('parentPhone', e.target.value)}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 ${
                  errors.parentPhone ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder="+243 812 345 678"
              />
              {errors.parentPhone && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.parentPhone}
                </p>
              )}
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                value={formData.parentEmail || ''}
                onChange={(e) => handleInputChange('parentEmail', e.target.value)}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 ${
                  errors.parentEmail ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder="email@exemple.com"
              />
              {errors.parentEmail && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.parentEmail}
                </p>
              )}
            </div>
          </div>
        </AdminEcoleCard>

        {/* Informations administratives */}
        <AdminEcoleCard title="Informations Administratives" icon={Calendar}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date d'inscription *
              </label>
              <input
                type="date"
                value={formData.enrollmentDate || ''}
                onChange={(e) => handleInputChange('enrollmentDate', e.target.value)}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 ${
                  errors.enrollmentDate ? 'border-red-300' : 'border-gray-300'
                }`}
              />
              {errors.enrollmentDate && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.enrollmentDate}
                </p>
              )}
            </div>
          </div>

          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Informations médicales
            </label>
            <textarea
              value={formData.medicalInfo || ''}
              onChange={(e) => handleInputChange('medicalInfo', e.target.value)}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              placeholder="Allergies, conditions médicales, médicaments, etc."
            />
          </div>

          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Notes
            </label>
            <textarea
              value={formData.notes || ''}
              onChange={(e) => handleInputChange('notes', e.target.value)}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              placeholder="Notes supplémentaires sur l'élève"
            />
          </div>
        </AdminEcoleCard>

        {/* Actions */}
        <AdminEcoleCard>
          <div className="flex justify-end space-x-4">
            <AdminEcoleButton
              type="button"
              variant="ghost"
              onClick={onCancel}
              disabled={loading}
            >
              Annuler
            </AdminEcoleButton>
            <AdminEcoleButton
              type="submit"
              variant="primary"
              icon={Save}
              loading={loading}
              disabled={loading}
            >
              {student ? 'Mettre à jour' : 'Enregistrer'}
            </AdminEcoleButton>
          </div>
        </AdminEcoleCard>
      </form>
    </div>
  );
};

export default EleveForm;
