import React, { useState } from 'react';
import { ArrowLeft, Users, User, BookOpen, Calendar, Clock, Edit, Trash2, Plus, UserPlus } from 'lucide-react';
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

import type { Student } from '../../../hooks/admin-ecole/useStudents';

interface Subject {
  id: string;
  name: string;
  teacher?: string;
  hours: number;
  schedule: string[];
}

interface ClasseDetailsProps {
  classe: Classe;
  onEdit?: (classe: Classe) => void;
  onDelete?: (classe: Classe) => void;
  onBack: () => void;
  onRemoveStudent?: (studentId: string, classeId: string) => void;
  onAddStudent?: (classeId: string) => void;
  onAddSubject?: (classeId: string) => void;
  onEditSchedule?: (classeId: string) => void;
  onViewStudentProfile?: (studentId: string) => void;
}

const ClasseDetails: React.FC<ClasseDetailsProps> = ({
  classe,
  onEdit,
  onDelete,
  onBack,
  onRemoveStudent,
  onAddStudent,
  onAddSubject,
  onEditSchedule,
  onViewStudentProfile
}) => {
  const [activeTab, setActiveTab] = useState<'info' | 'students' | 'subjects' | 'schedule'>('info');

  // Données fictives pour les élèves de la classe
  const mockStudents: Student[] = [
    {
      id: '1',
      firstName: 'Jean',
      lastName: 'Mukendi',
      dateOfBirth: '2010-03-15',
      status: 'active',
      enrollmentDate: '2024-09-01',
      gender: 'M',
      className: '6ème A',
      parentName: 'M. Mukendi',
      parentPhone: '0812345678',
      studentNumber: 'STUD001'
    },
    {
      id: '2',
      firstName: 'Marie',
      lastName: 'Tshiala',
      dateOfBirth: '2010-07-22',
      status: 'active',
      enrollmentDate: '2024-09-01',
      gender: 'F',
      className: '6ème A',
      parentName: 'M. Tshiala',
      parentPhone: '0812345679',
      studentNumber: 'STUD002'
    },
    {
      id: '3',
      firstName: 'Paul',
      lastName: 'Kabongo',
      dateOfBirth: '2010-01-10',
      status: 'inactive',
      enrollmentDate: '2024-09-15',
      gender: 'M',
      className: '6ème A',
      parentName: 'M. Kabongo',
      parentPhone: '0812345680',
      studentNumber: 'STUD003'
    }
  ];

  // Données fictives pour les matières
  const mockSubjects: Subject[] = [
    {
      id: '1',
      name: 'Français',
      teacher: 'Mme Mukendi',
      hours: 6,
      schedule: ['Lundi 8h-10h', 'Mercredi 10h-12h', 'Vendredi 14h-16h']
    },
    {
      id: '2',
      name: 'Mathématiques',
      teacher: 'M. Kabongo',
      hours: 5,
      schedule: ['Mardi 8h-10h', 'Jeudi 10h-12h', 'Vendredi 8h-9h']
    },
    {
      id: '3',
      name: 'Sciences',
      teacher: 'Mme Tshiala',
      hours: 4,
      schedule: ['Lundi 10h-12h', 'Mercredi 14h-16h']
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <AdminEcoleBadge variant="success">Actif</AdminEcoleBadge>;
      case 'full':
        return <AdminEcoleBadge variant="warning">Complet</AdminEcoleBadge>;
      case 'inactive':
        return <AdminEcoleBadge variant="warning">Inactif</AdminEcoleBadge>;
      case 'transferred':
        return <AdminEcoleBadge variant="error">Transféré</AdminEcoleBadge>;
      default:
        return <AdminEcoleBadge variant="info">Inconnu</AdminEcoleBadge>;
    }
  };

  const getOccupancyPercentage = () => {
    return Math.min((classe.currentStudents / classe.capacity) * 100, 100);
  };

  const getOccupancyColor = () => {
    const percentage = getOccupancyPercentage();
    if (percentage >= 100) return 'bg-red-500';
    if (percentage >= 90) return 'bg-yellow-500';
    return 'bg-emerald-500';
  };

  // Handlers pour les actions
  const handleAddStudent = () => {
    if (onAddStudent) {
      onAddStudent(classe.id);
    } else {
      console.log('Ajout élève à la classe:', classe.id);
      window.alert(`👨‍🎓 Ajouter un élève à ${classe.name}\n\n🔧 Fonctionnalité bientôt disponible`);
    }
  };

  const handleAddSubject = () => {
    if (onAddSubject) {
      onAddSubject(classe.id);
    } else {
      console.log('Ajout matière à la classe:', classe.id);
      window.alert(`📚 Ajouter une matière à ${classe.name}\n\n🔧 Fonctionnalité bientôt disponible`);
    }
  };

  const handleEditSchedule = () => {
    if (onEditSchedule) {
      onEditSchedule(classe.id);
    } else {
      console.log('Modification emploi du temps classe:', classe.id);
      window.alert(`📅 Modifier l'emploi du temps de ${classe.name}\n\n🔧 Fonctionnalité bientôt disponible`);
    }
  };

  const handleViewStudentProfile = (studentId: string) => {
    if (onViewStudentProfile) {
      onViewStudentProfile(studentId);
    } else {
      const student = mockStudents.find(s => s.id === studentId);
      console.log('Voir profil élève:', studentId);
      window.alert(`👤 Profil de ${student?.firstName} ${student?.lastName}\n\n📋 Informations détaillées bientôt disponibles`);
    }
  };

  const handleRemoveStudent = (studentId: string) => {
    const student = mockStudents.find(s => s.id === studentId);
    if (student && confirm(`Êtes-vous sûr de vouloir retirer ${student.firstName} ${student.lastName} de cette classe ?`)) {
      if (onRemoveStudent) {
        onRemoveStudent(studentId, classe.id);
      } else {
        alert('Élève retiré de la classe avec succès');
      }
    }
  };

  const tabs = [
    { id: 'info', label: 'Informations', icon: BookOpen },
    { id: 'students', label: 'Élèves', icon: Users },
    { id: 'subjects', label: 'Matières', icon: BookOpen },
    { id: 'schedule', label: 'Emploi du temps', icon: Calendar }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={onBack}
              className="inline-flex items-center px-3 py-2 text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-slate-700 rounded-lg transition-colors duration-200"
            >
              <ArrowLeft className="h-4 w-4 mr-1" />
              Retour
            </button>
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-blue-100 dark:bg-blue-900/50 rounded-lg">
                <BookOpen className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{classe.name}</h1>
                <p className="text-gray-600 dark:text-gray-400">
                  {classe.level} - Section {classe.section} • Année {classe.academicYear}
                </p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            {getStatusBadge(classe.status)}
            <div className="flex space-x-2">
              {onEdit && (
                <button
                  onClick={() => onEdit(classe)}
                  className="inline-flex items-center px-4 py-2 border border-gray-300 dark:border-slate-600 text-gray-700 dark:text-gray-300 bg-white dark:bg-slate-700 hover:bg-gray-50 dark:hover:bg-slate-600 rounded-lg transition-colors duration-200"
                >
                  <Edit className="h-4 w-4 mr-2" />
                  Modifier
                </button>
              )}
              {onDelete && (
                <button
                  onClick={() => onDelete(classe)}
                  className="inline-flex items-center px-4 py-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/50 rounded-lg transition-colors duration-200"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Supprimer
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation des onglets */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm">
        <div className="border-b border-gray-200 dark:border-slate-700">
          <nav className="-mb-px flex space-x-8 px-6">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as 'info' | 'students' | 'subjects' | 'schedule')}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                      : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-slate-600'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Contenu des onglets */}
      {activeTab === 'info' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Informations générales */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-blue-100 dark:bg-blue-900/50 rounded-lg">
                <BookOpen className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Informations Générales</h3>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Niveau</label>
                  <p className="mt-1 text-sm text-gray-900 dark:text-white">{classe.level}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Section</label>
                  <p className="mt-1 text-sm text-gray-900 dark:text-white">{classe.section}</p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Enseignant Principal</label>
                <p className="mt-1 text-sm text-gray-900 dark:text-white">{classe.mainTeacher || 'Non assigné'}</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Salle de classe</label>
                <p className="mt-1 text-sm text-gray-900 dark:text-white">{classe.classroom || 'Non assignée'}</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Année académique</label>
                <p className="mt-1 text-sm text-gray-900 dark:text-white">{classe.academicYear}</p>
              </div>

              {classe.schedule && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Horaire</label>
                  <p className="mt-1 text-sm text-gray-900 dark:text-white">{classe.schedule}</p>
                </div>
              )}
            </div>
          </div>

          {/* Statistiques */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-blue-100 dark:bg-blue-900/50 rounded-lg">
                <Users className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Statistiques</h3>
            </div>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Effectif</span>
                  <span className="text-lg font-bold text-gray-900 dark:text-white">
                    {classe.currentStudents}/{classe.capacity}
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-slate-600 rounded-full h-3">
                  <div
                    className={`h-3 rounded-full ${getOccupancyColor()}`}
                    style={{ width: `${getOccupancyPercentage()}%` }}
                  />
                </div>
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  {getOccupancyPercentage().toFixed(1)}% de capacité
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200 dark:border-slate-700">
                <div className="text-center">
                  <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                    {mockStudents.filter(s => s.status === 'active').length}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Élèves actifs</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
                    {mockStudents.filter(s => s.status === 'inactive').length}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">En attente</p>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200 dark:border-slate-700">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Matières enseignées</p>
                <div className="flex flex-wrap gap-2">
                  {classe.subjects.map((subject, index) => (
                    <span key={index} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-200">
                      {subject}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'students' && (
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/50 rounded-lg">
              <Users className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Liste des Élèves</h3>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {mockStudents.length} élève(s) dans cette classe
              </p>
              <button 
                onClick={handleAddStudent}
                className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-medium rounded-lg transition-colors duration-200"
              >
                <UserPlus className="h-4 w-4 mr-2" />
                Ajouter un élève
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-slate-700">
                <thead className="bg-gray-50 dark:bg-slate-700">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Élève
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Date de naissance
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Date d'inscription
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Statut
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-slate-800 divide-y divide-gray-200 dark:divide-slate-700">
                  {mockStudents.map((student) => (
                    <tr key={student.id} className="hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900 dark:text-white">
                          {student.firstName} {student.lastName}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                        {new Date(student.dateOfBirth).toLocaleDateString('fr-FR')}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                        {new Date(student.enrollmentDate).toLocaleDateString('fr-FR')}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getStatusBadge(student.status)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex space-x-2">
                          <button 
                            onClick={() => handleViewStudentProfile(student.id)}
                            className="inline-flex items-center px-3 py-1.5 text-sm text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/50 rounded-lg transition-colors duration-200"
                          >
                            Voir profil
                          </button>
                          <button 
                            onClick={() => handleRemoveStudent(student.id)}
                            className="inline-flex items-center px-3 py-1.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/50 rounded-lg transition-colors duration-200"
                          >
                            <Trash2 className="h-4 w-4 mr-1" />
                            Supprimer
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'subjects' && (
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/50 rounded-lg">
              <BookOpen className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Matières et Enseignants</h3>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {mockSubjects.length} matière(s) enseignée(s)
              </p>
              <button 
                onClick={handleAddSubject}
                className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-medium rounded-lg transition-colors duration-200"
              >
                <Plus className="h-4 w-4 mr-2" />
                Ajouter une matière
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {mockSubjects.map((subject) => (
                <div key={subject.id} className="border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-medium text-gray-900 dark:text-white">{subject.name}</h3>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-200">
                      {subject.hours}h/sem
                    </span>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4 text-gray-400 dark:text-gray-500" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {subject.teacher || 'Non assigné'}
                      </span>
                    </div>
                    
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <Clock className="h-4 w-4 text-gray-400 dark:text-gray-500" />
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Horaires:</span>
                      </div>
                      <div className="ml-6 space-y-1">
                        {subject.schedule.map((time, index) => (
                          <p key={index} className="text-xs text-gray-600 dark:text-gray-400">{time}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'schedule' && (
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/50 rounded-lg">
              <Calendar className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Emploi du Temps</h3>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Emploi du temps de la classe {classe.name}
              </p>
              <button 
                onClick={handleEditSchedule}
                className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-medium rounded-lg transition-colors duration-200"
              >
                <Edit className="h-4 w-4 mr-2" />
                Modifier l'emploi du temps
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full border border-gray-200 dark:border-slate-700">
                <thead className="bg-gray-50 dark:bg-slate-700">
                  <tr>
                    <th className="px-4 py-2 border-r border-gray-200 dark:border-slate-700 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
                      Horaire
                    </th>
                    <th className="px-4 py-2 border-r border-gray-200 dark:border-slate-700 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
                      Lundi
                    </th>
                    <th className="px-4 py-2 border-r border-gray-200 dark:border-slate-700 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
                      Mardi
                    </th>
                    <th className="px-4 py-2 border-r border-gray-200 dark:border-slate-700 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
                      Mercredi
                    </th>
                    <th className="px-4 py-2 border-r border-gray-200 dark:border-slate-700 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
                      Jeudi
                    </th>
                    <th className="px-4 py-2 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
                      Vendredi
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-slate-800">
                  {[
                    '8h-10h',
                    '10h-12h',
                    '14h-16h',
                    '16h-18h'
                  ].map((time, timeIndex) => (
                    <tr key={timeIndex} className="border-t border-gray-200 dark:border-slate-700">
                      <td className="px-4 py-3 border-r border-gray-200 dark:border-slate-700 font-medium text-sm text-gray-900 dark:text-white">
                        {time}
                      </td>
                      {['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'].map((_, dayIndex) => (
                        <td key={dayIndex} className="px-4 py-3 border-r border-gray-200 dark:border-slate-700 text-sm">
                          {/* Exemple de cours */}
                          {timeIndex === 0 && dayIndex === 0 && (
                            <div className="bg-blue-100 dark:bg-blue-900/50 p-2 rounded text-center">
                              <p className="font-medium text-blue-900 dark:text-blue-200">Français</p>
                              <p className="text-xs text-blue-700 dark:text-blue-300">Mme Mukendi</p>
                            </div>
                          )}
                          {timeIndex === 1 && dayIndex === 1 && (
                            <div className="bg-green-100 dark:bg-green-900/50 p-2 rounded text-center">
                              <p className="font-medium text-green-900 dark:text-green-200">Mathématiques</p>
                              <p className="text-xs text-green-700 dark:text-green-300">M. Kabongo</p>
                            </div>
                          )}
                          {timeIndex === 0 && dayIndex === 2 && (
                            <div className="bg-purple-100 dark:bg-purple-900/50 p-2 rounded text-center">
                              <p className="font-medium text-purple-900 dark:text-purple-200">Sciences</p>
                              <p className="text-xs text-purple-700 dark:text-purple-300">Mme Tshiala</p>
                            </div>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
              <Calendar className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500 mb-2" />
              <p className="text-sm">Emploi du temps en cours de développement</p>
              <p className="text-xs">Les horaires complets seront bientôt disponibles</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClasseDetails;
