import React, { useState, useEffect } from 'react';
import { ArrowLeft, Save, BookOpen, Users, AlertCircle } from 'lucide-react';

export interface Classe {
  id?: string;
  name: string;
  level: string;
  section: string;
  capacity: number;
  currentStudents?: number;
  mainTeacher?: string;
  subjects: string[];
  schedule?: string;
  classroom?: string;
  status: 'active' | 'inactive' | 'full';
  academicYear: string;
  description?: string;
}

interface ClasseFormProps {
  classe?: Classe;
  onSubmit: (classeData: Partial<Classe>) => void;
  onCancel: () => void;
  loading?: boolean;
}

const ClasseForm: React.FC<ClasseFormProps> = ({
  classe,
  onSubmit,
  onCancel,
  loading = false
}) => {
  const [formData, setFormData] = useState<Partial<Classe>>({
    name: '',
    level: '',
    section: 'A',
    capacity: 30,
    mainTeacher: '',
    subjects: [],
    classroom: '',
    status: 'active',
    academicYear: '2024-2025',
    description: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [newSubject, setNewSubject] = useState('');

  // Niveaux disponibles
  const availableLevels = [
    '6ème', '5ème', '4ème', '3ème', '2nde', '1ère', 'Terminale'
  ];

  // Sections disponibles
  const availableSections = ['A', 'B', 'C', 'D', 'E'];

  // Matières communes
  const commonSubjects = [
    'Français', 'Mathématiques', 'Sciences', 'Histoire', 'Géographie',
    'Anglais', 'Physique', 'Chimie', 'Biologie', 'Philosophie',
    'Éducation Civique', 'Arts Plastiques', 'Musique', 'Sport'
  ];

  // Enseignants fictifs
  const availableTeachers = [
    'Mme Mukendi', 'M. Kabongo', 'Mme Tshiala', 'M. Mbuyi',
    'Mme Kasongo', 'M. Luboya', 'Mme Ngoy', 'M. Kalala'
  ];

  // Salles disponibles
  const availableClassrooms = [
    'Salle 101', 'Salle 102', 'Salle 103', 'Salle 201', 'Salle 202',
    'Salle 203', 'Salle 301', 'Salle 302', 'Laboratoire Sciences',
    'Salle Informatique', 'Bibliothèque'
  ];

  // Initialiser le formulaire avec les données de la classe si en mode édition
  useEffect(() => {
    if (classe) {
      setFormData({
        ...classe,
        description: classe.description || ''
      });
    }
  }, [classe]);

  const handleInputChange = (field: keyof Classe, value: string | number | string[]) => {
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

    // Générer automatiquement le nom de la classe
    if (field === 'level' || field === 'section') {
      const level = field === 'level' ? value as string : formData.level;
      const section = field === 'section' ? value as string : formData.section;
      
      if (level && section) {
        setFormData(prev => ({
          ...prev,
          name: `${level} ${section}`
        }));
      }
    }
  };

  const addSubject = () => {
    if (newSubject.trim() && !formData.subjects?.includes(newSubject.trim())) {
      setFormData(prev => ({
        ...prev,
        subjects: [...(prev.subjects || []), newSubject.trim()]
      }));
      setNewSubject('');
    }
  };

  const removeSubject = (subjectToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      subjects: prev.subjects?.filter(subject => subject !== subjectToRemove) || []
    }));
  };

  const addCommonSubject = (subject: string) => {
    if (!formData.subjects?.includes(subject)) {
      setFormData(prev => ({
        ...prev,
        subjects: [...(prev.subjects || []), subject]
      }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Validation des champs obligatoires
    if (!formData.level?.trim()) {
      newErrors.level = 'Le niveau est obligatoire';
    }

    if (!formData.section?.trim()) {
      newErrors.section = 'La section est obligatoire';
    }

    if (!formData.capacity || formData.capacity < 1) {
      newErrors.capacity = 'La capacité doit être supérieure à 0';
    } else if (formData.capacity > 50) {
      newErrors.capacity = 'La capacité ne peut pas dépasser 50 élèves';
    }

    if (!formData.academicYear?.trim()) {
      newErrors.academicYear = 'L\'année académique est obligatoire';
    }

    if (!formData.subjects || formData.subjects.length === 0) {
      newErrors.subjects = 'Au moins une matière doit être ajoutée';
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-slate-700 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={onCancel}
              className="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-800 transition-colors"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Retour
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                {classe ? 'Modifier la classe' : 'Créer une classe'}
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                {classe 
                  ? `Modification de la classe ${classe.name}`
                  : 'Remplissez les informations pour créer une nouvelle classe'
                }
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Formulaire */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Informations de base */}
        <div className="bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-slate-700 p-6">
          <div className="flex items-center mb-6">
            <BookOpen className="h-5 w-5 text-blue-600 dark:text-blue-400 mr-2" />
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Informations de Base</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Niveau *
              </label>
              <select
                value={formData.level || ''}
                onChange={(e) => handleInputChange('level', e.target.value)}
                className={`w-full px-3 py-2 border rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                  errors.level ? 'border-red-300 dark:border-red-600' : 'border-gray-300 dark:border-slate-600'
                }`}
              >
                <option value="">Sélectionnez un niveau</option>
                {availableLevels.map(level => (
                  <option key={level} value={level}>{level}</option>
                ))}
              </select>
              {errors.level && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.level}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Section *
              </label>
              <select
                value={formData.section || 'A'}
                onChange={(e) => handleInputChange('section', e.target.value)}
                className={`w-full px-3 py-2 border rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                  errors.section ? 'border-red-300 dark:border-red-600' : 'border-gray-300 dark:border-slate-600'
                }`}
              >
                {availableSections.map(section => (
                  <option key={section} value={section}>{section}</option>
                ))}
              </select>
              {errors.section && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.section}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Nom de la classe
              </label>
              <input
                type="text"
                value={formData.name || ''}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 bg-gray-50 dark:bg-slate-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                placeholder="Généré automatiquement"
                readOnly
              />
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                Le nom est généré automatiquement à partir du niveau et de la section
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Capacité *
              </label>
              <input
                type="number"
                min="1"
                max="50"
                value={formData.capacity || ''}
                onChange={(e) => handleInputChange('capacity', parseInt(e.target.value) || 0)}
                className={`w-full px-3 py-2 border rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                  errors.capacity ? 'border-red-300 dark:border-red-600' : 'border-gray-300 dark:border-slate-600'
                }`}
                placeholder="Nombre maximum d'élèves"
              />
              {errors.capacity && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.capacity}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Année académique *
              </label>
              <input
                type="text"
                value={formData.academicYear || ''}
                onChange={(e) => handleInputChange('academicYear', e.target.value)}
                className={`w-full px-3 py-2 border rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                  errors.academicYear ? 'border-red-300 dark:border-red-600' : 'border-gray-300 dark:border-slate-600'
                }`}
                placeholder="2024-2025"
              />
              {errors.academicYear && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.academicYear}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Statut
              </label>
              <select
                value={formData.status || 'active'}
                onChange={(e) => handleInputChange('status', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              >
                <option value="active">Actif</option>
                <option value="inactive">Inactif</option>
              </select>
            </div>
          </div>

          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Description
            </label>
            <textarea
              value={formData.description || ''}
              onChange={(e) => handleInputChange('description', e.target.value)}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              placeholder="Description optionnelle de la classe"
            />
          </div>
        </div>

        {/* Assignations */}
        <div className="bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-slate-700 p-6">
          <div className="flex items-center mb-6">
            <Users className="h-5 w-5 text-blue-600 dark:text-blue-400 mr-2" />
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Assignations</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Enseignant principal
              </label>
              <select
                value={formData.mainTeacher || ''}
                onChange={(e) => handleInputChange('mainTeacher', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              >
                <option value="">Sélectionnez un enseignant</option>
                {availableTeachers.map(teacher => (
                  <option key={teacher} value={teacher}>{teacher}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Salle de classe
              </label>
              <select
                value={formData.classroom || ''}
                onChange={(e) => handleInputChange('classroom', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              >
                <option value="">Sélectionnez une salle</option>
                {availableClassrooms.map(classroom => (
                  <option key={classroom} value={classroom}>{classroom}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Matières */}
        <div className="bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-slate-700 p-6">
          <div className="flex items-center mb-6">
            <BookOpen className="h-5 w-5 text-blue-600 dark:text-blue-400 mr-2" />
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Matières Enseignées</h2>
          </div>
          <div className="space-y-4">
            {/* Matières communes */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Matières communes
              </label>
              <div className="flex flex-wrap gap-2">
                {commonSubjects.map(subject => (
                  <button
                    key={subject}
                    type="button"
                    onClick={() => addCommonSubject(subject)}
                    disabled={formData.subjects?.includes(subject)}
                    className={`px-3 py-1 text-sm rounded-full border transition-colors ${
                      formData.subjects?.includes(subject)
                        ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 border-blue-300 dark:border-blue-600 cursor-not-allowed'
                        : 'bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-slate-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-600'
                    }`}
                  >
                    {subject}
                  </button>
                ))}
              </div>
            </div>

            {/* Ajouter une matière personnalisée */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Ajouter une matière personnalisée
              </label>
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={newSubject}
                  onChange={(e) => setNewSubject(e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder="Nom de la matière"
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSubject())}
                />
                <button
                  type="button"
                  onClick={addSubject}
                  disabled={!newSubject.trim()}
                  className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Ajouter
                </button>
              </div>
            </div>

            {/* Matières sélectionnées */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Matières sélectionnées *
              </label>
              {formData.subjects && formData.subjects.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {formData.subjects.map((subject, index) => (
                    <div
                      key={index}
                      className="flex items-center space-x-2 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 px-3 py-1 rounded-full"
                    >
                      <span className="text-sm">{subject}</span>
                      <button
                        type="button"
                        onClick={() => removeSubject(subject)}
                        className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-200 transition-colors"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-500 dark:text-gray-400">Aucune matière sélectionnée</p>
              )}
              {errors.subjects && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.subjects}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-slate-700 p-6">
          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={onCancel}
              disabled={loading}
              className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? (
                <>
                  <div className="animate-spin -ml-1 mr-2 h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
                  Traitement...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4 mr-2" />
                  {classe ? 'Mettre à jour' : 'Créer la classe'}
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default ClasseForm;
