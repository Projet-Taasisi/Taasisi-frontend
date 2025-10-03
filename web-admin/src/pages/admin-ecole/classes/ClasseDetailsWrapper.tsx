import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ClasseDetails from './ClasseDetails';

// Données fictives pour les classes
const mockClasses = [
  {
    id: '1',
    name: '6ème A',
    level: '6ème',
    section: 'A',
    capacity: 30,
    currentStudents: 28,
    mainTeacher: 'Mme Mukendi',
    subjects: ['Français', 'Mathématiques', 'Sciences', 'Histoire'],
    classroom: 'Salle 101',
    status: 'active' as const,
    academicYear: '2024-2025'
  },
  {
    id: '2',
    name: '5ème B',
    level: '5ème',
    section: 'B',
    capacity: 32,
    currentStudents: 30,
    mainTeacher: 'M. Kabongo',
    subjects: ['Français', 'Mathématiques', 'Sciences', 'Anglais'],
    classroom: 'Salle 102',
    status: 'active' as const,
    academicYear: '2024-2025'
  },
  {
    id: '3',
    name: '4ème C',
    level: '4ème',
    section: 'C',
    capacity: 28,
    currentStudents: 28,
    mainTeacher: 'Mme Tshiala',
    subjects: ['Français', 'Mathématiques', 'Physique', 'Chimie'],
    classroom: 'Salle 103',
    status: 'full' as const,
    academicYear: '2024-2025'
  }
];

const ClasseDetailsWrapper: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // Trouver la classe par ID
  const classe = mockClasses.find(c => c.id === id);

  if (!classe) {
    return (
      <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-8 text-center">
        <h2 className="text-lg font-semibold text-red-600 dark:text-red-400 mb-2">Classe introuvable</h2>
        <p className="text-red-600 dark:text-red-400">La classe demandée n'existe pas.</p>
        <button
          onClick={() => navigate('/admin-ecole/classes')}
          className="mt-4 inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-200"
        >
          Retour à la liste
        </button>
      </div>
    );
  }

  const handleEdit = (classe: any) => {
    navigate(`/admin-ecole/classes/${classe.id}/edit`);
  };

  const handleDelete = (classe: any) => {
    if (confirm(`Êtes-vous sûr de vouloir supprimer la classe ${classe.name} ?`)) {
      console.log('Suppression de la classe:', classe);
      alert('Classe supprimée avec succès');
      navigate('/admin-ecole/classes');
    }
  };

  const handleBack = () => {
    navigate('/admin-ecole/classes');
  };

  const handleAddStudent = (classeId: string) => {
    alert(`Ajout d'un élève à la classe ${classeId} - Fonctionnalité en cours de développement`);
  };

  const handleAddSubject = (classeId: string) => {
    alert(`Ajout d'une matière à la classe ${classeId} - Fonctionnalité en cours de développement`);
  };

  const handleEditSchedule = (classeId: string) => {
    alert(`Modification de l'emploi du temps de la classe ${classeId} - Fonctionnalité en cours de développement`);
  };

  const handleViewStudentProfile = (studentId: string) => {
    alert(`Affichage du profil de l'élève ${studentId} - Fonctionnalité en cours de développement`);
  };

  const handleRemoveStudent = (studentId: string, classeId: string) => {
    alert(`Élève ${studentId} retiré de la classe ${classeId} avec succès`);
  };

  return (
    <ClasseDetails
      classe={classe}
      onEdit={handleEdit}
      onDelete={handleDelete}
      onBack={handleBack}
      onAddStudent={handleAddStudent}
      onAddSubject={handleAddSubject}
      onEditSchedule={handleEditSchedule}
      onViewStudentProfile={handleViewStudentProfile}
      onRemoveStudent={handleRemoveStudent}
    />
  );
};

export default ClasseDetailsWrapper;
