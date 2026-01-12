import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ClasseForm from './ClasseForm';
import type { Classe } from './ClasseForm';

// Données fictives pour les classes
const mockClasses: Classe[] = [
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
  }
];

const ClasseFormWrapper: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // Trouver la classe par ID si en mode édition
  const classe = id ? mockClasses.find(c => c.id === id) : undefined;

  const handleSubmit = (classeData: Partial<Classe>) => {
    try {
      if (id) {
        // Mode édition
        console.log('Mise à jour de la classe:', { id, ...classeData });
        alert('Classe mise à jour avec succès');
      } else {
        // Mode création
        console.log('Création d\'une nouvelle classe:', classeData);
        alert('Classe créée avec succès');
      }
      navigate('/admin-ecole/classes');
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
      alert('Erreur lors de la sauvegarde');
    }
  };

  const handleCancel = () => {
    navigate('/admin-ecole/classes');
  };

  return (
    <ClasseForm
      classe={classe}
      onSubmit={handleSubmit}
      onCancel={handleCancel}
    />
  );
};

export default ClasseFormWrapper;
