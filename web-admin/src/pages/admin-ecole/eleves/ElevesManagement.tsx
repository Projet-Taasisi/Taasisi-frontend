import React, { useState } from 'react';
import { Users } from 'lucide-react';
import { useAdminEcoleAuth } from '../../../hooks/admin-ecole/useAdminEcoleAuth';
import { AdminEcoleStatsGrid } from '../../../components/ui/admin-ecole/AdminEcoleStatsGrid';
import ElevesList from './ElevesList';
import EleveDetails from './EleveDetails';
import EleveForm from './EleveForm';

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

type ViewMode = 'list' | 'details' | 'add' | 'edit';

const ElevesManagement: React.FC = () => {
  const { permissions } = useAdminEcoleAuth();
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  // Vérification des permissions
  const canRead = permissions.includes('students:read');
  const canWrite = permissions.includes('students:write');
  const canDelete = permissions.includes('students:delete');

  // Statistiques fictives
  const statsData = [
    {
      label: 'Total Élèves',
      value: 847,
      icon: Users,
      trend: { value: 5.2, type: 'increase' as const, period: 'ce mois' },
      color: 'emerald' as const
    },
    {
      label: 'Élèves Actifs',
      value: 798,
      icon: Users,
      color: 'blue' as const
    },
    {
      label: 'En Attente',
      value: 15,
      icon: Users,
      color: 'yellow' as const
    },
    {
      label: 'Classes',
      value: 24,
      icon: Users,
      color: 'purple' as const
    }
  ];

  // Handlers pour les actions CRUD
  const handleAddStudent = () => {
    if (!canWrite) {
      alert('Vous n\'avez pas les permissions pour ajouter des élèves.');
      return;
    }
    setSelectedStudent(null);
    setViewMode('add');
  };

  const handleEditStudent = (student: Student) => {
    if (!canWrite) {
      alert('Vous n\'avez pas les permissions pour modifier des élèves.');
      return;
    }
    setSelectedStudent(student);
    setViewMode('edit');
  };

  const handleViewStudent = (student: Student) => {
    setSelectedStudent(student);
    setViewMode('details');
  };

  const handleDeleteStudent = (student: Student) => {
    if (!canDelete) {
      alert('Vous n\'avez pas les permissions pour supprimer des élèves.');
      return;
    }
    if (confirm(`Êtes-vous sûr de vouloir supprimer l'élève ${student.firstName} ${student.lastName} ?`)) {
      // Ici, on appellerait l'API pour supprimer l'élève
      console.log('Suppression de l\'élève:', student);
      alert('Élève supprimé avec succès');
    }
  };

  const handleFormSubmit = async (studentData: Partial<Student>) => {
    try {
      if (viewMode === 'add') {
        // Ici, on appellerait l'API pour créer l'élève
        console.log('Création d\'un nouvel élève:', studentData);
        alert('Élève ajouté avec succès');
      } else if (viewMode === 'edit' && selectedStudent) {
        // Ici, on appellerait l'API pour mettre à jour l'élève
        console.log('Mise à jour de l\'élève:', { id: selectedStudent.id, ...studentData });
        alert('Élève mis à jour avec succès');
      }
      setViewMode('list');
      setSelectedStudent(null);
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
      alert('Erreur lors de la sauvegarde');
    }
  };

  const handleBackToList = () => {
    setViewMode('list');
    setSelectedStudent(null);
  };

  const handleAddDocument = () => {
    console.log('Ajout de document pour les élèves');
    window.alert(`📄 Ajouter un document\n\n📋 Types de documents disponibles :\n• Certificats médicaux\n• Bulletins de notes\n• Autorisations parentales\n• Photos d'identité\n• Dossiers d'inscription\n• Rapports disciplinaires\n\n🔧 Interface d'upload de documents à implémenter`);
  };

  // Vérification des permissions de lecture
  if (!canRead) {
    return (
      <div className="bg-error-50 border border-error-200 rounded-xl p-8 text-center">
        <div className="flex items-center justify-center w-16 h-16 bg-error-100 rounded-full mx-auto mb-4">
          <Users className="h-8 w-8 text-error" />
        </div>
        <h2 className="text-lg font-semibold text-error mb-2">Accès Restreint</h2>
        <p className="text-error-600">Vous n'avez pas les permissions nécessaires pour consulter la liste des élèves.</p>
        <p className="text-text-muted text-sm mt-2">Contactez votre administrateur pour obtenir les droits d'accès.</p>
      </div>
    );
  }

  // Rendu conditionnel selon le mode de vue
  if (viewMode === 'add' || viewMode === 'edit') {
    return (
      <EleveForm
        student={selectedStudent || undefined}
        onSubmit={handleFormSubmit}
        onCancel={handleBackToList}
      />
    );
  }

  if (viewMode === 'details' && selectedStudent) {
    return (
      <EleveDetails
        student={selectedStudent}
        onEdit={canWrite ? handleEditStudent : undefined}
        onDelete={canDelete ? handleDeleteStudent : undefined}
        onBack={handleBackToList}
      />
    );
  }

  // Vue liste par défaut
  return (
    <div className="space-y-8">
      {/* En-tête de page */}
      <div className="bg-surface rounded-2xl p-6 border border-border shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center justify-center w-12 h-12 bg-primary-100 rounded-xl">
              <Users className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-text">Gestion des Élèves</h1>
              <p className="text-text-muted mt-1">Gérez les élèves de votre établissement</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-2 px-3 py-2 bg-success-50 rounded-lg">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-success-700">847 élèves actifs</span>
            </div>
          </div>
        </div>
      </div>

      {/* Statistiques */}
      <AdminEcoleStatsGrid stats={statsData} columns={4} />

      {/* Liste des élèves */}
      <ElevesList
        onAdd={canWrite ? handleAddStudent : undefined}
        onEdit={canWrite ? handleEditStudent : undefined}
        onView={handleViewStudent}
        onDelete={canDelete ? handleDeleteStudent : undefined}
        onAddDocument={canWrite ? handleAddDocument : undefined}
      />
    </div>
  );
};

export default ElevesManagement;
