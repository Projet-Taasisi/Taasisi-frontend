import React from 'react';
import { User, Phone, Mail, Calendar, MapPin, BookOpen } from 'lucide-react';
import type { Student } from '../../hooks/admin-ecole/useStudents';
import { AdminEcoleBadge } from '../ui/AdminEcole/AdminEcoleBadge';
import { AdminEcoleButton } from '../ui/AdminEcole/AdminEcoleButton';

interface EleveCardProps {
  student: Student;
  onViewDetails?: (student: Student) => void;
  onEdit?: (student: Student) => void;
  onDelete?: (student: Student) => void;
  compact?: boolean;
}

const EleveCard: React.FC<EleveCardProps> = ({
  student,
  onViewDetails,
  onEdit,
  onDelete,
  compact = false
}) => {
  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'active':
        return 'success';
      case 'inactive':
        return 'warning';
      case 'transferred':
        return 'info';
      case 'graduated':
        return 'primary';
      default:
        return 'primary';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'active':
        return 'Actif';
      case 'inactive':
        return 'Inactif';
      case 'transferred':
        return 'Transféré';
      case 'graduated':
        return 'Diplômé';
      default:
        return status;
    }
  };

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

  if (compact) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
              <User className="h-5 w-5 text-emerald-600" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900">
                {student.firstName} {student.lastName}
              </h3>
              <p className="text-sm text-gray-500">{student.className}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <AdminEcoleBadge variant={getStatusVariant(student.status)} size="sm">
              {getStatusLabel(student.status)}
            </AdminEcoleBadge>
            
            {onViewDetails && (
              <AdminEcoleButton
                variant="ghost"
                size="sm"
                onClick={() => onViewDetails(student)}
              >
                Voir
              </AdminEcoleButton>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow">
      {/* Header avec photo et infos principales */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center">
              {student.photo ? (
                <img
                  src={student.photo}
                  alt={`${student.firstName} ${student.lastName}`}
                  className="w-16 h-16 rounded-full object-cover"
                />
              ) : (
                <User className="h-8 w-8 text-emerald-600" />
              )}
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                {student.firstName} {student.lastName}
              </h3>
              <p className="text-sm text-gray-600">
                N° {student.studentNumber}
              </p>
              <div className="flex items-center space-x-2 mt-1">
                <AdminEcoleBadge variant={getStatusVariant(student.status)} size="sm">
                  {getStatusLabel(student.status)}
                </AdminEcoleBadge>
                <span className="text-xs text-gray-500">
                  {student.gender === 'M' ? 'Masculin' : 'Féminin'}
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex space-x-2">
            {onEdit && (
              <AdminEcoleButton
                variant="outline"
                size="sm"
                onClick={() => onEdit(student)}
              >
                Modifier
              </AdminEcoleButton>
            )}
            {onViewDetails && (
              <AdminEcoleButton
                variant="primary"
                size="sm"
                onClick={() => onViewDetails(student)}
              >
                Détails
              </AdminEcoleButton>
            )}
          </div>
        </div>
      </div>

      {/* Informations détaillées */}
      <div className="p-6 space-y-4">
        {/* Informations académiques */}
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center space-x-2">
            <BookOpen className="h-4 w-4 text-gray-400" />
            <div>
              <p className="text-xs text-gray-500">Classe</p>
              <p className="text-sm font-medium text-gray-900">{student.className}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Calendar className="h-4 w-4 text-gray-400" />
            <div>
              <p className="text-xs text-gray-500">Âge</p>
              <p className="text-sm font-medium text-gray-900">
                {calculateAge(student.dateOfBirth)} ans
              </p>
            </div>
          </div>
        </div>

        {/* Informations de contact */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-gray-900">Contact Parent</h4>
          <div className="grid grid-cols-1 gap-2">
            <div className="flex items-center space-x-2">
              <User className="h-4 w-4 text-gray-400" />
              <span className="text-sm text-gray-600">{student.parentName}</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <Phone className="h-4 w-4 text-gray-400" />
              <span className="text-sm text-gray-600">{student.parentPhone}</span>
            </div>
            
            {student.parentEmail && (
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-600">{student.parentEmail}</span>
              </div>
            )}
          </div>
        </div>

        {/* Adresse */}
        <div className="flex items-start space-x-2">
          <MapPin className="h-4 w-4 text-gray-400 mt-0.5" />
          <div>
            <p className="text-xs text-gray-500">Adresse</p>
            <p className="text-sm text-gray-600">{student.address}</p>
          </div>
        </div>

        {/* Informations d'inscription */}
        <div className="pt-2 border-t border-gray-100">
          <div className="flex justify-between text-xs text-gray-500">
            <span>Inscrit le: {new Date(student.enrollmentDate).toLocaleDateString('fr-FR')}</span>
            <span>Niveau: {student.level}</span>
          </div>
        </div>
      </div>

      {/* Actions en bas */}
      {(onEdit || onDelete) && (
        <div className="px-6 py-3 bg-gray-50 border-t border-gray-200 rounded-b-lg">
          <div className="flex justify-end space-x-2">
            {onEdit && (
              <AdminEcoleButton
                variant="ghost"
                size="sm"
                onClick={() => onEdit(student)}
              >
                Modifier
              </AdminEcoleButton>
            )}
            {onDelete && (
              <AdminEcoleButton
                variant="error"
                size="sm"
                onClick={() => onDelete(student)}
              >
                Supprimer
              </AdminEcoleButton>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default EleveCard;
