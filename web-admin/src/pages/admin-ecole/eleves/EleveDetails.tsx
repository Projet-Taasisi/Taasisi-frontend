import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Edit, 
  Trash2, 
  User, 
  Calendar, 
  Phone, 
  Mail, 
  MapPin, 
  GraduationCap,
  FileText,
  Clock,
  AlertCircle
} from 'lucide-react';
import AdminEcoleCard from '../../../components/ui/admin-ecole/AdminEcoleCard';
import AdminEcoleButton from '../../../components/ui/admin-ecole/AdminEcoleButton';
import AdminEcoleBadge from '../../../components/ui/admin-ecole/AdminEcoleBadge';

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
  parentEmail?: string;
  address?: string;
  enrollmentDate: string;
  photo?: string;
  medicalInfo?: string;
  notes?: string;
}

interface Grade {
  id: string;
  subject: string;
  grade: number;
  maxGrade: number;
  date: string;
  period: string;
  teacher: string;
}

interface Attendance {
  id: string;
  date: string;
  status: 'present' | 'absent' | 'late' | 'excused';
  reason?: string;
}

interface EleveDetailsProps {
  student: Student;
  onEdit?: (student: Student) => void;
  onDelete?: (student: Student) => void;
  onBack?: () => void;
}

const EleveDetails: React.FC<EleveDetailsProps> = ({
  student,
  onEdit,
  onDelete,
  onBack
}) => {
  const [activeTab, setActiveTab] = useState<'info' | 'grades' | 'attendance' | 'documents'>('info');
  const [documents, setDocuments] = useState<any[]>([]);

  const handleAddDocument = () => {
    console.log('Ajout d\'un document pour l\'élève:', student.id);
    // Ici vous pouvez ajouter la logique pour ouvrir un modal d'upload de document
    alert('Fonctionnalité d\'ajout de document à implémenter');
  };

  const handleDeleteDocument = (documentId: string) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce document ?')) {
      console.log('Suppression du document:', documentId);
      setDocuments(prev => prev.filter(doc => doc.id !== documentId));
      alert('Document supprimé avec succès');
    }
  };

  // Données fictives pour les notes
  const mockGrades: Grade[] = [
    {
      id: '1',
      subject: 'Mathématiques',
      grade: 16,
      maxGrade: 20,
      date: '2024-09-15',
      period: 'Période 1',
      teacher: 'M. Kabila'
    },
    {
      id: '2',
      subject: 'Français',
      grade: 14,
      maxGrade: 20,
      date: '2024-09-12',
      period: 'Période 1',
      teacher: 'Mme. Tshisekedi'
    },
    {
      id: '3',
      subject: 'Sciences',
      grade: 18,
      maxGrade: 20,
      date: '2024-09-10',
      period: 'Période 1',
      teacher: 'M. Mbuyi'
    }
  ];

  // Données fictives pour les présences
  const mockAttendance: Attendance[] = [
    { id: '1', date: '2024-09-16', status: 'present' },
    { id: '2', date: '2024-09-15', status: 'present' },
    { id: '3', date: '2024-09-14', status: 'late', reason: 'Transport en retard' },
    { id: '4', date: '2024-09-13', status: 'absent', reason: 'Maladie' },
    { id: '5', date: '2024-09-12', status: 'present' }
  ];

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
      <AdminEcoleBadge variant={config.variant} dot={config.dot}>
        {config.label}
      </AdminEcoleBadge>
    );
  };

  const getAttendanceBadge = (status: Attendance['status']) => {
    const statusConfig = {
      present: { variant: 'success' as const, label: 'Présent' },
      absent: { variant: 'error' as const, label: 'Absent' },
      late: { variant: 'warning' as const, label: 'Retard' },
      excused: { variant: 'info' as const, label: 'Excusé' }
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

  const calculateAverage = (grades: Grade[]) => {
    if (grades.length === 0) return 0;
    const sum = grades.reduce((acc, grade) => acc + (grade.grade / grade.maxGrade) * 20, 0);
    return (sum / grades.length).toFixed(1);
  };

  const tabs = [
    { id: 'info', label: 'Informations', icon: User },
    { id: 'grades', label: 'Notes', icon: GraduationCap },
    { id: 'attendance', label: 'Présences', icon: Clock },
    { id: 'documents', label: 'Documents', icon: FileText }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <AdminEcoleCard>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {onBack && (
              <AdminEcoleButton
                variant="ghost"
                size="sm"
                icon={ArrowLeft}
                onClick={onBack}
              >
                Retour
              </AdminEcoleButton>
            )}
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0">
                {student.photo ? (
                  <img
                    src={student.photo}
                    alt={`${student.firstName} ${student.lastName}`}
                    className="h-16 w-16 rounded-full object-cover"
                  />
                ) : (
                  <div className="h-16 w-16 rounded-full bg-emerald-100 flex items-center justify-center">
                    <span className="text-xl font-medium text-emerald-700">
                      {student.firstName[0]}{student.lastName[0]}
                    </span>
                  </div>
                )}
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  {student.firstName} {student.lastName}
                </h1>
                <p className="text-gray-600">{student.class} • {calculateAge(student.dateOfBirth)} ans</p>
                <div className="mt-2">
                  {getStatusBadge(student.status)}
                </div>
              </div>
            </div>
          </div>
          <div className="flex space-x-2">
            {onEdit && (
              <AdminEcoleButton
                variant="primary"
                icon={Edit}
                onClick={() => onEdit(student)}
              >
                Modifier
              </AdminEcoleButton>
            )}
            {onDelete && (
              <AdminEcoleButton
                variant="danger"
                icon={Trash2}
                onClick={() => onDelete(student)}
              />
            )}
          </div>
        </div>
      </AdminEcoleCard>

      {/* Navigation par onglets */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                activeTab === tab.id
                  ? 'border-emerald-500 text-emerald-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <tab.icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Contenu des onglets */}
      {activeTab === 'info' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Informations personnelles */}
          <AdminEcoleCard title="Informations Personnelles" icon={User}>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-600">Prénom</label>
                  <p className="text-gray-900">{student.firstName}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Nom</label>
                  <p className="text-gray-900">{student.lastName}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-600">Date de naissance</label>
                  <p className="text-gray-900">{formatDate(student.dateOfBirth)}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Genre</label>
                  <p className="text-gray-900">{student.gender === 'M' ? 'Masculin' : 'Féminin'}</p>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Classe</label>
                <p className="text-gray-900">{student.class}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Date d'inscription</label>
                <p className="text-gray-900">{formatDate(student.enrollmentDate)}</p>
              </div>
              {student.address && (
                <div>
                  <label className="text-sm font-medium text-gray-600">Adresse</label>
                  <p className="text-gray-900">{student.address}</p>
                </div>
              )}
            </div>
          </AdminEcoleCard>

          {/* Informations parent/tuteur */}
          <AdminEcoleCard title="Parent/Tuteur" icon={Phone}>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-600">Nom complet</label>
                <p className="text-gray-900">{student.parentName}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Téléphone</label>
                <p className="text-gray-900">{student.parentPhone}</p>
              </div>
              {student.parentEmail && (
                <div>
                  <label className="text-sm font-medium text-gray-600">Email</label>
                  <p className="text-gray-900">{student.parentEmail}</p>
                </div>
              )}
            </div>
          </AdminEcoleCard>

          {/* Informations médicales */}
          {student.medicalInfo && (
            <AdminEcoleCard title="Informations Médicales" icon={AlertCircle} variant="bordered">
              <p className="text-gray-900">{student.medicalInfo}</p>
            </AdminEcoleCard>
          )}

          {/* Notes */}
          {student.notes && (
            <AdminEcoleCard title="Notes" icon={FileText}>
              <p className="text-gray-900">{student.notes}</p>
            </AdminEcoleCard>
          )}
        </div>
      )}

      {activeTab === 'grades' && (
        <AdminEcoleCard title="Notes et Évaluations" icon={GraduationCap}>
          <div className="space-y-4">
            {/* Moyenne générale */}
            <div className="bg-emerald-50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-emerald-800">Moyenne Générale</h3>
                <span className="text-2xl font-bold text-emerald-600">
                  {calculateAverage(mockGrades)}/20
                </span>
              </div>
            </div>

            {/* Liste des notes */}
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Matière</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Note</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Période</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Enseignant</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {mockGrades.map((grade) => (
                    <tr key={grade.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {grade.subject}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`text-sm font-semibold ${
                          grade.grade >= 16 ? 'text-green-600' :
                          grade.grade >= 12 ? 'text-yellow-600' : 'text-red-600'
                        }`}>
                          {grade.grade}/{grade.maxGrade}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {formatDate(grade.date)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {grade.period}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {grade.teacher}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </AdminEcoleCard>
      )}

      {activeTab === 'attendance' && (
        <AdminEcoleCard title="Présences" icon={Clock}>
          <div className="space-y-4">
            {/* Statistiques de présence */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-green-50 rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-green-600">
                  {mockAttendance.filter(a => a.status === 'present').length}
                </p>
                <p className="text-sm text-green-700">Présent</p>
              </div>
              <div className="bg-red-50 rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-red-600">
                  {mockAttendance.filter(a => a.status === 'absent').length}
                </p>
                <p className="text-sm text-red-700">Absent</p>
              </div>
              <div className="bg-yellow-50 rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-yellow-600">
                  {mockAttendance.filter(a => a.status === 'late').length}
                </p>
                <p className="text-sm text-yellow-700">Retard</p>
              </div>
              <div className="bg-blue-50 rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-blue-600">
                  {((mockAttendance.filter(a => a.status === 'present').length / mockAttendance.length) * 100).toFixed(1)}%
                </p>
                <p className="text-sm text-blue-700">Taux de présence</p>
              </div>
            </div>

            {/* Historique des présences */}
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Statut</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Raison</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {mockAttendance.map((attendance) => (
                    <tr key={attendance.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {formatDate(attendance.date)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getAttendanceBadge(attendance.status)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {attendance.reason || '-'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </AdminEcoleCard>
      )}

      {activeTab === 'documents' && (
        <AdminEcoleCard title="Documents" icon={FileText}>
          {documents.length === 0 ? (
            <div className="text-center py-12">
              <FileText className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">Aucun document</h3>
              <p className="mt-1 text-sm text-gray-500">
                Les documents de l'élève apparaîtront ici.
              </p>
              <div className="mt-6">
                <AdminEcoleButton 
                  variant="primary"
                  onClick={handleAddDocument}
                >
                  Ajouter un document
                </AdminEcoleButton>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium text-gray-900">Documents de l'élève</h3>
                <AdminEcoleButton 
                  variant="primary"
                  onClick={handleAddDocument}
                >
                  Ajouter un document
                </AdminEcoleButton>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {documents.map((document) => (
                  <div key={document.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-medium text-gray-900 truncate">{document.name}</h4>
                      <AdminEcoleButton
                        variant="ghost"
                        size="sm"
                        icon={Trash2}
                        onClick={() => handleDeleteDocument(document.id)}
                      />
                    </div>
                    <p className="text-xs text-gray-500">{document.type}</p>
                    <p className="text-xs text-gray-400 mt-1">{formatDate(document.uploadDate)}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </AdminEcoleCard>
      )}
    </div>
  );
};

export default EleveDetails;
