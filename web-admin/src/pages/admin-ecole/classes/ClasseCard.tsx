import React from 'react';
import { MapPin, User, BookOpen, Calendar, Eye, Edit, Trash2 } from 'lucide-react';
import { AdminEcoleCard } from '../../../components/ui/AdminEcole/AdminEcoleCard';
import { AdminEcoleButton } from '../../../components/ui/AdminEcole/AdminEcoleButton';
import { AdminEcoleBadge } from '../../../components/ui/AdminEcole/AdminEcoleBadge';

interface Classe {
  id: string;
  name: string;
  level: string;
  section: string;
  capacity: number;
  currentStudents: number;
  mainTeacher?: string;
  subjects: string[];
  schedule?: string;
  classroom?: string;
  status: 'active' | 'inactive' | 'full';
  academicYear: string;
}

interface ClasseCardProps {
  classe: Classe;
  variant?: 'default' | 'compact' | 'detailed';
  onView?: (classe: Classe) => void;
  onEdit?: (classe: Classe) => void;
  onDelete?: (classe: Classe) => void;
}

const ClasseCard: React.FC<ClasseCardProps> = ({
  classe,
  variant = 'default',
  onView,
  onEdit,
  onDelete
}) => {
  const getStatusBadge = (status: Classe['status']) => {
    switch (status) {
      case 'active':
        return <AdminEcoleBadge variant="success">Actif</AdminEcoleBadge>;
      case 'full':
        return <AdminEcoleBadge variant="warning">Complet</AdminEcoleBadge>;
      case 'inactive':
        return <AdminEcoleBadge variant="error">Inactif</AdminEcoleBadge>;
      default:
        return <AdminEcoleBadge variant="neutral">Inconnu</AdminEcoleBadge>;
    }
  };

  const getOccupancyPercentage = () => {
    return Math.min((classe.currentStudents / classe.capacity) * 100, 100);
  };

  const getOccupancyColor = () => {
    const percentage = getOccupancyPercentage();
    if (percentage >= 100) return 'bg-error';
    if (percentage >= 90) return 'bg-warning';
    return 'bg-success';
  };

  if (variant === 'compact') {
    return (
      <AdminEcoleCard className="hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary-100 rounded-lg">
              <BookOpen className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-text">{classe.name}</h3>
              <p className="text-sm text-text-muted">
                {classe.currentStudents}/{classe.capacity} élèves
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            {getStatusBadge(classe.status)}
            {onView && (
              <AdminEcoleButton
                variant="ghost"
                size="sm"
                icon={Eye}
                onClick={() => onView(classe)}
              >
                Voir
              </AdminEcoleButton>
            )}
          </div>
        </div>
      </AdminEcoleCard>
    );
  }

  if (variant === 'detailed') {
    return (
      <AdminEcoleCard className="hover:shadow-md transition-shadow">
        <div className="space-y-4">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-primary-100 rounded-lg">
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-text">{classe.name}</h3>
                <p className="text-sm text-text-muted">Année académique {classe.academicYear}</p>
              </div>
            </div>
            {getStatusBadge(classe.status)}
          </div>

          {/* Informations principales */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <User className="h-4 w-4 text-text-muted" />
                <span className="text-sm text-text-secondary">Enseignant principal:</span>
                <span className="text-sm font-medium text-text">
                  {classe.mainTeacher || 'Non assigné'}
                </span>
              </div>
              
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-text-muted" />
                <span className="text-sm text-text-secondary">Salle:</span>
                <span className="text-sm font-medium text-text">
                  {classe.classroom || 'Non assignée'}
                </span>
              </div>

              {classe.schedule && (
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4 text-text-muted" />
                  <span className="text-sm text-text-secondary">Horaire:</span>
                  <span className="text-sm font-medium text-text">{classe.schedule}</span>
                </div>
              )}
            </div>

            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-text-secondary">Effectif</span>
                  <span className="text-sm font-medium text-text">
                    {classe.currentStudents}/{classe.capacity}
                  </span>
                </div>
                <div className="w-full bg-surface-variant rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${getOccupancyColor()}`}
                    style={{ width: `${getOccupancyPercentage()}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Matières */}
          <div>
            <h4 className="text-sm font-medium text-text mb-2">Matières enseignées</h4>
            <div className="flex flex-wrap gap-2">
              {classe.subjects.map((subject, index) => (
                <AdminEcoleBadge key={index} variant="info" size="sm">
                  {subject}
                </AdminEcoleBadge>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end space-x-2 pt-2 border-t border-border">
            {onView && (
              <AdminEcoleButton
                variant="ghost"
                size="sm"
                icon={Eye}
                onClick={() => onView(classe)}
              >
                Voir détails
              </AdminEcoleButton>
            )}
            {onEdit && (
              <AdminEcoleButton
                variant="outline"
                size="sm"
                icon={Edit}
                onClick={() => onEdit(classe)}
              >
                Modifier
              </AdminEcoleButton>
            )}
            {onDelete && (
              <AdminEcoleButton
                variant="ghost"
                size="sm"
                icon={Trash2}
                onClick={() => onDelete(classe)}
              >
                Supprimer
              </AdminEcoleButton>
            )}
          </div>
        </div>
      </AdminEcoleCard>
    );
  }

  // Variant par défaut
  return (
    <AdminEcoleCard className="hover:shadow-md transition-shadow">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary-100 rounded-lg">
              <BookOpen className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-text">{classe.name}</h3>
              <p className="text-sm text-text-muted">{classe.level} - Section {classe.section}</p>
            </div>
          </div>
          {getStatusBadge(classe.status)}
        </div>

        {/* Informations */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-text-secondary">Enseignant:</span>
            <span className="font-medium text-text">
              {classe.mainTeacher || 'Non assigné'}
            </span>
          </div>
          
          <div className="flex items-center justify-between text-sm">
            <span className="text-text-secondary">Salle:</span>
            <span className="font-medium text-text">
              {classe.classroom || 'Non assignée'}
            </span>
          </div>

          <div>
            <div className="flex items-center justify-between text-sm mb-1">
              <span className="text-text-secondary">Effectif:</span>
              <span className="font-medium text-text">
                {classe.currentStudents}/{classe.capacity}
              </span>
            </div>
            <div className="w-full bg-surface-variant rounded-full h-2">
              <div
                className={`h-2 rounded-full ${getOccupancyColor()}`}
                style={{ width: `${getOccupancyPercentage()}%` }}
              />
            </div>
          </div>
        </div>

        {/* Matières (limitées) */}
        <div>
          <div className="flex flex-wrap gap-1">
            {classe.subjects.slice(0, 3).map((subject, index) => (
              <AdminEcoleBadge key={index} variant="info" size="sm">
                {subject}
              </AdminEcoleBadge>
            ))}
            {classe.subjects.length > 3 && (
              <AdminEcoleBadge variant="neutral" size="sm">
                +{classe.subjects.length - 3}
              </AdminEcoleBadge>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end space-x-2 pt-2 border-t border-border">
          {onView && (
            <AdminEcoleButton
              variant="ghost"
              size="sm"
              icon={Eye}
              onClick={() => onView(classe)}
            >
              Voir
            </AdminEcoleButton>
          )}
          {onEdit && (
            <AdminEcoleButton
              variant="outline"
              size="sm"
              icon={Edit}
              onClick={() => onEdit(classe)}
            >
              Modifier
            </AdminEcoleButton>
          )}
          {onDelete && (
            <AdminEcoleButton
              variant="ghost"
              size="sm"
              icon={Trash2}
              onClick={() => onDelete(classe)}
            >
              Supprimer
            </AdminEcoleButton>
          )}
        </div>
      </div>
    </AdminEcoleCard>
  );
};

export default ClasseCard;
