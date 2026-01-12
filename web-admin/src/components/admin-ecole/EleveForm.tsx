import React from 'react';
import { type Student } from '../../hooks/admin-ecole/useStudents';
import AdminEcoleForm, { type FormField, useAdminEcoleForm } from '../ui/AdminEcole/AdminEcoleForm';
import { AdminEcoleButton } from '../ui/AdminEcole/AdminEcoleButton';

interface EleveFormProps {
  student?: Student;
  onSubmit: (data: Partial<Student>) => void;
  onCancel: () => void;
  loading?: boolean;
}

type EleveFormValues = {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: 'M' | 'F';
  classId: string;
  level: string;
  status: 'active' | 'inactive' | 'transferred' | 'graduated';
  parentName: string;
  parentPhone: string;
  parentEmail: string;
  address: string;
  medicalInfo: string;
  emergencyContact: string;
  emergencyPhone: string;
  [key: string]: any;
};

const EleveForm: React.FC<EleveFormProps> = ({
  student,
  onSubmit,
  onCancel,
  loading = false
}) => {
  const isEditing = !!student;

  const initialValues: EleveFormValues = {
    firstName: student?.firstName || '',
    lastName: student?.lastName || '',
    dateOfBirth: student?.dateOfBirth || '',
    gender: (student?.gender || 'M') as 'M' | 'F',
    classId: student?.classId || '',
    level: student?.level || '',
    status: (student?.status || 'active') as 'active' | 'inactive' | 'transferred' | 'graduated',
    parentName: student?.parentName || '',
    parentPhone: student?.parentPhone || '',
    parentEmail: student?.parentEmail || '',
    address: student?.address || '',
    medicalInfo: student?.medicalInfo || '',
    emergencyContact: student?.emergencyContact || '',
    emergencyPhone: student?.emergencyPhone || ''
  };

  const validationRules = {
    firstName: (value: string) => {
      if (!value.trim()) return 'Le prénom est requis';
      if (value.length < 2) return 'Le prénom doit contenir au moins 2 caractères';
      return null;
    },
    lastName: (value: string) => {
      if (!value.trim()) return 'Le nom est requis';
      if (value.length < 2) return 'Le nom doit contenir au moins 2 caractères';
      return null;
    },
    dateOfBirth: (value: string) => {
      if (!value) return 'La date de naissance est requise';
      const birthDate = new Date(value);
      const today = new Date();
      const age = today.getFullYear() - birthDate.getFullYear();
      if (age < 5 || age > 25) return 'L\'âge doit être entre 5 et 25 ans';
      return null;
    },
    gender: (value: string) => {
      if (!value) return 'Le genre est requis';
      return null;
    },
    level: (value: string) => {
      if (!value) return 'Le niveau est requis';
      return null;
    },
    parentName: (value: string) => {
      if (!value.trim()) return 'Le nom du parent/tuteur est requis';
      return null;
    },
    parentPhone: (value: string) => {
      if (!value.trim()) return 'Le téléphone du parent est requis';
      const phoneRegex = /^\+?[0-9\s-()]{8,}$/;
      if (!phoneRegex.test(value)) return "Format de téléphone invalide";
      return null;
    },
    parentEmail: (value: string) => {
      if (value && value.trim()) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) return 'Format d\'email invalide';
      }
      return null;
    },
    address: (value: string) => {
      if (!value.trim()) return "L'adresse est requise";
      return null;
    },
    classId: () => null,
    status: () => null,
    medicalInfo: () => null,
    emergencyContact: () => null,
    emergencyPhone: () => null
  };

  const { values, errors, setValue, validateAll, hasErrors } = useAdminEcoleForm<EleveFormValues>(
    initialValues,
    validationRules
  );

  const formFields: FormField[] = [
    {
      name: 'firstName',
      label: 'Prénom',
      type: 'text',
      placeholder: 'Entrez le prénom de l\'élève',
      required: true
    },
    {
      name: 'lastName',
      label: 'Nom',
      type: 'text',
      placeholder: 'Entrez le nom de l\'élève',
      required: true
    },
    {
      name: 'dateOfBirth',
      label: 'Date de naissance',
      type: 'date',
      required: true
    },
    {
      name: 'gender',
      label: 'Genre',
      type: 'select',
      required: true,
      options: [
        { value: 'M', label: 'Masculin' },
        { value: 'F', label: 'Féminin' }
      ]
    },
    {
      name: 'level',
      label: 'Niveau scolaire',
      type: 'select',
      required: true,
      options: [
        { value: '1ère', label: '1ère année' },
        { value: '2ème', label: '2ème année' },
        { value: '3ème', label: '3ème année' },
        { value: '4ème', label: '4ème année' },
        { value: '5ème', label: '5ème année' },
        { value: '6ème', label: '6ème année' }
      ]
    },
    {
      name: 'status',
      label: 'Statut',
      type: 'select',
      required: true,
      options: [
        { value: 'active', label: 'Actif' },
        { value: 'inactive', label: 'Inactif' },
        { value: 'transferred', label: 'Transféré' },
        { value: 'graduated', label: 'Diplômé' }
      ]
    }
  ];

  const parentFields: FormField[] = [
    {
      name: 'parentName',
      label: 'Nom du parent/tuteur',
      type: 'text',
      placeholder: 'Nom complet du parent ou tuteur',
      required: true
    },
    {
      name: 'parentPhone',
      label: 'Téléphone du parent',
      type: 'tel',
      placeholder: '+243 81 234 5678',
      required: true
    },
    {
      name: 'parentEmail',
      label: 'Email du parent (optionnel)',
      type: 'email',
      placeholder: 'parent@email.com'
    },
    {
      name: 'emergencyContact',
      label: 'Contact d\'urgence',
      type: 'text',
      placeholder: 'Nom du contact d\'urgence'
    },
    {
      name: 'emergencyPhone',
      label: 'Téléphone d\'urgence',
      type: 'tel',
      placeholder: '+243 81 234 5678'
    }
  ];

  const additionalFields: FormField[] = [
    {
      name: 'address',
      label: 'Adresse de résidence',
      type: 'textarea',
      placeholder: 'Adresse complète de l\'élève',
      required: true
    },
    {
      name: 'medicalInfo',
      label: 'Informations médicales (optionnel)',
      type: 'textarea',
      placeholder: 'Allergies, conditions médicales, médicaments...'
    }
  ];

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    
    if (validateAll()) {
      onSubmit(values);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">
            {isEditing ? 'Modifier l\'élève' : 'Nouvel élève'}
          </h2>
          <p className="text-gray-600 mt-1">
            {isEditing 
              ? 'Modifiez les informations de l\'élève ci-dessous'
              : 'Remplissez les informations pour inscrire un nouvel élève'
            }
          </p>
        </div>

        <div className="p-6">
          <AdminEcoleForm
            onSubmit={handleSubmit}
            className="space-y-0"
          >
            <div className="space-y-8">
              {/* Informations personnelles */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  Informations personnelles
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {formFields.map(field => (
                    <div key={field.name} className="space-y-1">
                      <label className="block text-sm font-medium text-gray-700">
                        {field.label}
                        {field.required && <span className="text-red-500 ml-1">*</span>}
                      </label>
                      
                      {field.type === 'select' ? (
                        <select
                          value={values[field.name] || ''}
                          onChange={(e) => setValue(field.name, e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                          required={field.required}
                          disabled={loading}
                        >
                          <option value="">Sélectionner...</option>
                          {field.options?.map(opt => (
                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                          ))}
                        </select>
                      ) : (
                        <input
                          type={field.type}
                          value={values[field.name] || ''}
                          onChange={(e) => setValue(field.name, e.target.value)}
                          placeholder={field.placeholder}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                          required={field.required}
                          disabled={loading}
                        />
                      )}
                      
                      {errors[field.name] && (
                        <p className="text-sm text-red-600">{errors[field.name]}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Informations des parents */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  Informations des parents / tuteurs
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {parentFields.map(field => (
                    <div key={field.name} className="space-y-1">
                      <label className="block text-sm font-medium text-gray-700">
                        {field.label}
                        {field.required && <span className="text-red-500 ml-1">*</span>}
                      </label>
                      
                      <input
                        type={field.type}
                        value={(values as any)[field.name] || ''}
                        onChange={(e) => setValue(field.name, e.target.value)}
                        placeholder={field.placeholder}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                        required={field.required}
                        disabled={loading}
                      />
                      
                      {errors[field.name] && (
                        <p className="text-sm text-red-600">{errors[field.name]}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Informations supplémentaires */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  Informations supplémentaires
                </h3>
                <div className="space-y-6">
                  {additionalFields.map(field => (
                    <div key={field.name} className="space-y-1">
                      <label className="block text-sm font-medium text-gray-700">
                        {field.label}
                        {field.required && <span className="text-red-500 ml-1">*</span>}
                      </label>
                      
                      <textarea
                        value={values[field.name] || ''}
                        onChange={(e) => setValue(field.name, e.target.value)}
                        placeholder={field.placeholder}
                        rows={field.name === 'address' ? 3 : 4}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 resize-vertical"
                        required={field.required}
                        disabled={loading}
                      />
                      
                      {errors[field.name] && (
                        <p className="text-sm text-red-600">{errors[field.name]}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end space-x-4 pt-6 border-t border-gray-200">
              <AdminEcoleButton
                variant="ghost"
                onClick={onCancel}
                disabled={loading}
              >
                Annuler
              </AdminEcoleButton>
              
              <AdminEcoleButton
                type="submit"
                variant="primary"
                loading={loading}
                disabled={hasErrors}
              >
                {isEditing ? 'Mettre à jour' : 'Inscrire l\'élève'}
              </AdminEcoleButton>
            </div>
          </AdminEcoleForm>
        </div>
      </div>
    </div>
  );
};

export default EleveForm;
