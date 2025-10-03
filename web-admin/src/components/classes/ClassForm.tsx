import React, { useState, useEffect } from 'react';
import { Save, X, Users, BookOpen, Calendar, User } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Textarea } from '../ui/textarea';
import { Badge } from '../ui/badge';
import { Alert, AlertDescription } from '../ui/alert';

interface Teacher {
  id: string;
  nom: string;
  prenom: string;
  specialite: string;
}

interface Subject {
  id: string;
  nom: string;
  coefficient: number;
}

interface ClassData {
  id?: string;
  nom: string;
  niveau: string;
  section: string;
  capaciteMax: number;
  salle?: string;
  titulaire?: string;
  description?: string;
  anneeScolaire: string;
  subjects: string[];
  fraisInscription: number;
  fraisMensuel: number;
}

interface ClassFormProps {
  classData?: ClassData;
  onSubmit: (data: ClassData) => Promise<void>;
  onCancel: () => void;
  isSubmitting?: boolean;
  teachers: Teacher[];
  subjects: Subject[];
  isEditing?: boolean;
}

const ClassForm: React.FC<ClassFormProps> = ({
  classData,
  onSubmit,
  onCancel,
  isSubmitting = false,
  teachers,
  subjects,
  isEditing = false
}) => {
  const [formData, setFormData] = useState<ClassData>({
    nom: '',
    niveau: '',
    section: 'GENERALE',
    capaciteMax: 30,
    salle: '',
    titulaire: '',
    description: '',
    anneeScolaire: new Date().getFullYear() + '-' + (new Date().getFullYear() + 1),
    subjects: [],
    fraisInscription: 0,
    fraisMensuel: 0,
    ...classData
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const niveaux = [
    '7ème année', '8ème année', '1ère année', '2ème année', 
    '3ème année', '4ème année', '5ème année', '6ème année'
  ];

  const sections = [
    { value: 'GENERALE', label: 'Générale' },
    { value: 'SCIENTIFIQUE', label: 'Scientifique' },
    { value: 'LITTERAIRE', label: 'Littéraire' },
    { value: 'TECHNIQUE', label: 'Technique' },
    { value: 'COMMERCIALE', label: 'Commerciale' },
    { value: 'PEDAGOGIQUE', label: 'Pédagogique' },
    { value: 'COUPE_COUTURE', label: 'Coupe et Couture' },
    { value: 'MENUISERIE', label: 'Menuiserie' },
    { value: 'ELECTRICITE', label: 'Électricité' }
  ];

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.nom.trim()) {
      newErrors.nom = 'Le nom de la classe est requis';
    }

    if (!formData.niveau) {
      newErrors.niveau = 'Le niveau est requis';
    }

    if (formData.capaciteMax < 1 || formData.capaciteMax > 100) {
      newErrors.capaciteMax = 'La capacité doit être entre 1 et 100';
    }

    if (formData.fraisInscription < 0) {
      newErrors.fraisInscription = 'Les frais d\'inscription ne peuvent pas être négatifs';
    }

    if (formData.fraisMensuel < 0) {
      newErrors.fraisMensuel = 'Les frais mensuels ne peuvent pas être négatifs';
    }

    if (formData.subjects.length === 0) {
      newErrors.subjects = 'Au moins une matière doit être sélectionnée';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      await onSubmit(formData);
    } catch (error) {
      console.error('Erreur lors de la soumission:', error);
    }
  };

  const handleSubjectToggle = (subjectId: string) => {
    setFormData(prev => ({
      ...prev,
      subjects: prev.subjects.includes(subjectId)
        ? prev.subjects.filter(id => id !== subjectId)
        : [...prev.subjects, subjectId]
    }));
  };

  const generateClassName = () => {
    if (formData.niveau && formData.section) {
      const niveauShort = formData.niveau.split('ème')[0] || formData.niveau.split('ère')[0];
      const sectionShort = sections.find(s => s.value === formData.section)?.label.charAt(0) || 'A';
      return `${niveauShort}${niveauShort.includes('ème') ? 'ème' : 'ère'} ${sectionShort}`;
    }
    return '';
  };

  useEffect(() => {
    if (!isEditing && formData.niveau && formData.section) {
      const suggestedName = generateClassName();
      setFormData(prev => ({ ...prev, nom: suggestedName }));
    }
  }, [formData.niveau, formData.section, isEditing]);

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Informations de base */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <BookOpen className="h-5 w-5 text-edu-primary-600" />
            <span>Informations de Base</span>
          </CardTitle>
          <CardDescription>
            Définissez les caractéristiques principales de la classe
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-edu-gray-700">
                Nom de la classe *
              </label>
              <Input
                value={formData.nom}
                onChange={(e) => setFormData(prev => ({ ...prev, nom: e.target.value }))}
                placeholder="Ex: 7ème A, 1ère Scientifique"
                className={errors.nom ? 'border-red-500' : ''}
              />
              {errors.nom && (
                <p className="text-sm text-red-600">{errors.nom}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-edu-gray-700">
                Niveau *
              </label>
              <Select 
                value={formData.niveau} 
                onValueChange={(value) => setFormData(prev => ({ ...prev, niveau: value }))}
              >
                <SelectTrigger className={errors.niveau ? 'border-red-500' : ''}>
                  <SelectValue placeholder="Sélectionner le niveau" />
                </SelectTrigger>
                <SelectContent>
                  {niveaux.map((niveau) => (
                    <SelectItem key={niveau} value={niveau}>
                      {niveau}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.niveau && (
                <p className="text-sm text-red-600">{errors.niveau}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-edu-gray-700">
                Section
              </label>
              <Select 
                value={formData.section} 
                onValueChange={(value) => setFormData(prev => ({ ...prev, section: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {sections.map((section) => (
                    <SelectItem key={section.value} value={section.value}>
                      {section.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-edu-gray-700">
                Capacité maximale *
              </label>
              <Input
                type="number"
                value={formData.capaciteMax}
                onChange={(e) => setFormData(prev => ({ ...prev, capaciteMax: Number(e.target.value) }))}
                min="1"
                max="100"
                className={errors.capaciteMax ? 'border-red-500' : ''}
              />
              {errors.capaciteMax && (
                <p className="text-sm text-red-600">{errors.capaciteMax}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-edu-gray-700">
                Salle de classe
              </label>
              <Input
                value={formData.salle || ''}
                onChange={(e) => setFormData(prev => ({ ...prev, salle: e.target.value }))}
                placeholder="Ex: Salle 101, Bâtiment A"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-edu-gray-700">
                Année scolaire
              </label>
              <Input
                value={formData.anneeScolaire}
                onChange={(e) => setFormData(prev => ({ ...prev, anneeScolaire: e.target.value }))}
                placeholder="2024-2025"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-edu-gray-700">
              Description
            </label>
            <Textarea
              value={formData.description || ''}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Description optionnelle de la classe..."
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      {/* Titulaire */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <User className="h-5 w-5 text-edu-primary-600" />
            <span>Titulaire de Classe</span>
          </CardTitle>
          <CardDescription>
            Assignez un enseignant comme titulaire de cette classe
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <label className="text-sm font-medium text-edu-gray-700">
              Enseignant titulaire
            </label>
            <Select 
              value={formData.titulaire || ''} 
              onValueChange={(value) => setFormData(prev => ({ ...prev, titulaire: value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Sélectionner un titulaire" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">Aucun titulaire</SelectItem>
                {teachers.map((teacher) => (
                  <SelectItem key={teacher.id} value={teacher.id}>
                    {teacher.prenom} {teacher.nom} - {teacher.specialite}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Matières */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <BookOpen className="h-5 w-5 text-edu-primary-600" />
            <span>Matières Enseignées</span>
          </CardTitle>
          <CardDescription>
            Sélectionnez les matières qui seront enseignées dans cette classe
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {errors.subjects && (
              <Alert>
                <AlertDescription className="text-red-600">
                  {errors.subjects}
                </AlertDescription>
              </Alert>
            )}
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {subjects.map((subject) => {
                const isSelected = formData.subjects.includes(subject.id);
                return (
                  <div
                    key={subject.id}
                    className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                      isSelected 
                        ? 'border-edu-primary-500 bg-edu-primary-50' 
                        : 'border-edu-gray-200 hover:border-edu-gray-300'
                    }`}
                    onClick={() => handleSubjectToggle(subject.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-edu-gray-900">
                          {subject.nom}
                        </div>
                        <div className="text-sm text-edu-gray-600">
                          Coefficient: {subject.coefficient}
                        </div>
                      </div>
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => handleSubjectToggle(subject.id)}
                        className="h-4 w-4 text-edu-primary-600 rounded"
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {formData.subjects.length > 0 && (
              <div className="mt-4">
                <p className="text-sm font-medium text-edu-gray-700 mb-2">
                  Matières sélectionnées ({formData.subjects.length}):
                </p>
                <div className="flex flex-wrap gap-2">
                  {formData.subjects.map((subjectId) => {
                    const subject = subjects.find(s => s.id === subjectId);
                    return subject ? (
                      <Badge key={subjectId} variant="secondary">
                        {subject.nom}
                      </Badge>
                    ) : null;
                  })}
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Frais scolaires */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calendar className="h-5 w-5 text-edu-primary-600" />
            <span>Frais Scolaires</span>
          </CardTitle>
          <CardDescription>
            Définissez les frais d'inscription et mensuels pour cette classe
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-edu-gray-700">
                Frais d'inscription (USD)
              </label>
              <Input
                type="number"
                value={formData.fraisInscription}
                onChange={(e) => setFormData(prev => ({ ...prev, fraisInscription: Number(e.target.value) }))}
                min="0"
                step="0.01"
                className={errors.fraisInscription ? 'border-red-500' : ''}
              />
              {errors.fraisInscription && (
                <p className="text-sm text-red-600">{errors.fraisInscription}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-edu-gray-700">
                Frais mensuels (USD)
              </label>
              <Input
                type="number"
                value={formData.fraisMensuel}
                onChange={(e) => setFormData(prev => ({ ...prev, fraisMensuel: Number(e.target.value) }))}
                min="0"
                step="0.01"
                className={errors.fraisMensuel ? 'border-red-500' : ''}
              />
              {errors.fraisMensuel && (
                <p className="text-sm text-red-600">{errors.fraisMensuel}</p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex items-center justify-between pt-6 border-t">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isSubmitting}
          className="flex items-center space-x-2"
        >
          <X className="h-4 w-4" />
          <span>Annuler</span>
        </Button>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="flex items-center space-x-2 bg-edu-primary-600 hover:bg-edu-primary-700"
        >
          <Save className={`h-4 w-4 ${isSubmitting ? 'animate-pulse' : ''}`} />
          <span>
            {isSubmitting 
              ? 'Sauvegarde...' 
              : isEditing 
                ? 'Mettre à jour' 
                : 'Créer la classe'
            }
          </span>
        </Button>
      </div>
    </form>
  );
};

export default ClassForm;
