import React, { useState } from 'react';
import { BookOpen, School } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAdminEcoleAuth } from '../../../hooks/admin-ecole/useAdminEcoleAuth';
import { AdminEcoleStatsGrid } from '../../../components/ui/admin-ecole/AdminEcoleStatsGrid';
import ClassesList from './ClassesList';
import ClasseDetails from './ClasseDetails';
import ClasseForm from './ClasseForm';

interface Classe {
  id: string;
  name: string;
  level: string;
  section: string;
  capacity: number;
  currentStudents: number;
  mainTeacher?: string;
  subjects: string[];
  classroom?: string;
  status: 'active' | 'inactive' | 'full';
  academicYear: string;
  description?: string;
}


const ClassesManagement: React.FC = () => {
  const { permissions } = useAdminEcoleAuth();
  const navigate = useNavigate();

  // Vérification des permissions
  const canRead = permissions.includes('classes:read');
  const canWrite = permissions.includes('classes:write');
  const canDelete = permissions.includes('classes:delete');

  // Statistiques fictives
  const statsData = [
    {
      label: 'Total Classes',
      value: 24,
      icon: BookOpen,
      trend: { value: 2.1, type: 'increase' as const, period: 'cette année' },
      color: 'emerald' as const
    },
    {
      label: 'Classes Actives',
      value: 22,
      icon: BookOpen,
      color: 'blue' as const
    },
    {
      label: 'Élèves Total',
      value: 687,
      icon: BookOpen,
      color: 'purple' as const
    },
    {
      label: 'Taux Occupation',
      value: '89%',
      icon: BookOpen,
      color: 'yellow' as const
    }
  ];

  // Handlers pour les actions CRUD
  const handleAddClasse = () => {
    if (!canWrite) {
      alert('Vous n\'avez pas les permissions pour créer des classes.');
      return;
    }
    navigate('/admin-ecole/classes/new');
  };

  const handleEditClasse = (classe: Classe) => {
    if (!canWrite) {
      alert('Vous n\'avez pas les permissions pour modifier des classes.');
      return;
    }
    navigate(`/admin-ecole/classes/${classe.id}/edit`);
  };

  const handleViewClasse = (classe: Classe) => {
    navigate(`/admin-ecole/classes/${classe.id}`);
  };

  const handleDeleteClasse = (classe: Classe) => {
    if (!canDelete) {
      alert('Vous n\'avez pas les permissions pour supprimer des classes.');
      return;
    }
    if (confirm(`Êtes-vous sûr de vouloir supprimer la classe ${classe.name} ?`)) {
      // Ici, on appellerait l'API pour supprimer la classe
      console.log('Suppression de la classe:', classe);
      alert('Classe supprimée avec succès');
    }
  };

  const handleFormSubmit = async (classeData: Partial<Classe>) => {
    try {
      // Ici, on appellerait l'API pour créer ou mettre à jour la classe
      console.log('Sauvegarde de la classe:', classeData);
      alert('Classe sauvegardée avec succès');
      navigate('/admin-ecole/classes');
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
      alert('Erreur lors de la sauvegarde');
    }
  };

  const handleBackToList = () => {
    navigate('/admin-ecole/classes');
  };

  // Vérification des permissions de lecture
  if (!canRead) {
    return (
      <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-8 text-center">
        <div className="flex items-center justify-center w-16 h-16 bg-red-100 dark:bg-red-900/50 rounded-full mx-auto mb-4">
          <School className="h-8 w-8 text-red-600 dark:text-red-400" />
        </div>
        <h2 className="text-lg font-semibold text-red-600 dark:text-red-400 mb-2">Accès Restreint</h2>
        <p className="text-red-600 dark:text-red-400">Vous n'avez pas les permissions nécessaires pour consulter la liste des classes.</p>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">Contactez votre administrateur pour obtenir les droits d'accès.</p>
      </div>
    );
  }


  // Vue liste par défaut
  return (
    <div className="space-y-8">
      {/* En-tête de page */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center justify-center w-12 h-12 bg-blue-100 dark:bg-blue-900/50 rounded-xl">
              <School className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Gestion des Classes</h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">Organisez et gérez les classes de votre établissement</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-2 px-3 py-2 bg-green-50 dark:bg-green-900/50 rounded-lg">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-green-700 dark:text-green-400">22 classes actives</span>
            </div>
          </div>
        </div>
      </div>

      {/* Statistiques */}
      <AdminEcoleStatsGrid stats={statsData} columns={4} />

      {/* Liste des classes */}
      <ClassesList
        onAdd={canWrite ? handleAddClasse : undefined}
        onEdit={canWrite ? handleEditClasse : undefined}
        onView={handleViewClasse}
        onDelete={canDelete ? handleDeleteClasse : undefined}
      />
    </div>
  );
};

export default ClassesManagement;
