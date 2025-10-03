import React, { useState } from 'react';
import { Save, X, Calendar, MapPin, Clock, Users, Tag, FileText } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Textarea } from '../ui/textarea';
import { Alert, AlertDescription } from '../ui/alert';

interface EventData {
  id?: string;
  titre: string;
  description: string;
  type: 'EXAMEN' | 'REUNION' | 'CEREMONIE' | 'FORMATION' | 'CONFERENCE' | 'SPORT' | 'CULTUREL' | 'AUTRE';
  statut: 'PLANIFIE' | 'EN_COURS' | 'TERMINE' | 'ANNULE' | 'REPORTE';
  dateDebut: string;
  dateFin: string;
  heureDebut: string;
  heureFin: string;
  lieu: string;
  organisateur: string;
  participantsMax?: number;
  participantsInscrits?: number;
  estPublic: boolean;
  couleur: string;
  rappel?: number; // minutes avant l'événement
  notes?: string;
  pieceJointe?: string;
}

interface EventFormProps {
  eventData?: EventData;
  onSubmit: (data: EventData) => Promise<void>;
  onCancel: () => void;
  isSubmitting?: boolean;
  isEditing?: boolean;
}

const EventForm: React.FC<EventFormProps> = ({
  eventData,
  onSubmit,
  onCancel,
  isSubmitting = false,
  isEditing = false
}) => {
  const [formData, setFormData] = useState<EventData>({
    titre: '',
    description: '',
    type: 'REUNION',
    statut: 'PLANIFIE',
    dateDebut: '',
    dateFin: '',
    heureDebut: '09:00',
    heureFin: '10:00',
    lieu: '',
    organisateur: '',
    participantsMax: 50,
    participantsInscrits: 0,
    estPublic: true,
    couleur: '#3B82F6',
    rappel: 30,
    notes: '',
    pieceJointe: '',
    ...eventData
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const eventTypes = [
    { value: 'EXAMEN', label: 'Examen', color: '#EF4444' },
    { value: 'REUNION', label: 'Réunion', color: '#3B82F6' },
    { value: 'CEREMONIE', label: 'Cérémonie', color: '#8B5CF6' },
    { value: 'FORMATION', label: 'Formation', color: '#10B981' },
    { value: 'CONFERENCE', label: 'Conférence', color: '#F59E0B' },
    { value: 'SPORT', label: 'Sport', color: '#06B6D4' },
    { value: 'CULTUREL', label: 'Culturel', color: '#EC4899' },
    { value: 'AUTRE', label: 'Autre', color: '#6B7280' }
  ];

  const eventColors = [
    '#3B82F6', '#EF4444', '#10B981', '#F59E0B', 
    '#8B5CF6', '#06B6D4', '#EC4899', '#6B7280'
  ];

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.titre.trim()) {
      newErrors.titre = 'Le titre est requis';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'La description est requise';
    }

    if (!formData.dateDebut) {
      newErrors.dateDebut = 'La date de début est requise';
    }

    if (!formData.dateFin) {
      newErrors.dateFin = 'La date de fin est requise';
    }

    if (formData.dateDebut && formData.dateFin && formData.dateDebut > formData.dateFin) {
      newErrors.dateFin = 'La date de fin doit être après la date de début';
    }

    if (!formData.heureDebut) {
      newErrors.heureDebut = 'L\'heure de début est requise';
    }

    if (!formData.heureFin) {
      newErrors.heureFin = 'L\'heure de fin est requise';
    }

    if (formData.heureDebut && formData.heureFin && formData.heureDebut >= formData.heureFin) {
      newErrors.heureFin = 'L\'heure de fin doit être après l\'heure de début';
    }

    if (!formData.lieu.trim()) {
      newErrors.lieu = 'Le lieu est requis';
    }

    if (!formData.organisateur.trim()) {
      newErrors.organisateur = 'L\'organisateur est requis';
    }

    if (formData.participantsMax && formData.participantsMax < 1) {
      newErrors.participantsMax = 'Le nombre maximum de participants doit être positif';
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

  const handleTypeChange = (type: string) => {
    const selectedType = eventTypes.find(t => t.value === type);
    setFormData(prev => ({ 
      ...prev, 
      type: type as EventData['type'],
      couleur: selectedType?.color || prev.couleur
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Informations générales */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calendar className="h-5 w-5 text-edu-primary-600" />
            <span>Informations Générales</span>
          </CardTitle>
          <CardDescription>
            Détails de base de l'événement
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-edu-gray-700">
              Titre de l'événement *
            </label>
            <Input
              value={formData.titre}
              onChange={(e) => setFormData(prev => ({ ...prev, titre: e.target.value }))}
              placeholder="Ex: Réunion pédagogique mensuelle"
              className={errors.titre ? 'border-red-500' : ''}
            />
            {errors.titre && (
              <p className="text-sm text-red-600">{errors.titre}</p>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-edu-gray-700">
              Description *
            </label>
            <Textarea
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Description détaillée de l'événement..."
              rows={3}
              className={errors.description ? 'border-red-500' : ''}
            />
            {errors.description && (
              <p className="text-sm text-red-600">{errors.description}</p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-edu-gray-700">
                Type d'événement
              </label>
              <Select 
                value={formData.type} 
                onValueChange={handleTypeChange}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {eventTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      <div className="flex items-center space-x-2">
                        <div 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: type.color }}
                        />
                        <span>{type.label}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-edu-gray-700">
                Statut
              </label>
              <Select 
                value={formData.statut} 
                onValueChange={(value: EventData['statut']) => 
                  setFormData(prev => ({ ...prev, statut: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="PLANIFIE">Planifié</SelectItem>
                  <SelectItem value="EN_COURS">En cours</SelectItem>
                  <SelectItem value="TERMINE">Terminé</SelectItem>
                  <SelectItem value="ANNULE">Annulé</SelectItem>
                  <SelectItem value="REPORTE">Reporté</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-edu-gray-700">
              Couleur de l'événement
            </label>
            <div className="flex space-x-2">
              {eventColors.map((color) => (
                <button
                  key={color}
                  type="button"
                  className={`w-8 h-8 rounded-full border-2 ${
                    formData.couleur === color ? 'border-gray-800' : 'border-gray-300'
                  }`}
                  style={{ backgroundColor: color }}
                  onClick={() => setFormData(prev => ({ ...prev, couleur: color }))}
                />
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Date et heure */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Clock className="h-5 w-5 text-edu-primary-600" />
            <span>Date et Heure</span>
          </CardTitle>
          <CardDescription>
            Planification temporelle de l'événement
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-edu-gray-700">
                Date de début *
              </label>
              <Input
                type="date"
                value={formData.dateDebut}
                onChange={(e) => setFormData(prev => ({ ...prev, dateDebut: e.target.value }))}
                className={errors.dateDebut ? 'border-red-500' : ''}
              />
              {errors.dateDebut && (
                <p className="text-sm text-red-600">{errors.dateDebut}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-edu-gray-700">
                Date de fin *
              </label>
              <Input
                type="date"
                value={formData.dateFin}
                onChange={(e) => setFormData(prev => ({ ...prev, dateFin: e.target.value }))}
                className={errors.dateFin ? 'border-red-500' : ''}
              />
              {errors.dateFin && (
                <p className="text-sm text-red-600">{errors.dateFin}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-edu-gray-700">
                Heure de début *
              </label>
              <Input
                type="time"
                value={formData.heureDebut}
                onChange={(e) => setFormData(prev => ({ ...prev, heureDebut: e.target.value }))}
                className={errors.heureDebut ? 'border-red-500' : ''}
              />
              {errors.heureDebut && (
                <p className="text-sm text-red-600">{errors.heureDebut}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-edu-gray-700">
                Heure de fin *
              </label>
              <Input
                type="time"
                value={formData.heureFin}
                onChange={(e) => setFormData(prev => ({ ...prev, heureFin: e.target.value }))}
                className={errors.heureFin ? 'border-red-500' : ''}
              />
              {errors.heureFin && (
                <p className="text-sm text-red-600">{errors.heureFin}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-edu-gray-700">
              Rappel (minutes avant l'événement)
            </label>
            <Select 
              value={formData.rappel?.toString() || '30'} 
              onValueChange={(value) => setFormData(prev => ({ ...prev, rappel: Number(value) }))}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="0">Aucun rappel</SelectItem>
                <SelectItem value="15">15 minutes</SelectItem>
                <SelectItem value="30">30 minutes</SelectItem>
                <SelectItem value="60">1 heure</SelectItem>
                <SelectItem value="120">2 heures</SelectItem>
                <SelectItem value="1440">1 jour</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Lieu et organisation */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <MapPin className="h-5 w-5 text-edu-primary-600" />
            <span>Lieu et Organisation</span>
          </CardTitle>
          <CardDescription>
            Détails logistiques de l'événement
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-edu-gray-700">
                Lieu *
              </label>
              <Input
                value={formData.lieu}
                onChange={(e) => setFormData(prev => ({ ...prev, lieu: e.target.value }))}
                placeholder="Ex: Salle de conférence, Cour de récréation"
                className={errors.lieu ? 'border-red-500' : ''}
              />
              {errors.lieu && (
                <p className="text-sm text-red-600">{errors.lieu}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-edu-gray-700">
                Organisateur *
              </label>
              <Input
                value={formData.organisateur}
                onChange={(e) => setFormData(prev => ({ ...prev, organisateur: e.target.value }))}
                placeholder="Nom de l'organisateur"
                className={errors.organisateur ? 'border-red-500' : ''}
              />
              {errors.organisateur && (
                <p className="text-sm text-red-600">{errors.organisateur}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-edu-gray-700">
                Participants maximum
              </label>
              <Input
                type="number"
                value={formData.participantsMax || ''}
                onChange={(e) => setFormData(prev => ({ ...prev, participantsMax: Number(e.target.value) }))}
                placeholder="50"
                min="1"
                className={errors.participantsMax ? 'border-red-500' : ''}
              />
              {errors.participantsMax && (
                <p className="text-sm text-red-600">{errors.participantsMax}</p>
              )}
            </div>

            <div className="flex items-center space-x-2 mt-6">
              <input
                type="checkbox"
                id="estPublic"
                checked={formData.estPublic}
                onChange={(e) => setFormData(prev => ({ ...prev, estPublic: e.target.checked }))}
                className="rounded border-gray-300"
              />
              <label htmlFor="estPublic" className="text-sm font-medium text-edu-gray-700">
                Événement public
              </label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notes additionnelles */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <FileText className="h-5 w-5 text-edu-primary-600" />
            <span>Informations Complémentaires</span>
          </CardTitle>
          <CardDescription>
            Notes et documents additionnels
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-edu-gray-700">
              Notes additionnelles
            </label>
            <Textarea
              value={formData.notes || ''}
              onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
              placeholder="Notes, instructions spéciales, matériel requis..."
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-edu-gray-700">
              Pièce jointe (URL)
            </label>
            <Input
              type="url"
              value={formData.pieceJointe || ''}
              onChange={(e) => setFormData(prev => ({ ...prev, pieceJointe: e.target.value }))}
              placeholder="https://..."
            />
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
                : 'Créer l\'événement'
            }
          </span>
        </Button>
      </div>
    </form>
  );
};

export default EventForm;
