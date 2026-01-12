import React from 'react';
import { Eye, Edit, Trash2, Phone, Calendar, User } from 'lucide-react';
import { AdminEcoleCard } from '../../../components/ui/AdminEcole/AdminEcoleCard';
import { AdminEcoleButton } from '../../../components/ui/AdminEcole/AdminEcoleButton';
import { AdminEcoleBadge } from '../../../components/ui/AdminEcole/AdminEcoleBadge';

interface Student {
  id: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: 'M' | 'F';
  class: string;
  status: 'active' | 'pending' | 'suspended' | 'graduated';
  parentName: string;
  parentPhone: string;
  enrollmentDate: string;
  photo?: string;
}

interface EleveCardProps {
  student: Student;
  onView?: (student: Student) => void;
  onEdit?: (student: Student) => void;
  onDelete?: (student: Student) => void;
  variant?: 'default' | 'compact' | 'detailed';
}

const EleveCard: React.FC<EleveCardProps> = ({
  student,
  onView,
  onEdit,
  onDelete,
  variant = 'default'
}) => {
  const calculateAge = (dateOfBirth: string) => {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    
    return age;
  };

  const getStatusBadge = (status: Student['status']) => {
    const statusConfig = {
      active: { variant: 'success' as const, label: 'Actif', dot: true },
      pending: { variant: 'warning' as const, label: 'En attente', dot: true },
      suspended: { variant: 'error' as const, label: 'Suspendu', dot: true },
      graduated: { variant: 'info' as const, label: 'Diplômé', dot: true }
    };

    const config = statusConfig[status];
    return (
      <AdminEcoleBadge variant={config.variant} size="sm">
        {config.label}
      </AdminEcoleBadge>
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  if (variant === 'compact') {
    return (
      <AdminEcoleCard className="hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex-shrink-0 h-12 w-12">
              {student.photo ? (
                <img
                  src={student.photo}
                  alt={`${student.firstName} ${student.lastName}`}
                  className="h-12 w-12 rounded-full object-cover"
                />
              ) : (
                <div className="h-12 w-12 rounded-full bg-primary-100 flex items-center justify-center">
                  <span className="text-lg font-medium text-primary-700">
                    {student.firstName[0]}{student.lastName[0]}
                  </span>
                </div>
              )}
            </div>
            <div>
              <h3 className="text-lg font-semibold text-text">
                {student.firstName} {student.lastName}
              </h3>
              <p className="text-sm text-text-secondary">{student.class}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            {getStatusBadge(student.status)}
            <div className="flex space-x-1">
              {onView && (
                <AdminEcoleButton variant="ghost" size="sm" icon={Eye} onClick={() => onView(student)}>
                  Voir
                </AdminEcoleButton>
              )}
              {onEdit && (
                <AdminEcoleButton variant="ghost" size="sm" icon={Edit} onClick={() => onEdit(student)}>
                  Modifier
                </AdminEcoleButton>
              )}
            </div>
          </div>
        </div>
      </AdminEcoleCard>
    );
  }

  if (variant === 'detailed') {
    return (
      <AdminEcoleCard className="hover:shadow-md transition-shadow">
        <div className="space-y-4">
          {/* Header avec photo et infos principales */}
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0">
                {student.photo ? (
                  <img
                    src={student.photo}
                    alt={`${student.firstName} ${student.lastName}`}
                    className="h-16 w-16 rounded-full object-cover"
                  />
                ) : (
                  <div className="h-16 w-16 rounded-full bg-primary-100 flex items-center justify-center">
                    <span className="text-xl font-medium text-primary-700">
                      {student.firstName[0]}{student.lastName[0]}
                    </span>
                  </div>
                )}
              </div>
              <div>
                <h3 className="text-xl font-bold text-text">
                  {student.firstName} {student.lastName}
                </h3>
                <p className="text-text-secondary">{student.class} • {calculateAge(student.dateOfBirth)} ans</p>
                <div className="mt-1">
                  {getStatusBadge(student.status)}
                </div>
              </div>
            </div>
            <div className="flex space-x-2">
              {onView && (
                <AdminEcoleButton variant="outline" size="sm" icon={Eye} onClick={() => onView(student)}>
                  Voir
                </AdminEcoleButton>
              )}
              {onEdit && (
                <AdminEcoleButton variant="primary" size="sm" icon={Edit} onClick={() => onEdit(student)}>
                  Modifier
                </AdminEcoleButton>
              )}
              {onDelete && (
                <AdminEcoleButton variant="error" size="sm" icon={Trash2} onClick={() => onDelete(student)} />
              )}
            </div>
          </div>

          {/* Informations détaillées */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-border">
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-sm">
                <User className="h-4 w-4 text-text-muted" />
                <span className="text-text-secondary">Genre:</span>
                <span className="font-medium">{student.gender === 'M' ? 'Masculin' : 'Féminin'}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Calendar className="h-4 w-4 text-text-muted" />
                <span className="text-text-secondary">Né(e) le:</span>
                <span className="font-medium">{formatDate(student.dateOfBirth)}</span>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-sm">
                <User className="h-4 w-4 text-text-muted" />
                <span className="text-text-secondary">Parent/Tuteur:</span>
                <span className="font-medium">{student.parentName}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Phone className="h-4 w-4 text-text-muted" />
                <span className="text-text-secondary">Téléphone:</span>
                <span className="font-medium">{student.parentPhone}</span>
              </div>
            </div>
          </div>

          {/* Date d'inscription */}
          <div className="pt-2 border-t border-border-light">
            <p className="text-xs text-text-muted">
              Inscrit(e) le {formatDate(student.enrollmentDate)}
            </p>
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
            <div className="flex-shrink-0">
              {student.photo ? (
                <img
                  src={student.photo}
                  alt={`${student.firstName} ${student.lastName}`}
                  className="h-12 w-12 rounded-full object-cover"
                />
              ) : (
                <div className="h-12 w-12 rounded-full bg-primary-100 flex items-center justify-center">
                  <span className="text-lg font-medium text-primary-700">
                    {student.firstName[0]}{student.lastName[0]}
                  </span>
                </div>
              )}
            </div>
            <div>
              <h3 className="text-lg font-semibold text-text">
                {student.firstName} {student.lastName}
              </h3>
              <p className="text-sm text-text-secondary">{student.class} • {calculateAge(student.dateOfBirth)} ans</p>
            </div>
          </div>
          {getStatusBadge(student.status)}
        </div>

        {/* Informations parent */}
        <div className="bg-surface-variant rounded-lg p-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text">{student.parentName}</p>
              <p className="text-sm text-text-secondary">{student.parentPhone}</p>
            </div>
            <Phone className="h-4 w-4 text-text-muted" />
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end space-x-2">
          {onView && (
            <AdminEcoleButton variant="ghost" size="sm" icon={Eye} onClick={() => onView(student)}>
              Voir
            </AdminEcoleButton>
          )}
          {onEdit && (
            <AdminEcoleButton variant="outline" size="sm" icon={Edit} onClick={() => onEdit(student)}>
              Modifier
            </AdminEcoleButton>
          )}
          {onDelete && (
            <AdminEcoleButton variant="error" size="sm" icon={Trash2} onClick={() => onDelete(student)} />
          )}
        </div>
      </div>
    </AdminEcoleCard>
  );
};

export default EleveCard;
