import React from 'react';
import { Check, X, Clock, AlertCircle } from 'lucide-react';
import { Button } from '../ui/button';

export interface Student {
  id: string;
  nom: string;
  prenom: string;
  numero_matricule: string;
  photo_url?: string;
}

export interface AttendanceStatus {
  status: 'PRESENT' | 'ABSENT' | 'RETARD' | 'JUSTIFIE';
  justification?: string;
  heure_arrivee?: string;
}

interface StudentAttendanceRowProps {
  student: Student;
  attendance?: AttendanceStatus;
  onStatusChange: (studentId: string, status: AttendanceStatus['status']) => void;
  onJustificationChange: (studentId: string, justification: string) => void;
}

const StudentAttendanceRow: React.FC<StudentAttendanceRowProps> = ({
  student,
  attendance,
  onStatusChange,
  onJustificationChange
}) => {
  const getStatusColor = (status?: AttendanceStatus['status']) => {
    switch (status) {
      case 'PRESENT':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'ABSENT':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'RETARD':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'JUSTIFIE':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status?: AttendanceStatus['status']) => {
    switch (status) {
      case 'PRESENT':
        return <Check className="h-4 w-4" />;
      case 'ABSENT':
        return <X className="h-4 w-4" />;
      case 'RETARD':
        return <Clock className="h-4 w-4" />;
      case 'JUSTIFIE':
        return <AlertCircle className="h-4 w-4" />;
      default:
        return null;
    }
  };

  const getStatusLabel = (status?: AttendanceStatus['status']) => {
    switch (status) {
      case 'PRESENT':
        return 'Présent';
      case 'ABSENT':
        return 'Absent';
      case 'RETARD':
        return 'Retard';
      case 'JUSTIFIE':
        return 'Justifié';
      default:
        return 'Non marqué';
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        {/* Informations élève */}
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-edu-primary-100 rounded-full flex items-center justify-center">
            {student.photo_url ? (
              <img
                src={student.photo_url}
                alt={`${student.prenom} ${student.nom}`}
                className="w-12 h-12 rounded-full object-cover"
              />
            ) : (
              <span className="text-edu-primary-600 font-semibold text-lg">
                {student.prenom.charAt(0)}{student.nom.charAt(0)}
              </span>
            )}
          </div>
          <div>
            <h4 className="font-semibold text-edu-gray-900">
              {student.prenom} {student.nom}
            </h4>
            <p className="text-sm text-edu-gray-600">
              Matricule: {student.numero_matricule}
            </p>
          </div>
        </div>

        {/* Statut actuel */}
        <div className="flex items-center space-x-4">
          <div className={`px-3 py-1 rounded-full border text-sm font-medium flex items-center space-x-1 ${getStatusColor(attendance?.status)}`}>
            {getStatusIcon(attendance?.status)}
            <span>{getStatusLabel(attendance?.status)}</span>
          </div>

          {/* Boutons d'action */}
          <div className="flex space-x-2">
            <Button
              variant={attendance?.status === 'PRESENT' ? 'default' : 'outline'}
              size="sm"
              onClick={() => onStatusChange(student.id, 'PRESENT')}
              className="text-green-600 border-green-200 hover:bg-green-50"
            >
              <Check className="h-4 w-4" />
            </Button>
            <Button
              variant={attendance?.status === 'RETARD' ? 'default' : 'outline'}
              size="sm"
              onClick={() => onStatusChange(student.id, 'RETARD')}
              className="text-orange-600 border-orange-200 hover:bg-orange-50"
            >
              <Clock className="h-4 w-4" />
            </Button>
            <Button
              variant={attendance?.status === 'ABSENT' ? 'default' : 'outline'}
              size="sm"
              onClick={() => onStatusChange(student.id, 'ABSENT')}
              className="text-red-600 border-red-200 hover:bg-red-50"
            >
              <X className="h-4 w-4" />
            </Button>
            <Button
              variant={attendance?.status === 'JUSTIFIE' ? 'default' : 'outline'}
              size="sm"
              onClick={() => onStatusChange(student.id, 'JUSTIFIE')}
              className="text-blue-600 border-blue-200 hover:bg-blue-50"
            >
              <AlertCircle className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Zone de justification */}
      {(attendance?.status === 'ABSENT' || attendance?.status === 'RETARD' || attendance?.status === 'JUSTIFIE') && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <textarea
            placeholder="Justification (optionnelle)..."
            value={attendance?.justification || ''}
            onChange={(e) => onJustificationChange(student.id, e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-edu-primary-500 focus:border-edu-primary-500"
            rows={2}
          />
        </div>
      )}
    </div>
  );
};

export default StudentAttendanceRow;
