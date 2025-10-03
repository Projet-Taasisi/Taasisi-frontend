import React, { useState } from 'react';
import { Save, X, School, MapPin, Phone, Mail, User, Calendar } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Textarea } from '../ui/textarea';
import { Alert, AlertDescription } from '../ui/alert';

interface SchoolData {
  id?: string;
  nom: string;
  adresse: string;
  ville: string;
  province: string;
  codePostal?: string;
  telephone: string;
  email: string;
  siteWeb?: string;
  typeEcole: 'PRIMAIRE' | 'SECONDAIRE' | 'MIXTE';
  statut: 'ACTIVE' | 'SUSPENDUE' | 'FERMEE';
  capaciteMax: number;
  anneeFondation: number;
  numeroAgrement: string;
  directeur: {
    nom: string;
    prenom: string;
    telephone: string;
    email: string;
  };
  description?: string;
  logo?: string;
}

interface SchoolFormProps {
  schoolData?: SchoolData;
  onSubmit: (data: SchoolData) => Promise<void>;
  onCancel: () => void;
  isSubmitting?: boolean;
  isEditing?: boolean;
}

const SchoolForm: React.FC<SchoolFormProps> = ({
  schoolData,
  onSubmit,
  onCancel,
  isSubmitting = false,
  isEditing = false
}) => {
  const [formData, setFormData] = useState<SchoolData>({
    nom: '',
    adresse: '',
    ville: '',
    province: 'Nord-Kivu',
    codePostal: '',
    telephone: '',
    email: '',
    siteWeb: '',
    typeEcole: 'SECONDAIRE',
    statut: 'ACTIVE',
    capaciteMax: 500,
    anneeFondation: new Date().getFullYear(),
    numeroAgrement: '',
    directeur: {
      nom: '',
      prenom: '',
      telephone: '',
      email: ''
    },
    description: '',
    logo: '',
    ...schoolData
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const provinces = [
    'Kinshasa', 'Kongo Central', 'Kwango', 'Kwilu', 'Mai-Ndombe',
    'Kasaï', 'Kasaï Central', 'Kasaï Oriental', 'Lomami', 'Sankuru',
    'Maniema', 'Sud-Kivu', 'Nord-Kivu', 'Ituri', 'Haut-Uele',
    'Bas-Uele', 'Tshopo', 'Mongala', 'Nord-Ubangi', 'Sud-Ubangi',
    'Équateur', 'Tshuapa', 'Haut-Katanga', 'Lualaba', 'Haut-Lomami', 'Tanganyika'
  ];

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.nom.trim()) {
      newErrors.nom = 'Le nom de l\'école est requis';
    }

    if (!formData.adresse.trim()) {
      newErrors.adresse = 'L\'adresse est requise';
    }

    if (!formData.ville.trim()) {
      newErrors.ville = 'La ville est requise';
    }

    if (!formData.telephone.trim()) {
      newErrors.telephone = 'Le téléphone est requis';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'L\'email est requis';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Format d\'email invalide';
    }

    if (formData.capaciteMax < 50 || formData.capaciteMax > 5000) {
      newErrors.capaciteMax = 'La capacité doit être entre 50 et 5000';
    }

    if (formData.anneeFondation < 1900 || formData.anneeFondation > new Date().getFullYear()) {
      newErrors.anneeFondation = 'Année de fondation invalide';
    }

    if (!formData.numeroAgrement.trim()) {
      newErrors.numeroAgrement = 'Le numéro d\'agrément est requis';
    }

    if (!formData.directeur.nom.trim()) {
      newErrors.directeurNom = 'Le nom du directeur est requis';
    }

    if (!formData.directeur.prenom.trim()) {
      newErrors.directeurPrenom = 'Le prénom du directeur est requis';
    }

    if (!formData.directeur.telephone.trim()) {
      newErrors.directeurTelephone = 'Le téléphone du directeur est requis';
    }

    if (!formData.directeur.email.trim()) {
      newErrors.directeurEmail = 'L\'email du directeur est requis';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.directeur.email)) {
      newErrors.directeurEmail = 'Format d\'email du directeur invalide';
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

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Informations générales */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <School className="h-5 w-5 text-edu-primary-600" />
            <span>Informations Générales</span>
          </CardTitle>
          <CardDescription>
            Informations de base de l'établissement scolaire
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-edu-gray-700">
                Nom de l'école *
              </label>
              <Input
                value={formData.nom}
                onChange={(e) => setFormData(prev => ({ ...prev, nom: e.target.value }))}
                placeholder="Ex: École Secondaire Saint-Joseph"
                className={errors.nom ? 'border-red-500' : ''}
              />
              {errors.nom && (
                <p className="text-sm text-red-600">{errors.nom}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-edu-gray-700">
                Type d'école
              </label>
              <Select 
                value={formData.typeEcole} 
                onValueChange={(value: 'PRIMAIRE' | 'SECONDAIRE' | 'MIXTE') => 
                  setFormData(prev => ({ ...prev, typeEcole: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="PRIMAIRE">École Primaire</SelectItem>
                  <SelectItem value="SECONDAIRE">École Secondaire</SelectItem>
                  <SelectItem value="MIXTE">École Mixte (Primaire + Secondaire)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-edu-gray-700">
                Statut
              </label>
              <Select 
                value={formData.statut} 
                onValueChange={(value: 'ACTIVE' | 'SUSPENDUE' | 'FERMEE') => 
                  setFormData(prev => ({ ...prev, statut: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ACTIVE">Active</SelectItem>
                  <SelectItem value="SUSPENDUE">Suspendue</SelectItem>
                  <SelectItem value="FERMEE">Fermée</SelectItem>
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
                min="50"
                max="5000"
                className={errors.capaciteMax ? 'border-red-500' : ''}
              />
              {errors.capaciteMax && (
                <p className="text-sm text-red-600">{errors.capaciteMax}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-edu-gray-700">
                Année de fondation *
              </label>
              <Input
                type="number"
                value={formData.anneeFondation}
                onChange={(e) => setFormData(prev => ({ ...prev, anneeFondation: Number(e.target.value) }))}
                min="1900"
                max={new Date().getFullYear()}
                className={errors.anneeFondation ? 'border-red-500' : ''}
              />
              {errors.anneeFondation && (
                <p className="text-sm text-red-600">{errors.anneeFondation}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-edu-gray-700">
                Numéro d'agrément *
              </label>
              <Input
                value={formData.numeroAgrement}
                onChange={(e) => setFormData(prev => ({ ...prev, numeroAgrement: e.target.value }))}
                placeholder="Ex: AGR/MIN-EPS/2024/001"
                className={errors.numeroAgrement ? 'border-red-500' : ''}
              />
              {errors.numeroAgrement && (
                <p className="text-sm text-red-600">{errors.numeroAgrement}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-edu-gray-700">
              Description
            </label>
            <Textarea
              value={formData.description || ''}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Description de l'école, sa mission, ses valeurs..."
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      {/* Localisation */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <MapPin className="h-5 w-5 text-edu-primary-600" />
            <span>Localisation</span>
          </CardTitle>
          <CardDescription>
            Adresse et localisation de l'école
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-edu-gray-700">
              Adresse complète *
            </label>
            <Input
              value={formData.adresse}
              onChange={(e) => setFormData(prev => ({ ...prev, adresse: e.target.value }))}
              placeholder="Ex: Avenue de la Paix, Quartier Himbi"
              className={errors.adresse ? 'border-red-500' : ''}
            />
            {errors.adresse && (
              <p className="text-sm text-red-600">{errors.adresse}</p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-edu-gray-700">
                Ville *
              </label>
              <Input
                value={formData.ville}
                onChange={(e) => setFormData(prev => ({ ...prev, ville: e.target.value }))}
                placeholder="Ex: Bunia, Goma"
                className={errors.ville ? 'border-red-500' : ''}
              />
              {errors.ville && (
                <p className="text-sm text-red-600">{errors.ville}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-edu-gray-700">
                Province
              </label>
              <Select 
                value={formData.province} 
                onValueChange={(value) => setFormData(prev => ({ ...prev, province: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {provinces.map((province) => (
                    <SelectItem key={province} value={province}>
                      {province}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-edu-gray-700">
                Code postal
              </label>
              <Input
                value={formData.codePostal || ''}
                onChange={(e) => setFormData(prev => ({ ...prev, codePostal: e.target.value }))}
                placeholder="Ex: 12345"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Contact */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Phone className="h-5 w-5 text-edu-primary-600" />
            <span>Informations de Contact</span>
          </CardTitle>
          <CardDescription>
            Moyens de communication avec l'école
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-edu-gray-700">
                Téléphone *
              </label>
              <Input
                value={formData.telephone}
                onChange={(e) => setFormData(prev => ({ ...prev, telephone: e.target.value }))}
                placeholder="+243 xxx xxx xxx"
                className={errors.telephone ? 'border-red-500' : ''}
              />
              {errors.telephone && (
                <p className="text-sm text-red-600">{errors.telephone}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-edu-gray-700">
                Email *
              </label>
              <Input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                placeholder="contact@ecole.cd"
                className={errors.email ? 'border-red-500' : ''}
              />
              {errors.email && (
                <p className="text-sm text-red-600">{errors.email}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-edu-gray-700">
              Site web
            </label>
            <Input
              type="url"
              value={formData.siteWeb || ''}
              onChange={(e) => setFormData(prev => ({ ...prev, siteWeb: e.target.value }))}
              placeholder="https://www.ecole.cd"
            />
          </div>
        </CardContent>
      </Card>

      {/* Directeur */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <User className="h-5 w-5 text-edu-primary-600" />
            <span>Directeur de l'École</span>
          </CardTitle>
          <CardDescription>
            Informations du directeur principal
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-edu-gray-700">
                Nom *
              </label>
              <Input
                value={formData.directeur.nom}
                onChange={(e) => setFormData(prev => ({ 
                  ...prev, 
                  directeur: { ...prev.directeur, nom: e.target.value }
                }))}
                placeholder="Nom de famille"
                className={errors.directeurNom ? 'border-red-500' : ''}
              />
              {errors.directeurNom && (
                <p className="text-sm text-red-600">{errors.directeurNom}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-edu-gray-700">
                Prénom *
              </label>
              <Input
                value={formData.directeur.prenom}
                onChange={(e) => setFormData(prev => ({ 
                  ...prev, 
                  directeur: { ...prev.directeur, prenom: e.target.value }
                }))}
                placeholder="Prénom"
                className={errors.directeurPrenom ? 'border-red-500' : ''}
              />
              {errors.directeurPrenom && (
                <p className="text-sm text-red-600">{errors.directeurPrenom}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-edu-gray-700">
                Téléphone *
              </label>
              <Input
                value={formData.directeur.telephone}
                onChange={(e) => setFormData(prev => ({ 
                  ...prev, 
                  directeur: { ...prev.directeur, telephone: e.target.value }
                }))}
                placeholder="+243 xxx xxx xxx"
                className={errors.directeurTelephone ? 'border-red-500' : ''}
              />
              {errors.directeurTelephone && (
                <p className="text-sm text-red-600">{errors.directeurTelephone}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-edu-gray-700">
                Email *
              </label>
              <Input
                type="email"
                value={formData.directeur.email}
                onChange={(e) => setFormData(prev => ({ 
                  ...prev, 
                  directeur: { ...prev.directeur, email: e.target.value }
                }))}
                placeholder="directeur@ecole.cd"
                className={errors.directeurEmail ? 'border-red-500' : ''}
              />
              {errors.directeurEmail && (
                <p className="text-sm text-red-600">{errors.directeurEmail}</p>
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
                : 'Créer l\'école'
            }
          </span>
        </Button>
      </div>
    </form>
  );
};

export default SchoolForm;
