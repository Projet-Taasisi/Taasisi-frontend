import React, { useState } from 'react';
import { Search, Plus, Grid, List, Download, Users } from 'lucide-react';
import { Student, useStudents, useStudentStats } from '../../hooks/admin-ecole/useStudents';
import AdminEcoleButton from '../ui/admin-ecole/AdminEcoleButton';
import AdminEcoleBadge from '../ui/admin-ecole/AdminEcoleBadge';
import { AdminEcoleStats } from '../ui/admin-ecole/AdminEcoleStats';
import AdminEcoleTable, { Column } from '../ui/admin-ecole/AdminEcoleTable';
import EleveCard from './EleveCard';

interface ElevesListProps {
  onAddStudent?: () => void;
  onViewStudent?: (student: Student) => void;
  onEditStudent?: (student: Student) => void;
  onDeleteStudent?: (student: Student) => void;
}

const ElevesList: React.FC<ElevesListProps> = ({
  onAddStudent,
  onViewStudent,
  onEditStudent,
  onDeleteStudent
}) => {
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    classId: '',
    level: '',
    status: '',
    gender: ''
  });

  // Récupération des données
  const { data: students = [], isLoading, error } = useStudents({
    search: searchTerm,
    ...filters
  });
  const { data: stats } = useStudentStats();

  // Options pour les filtres
  const levelOptions = [
    { value: '1ère', label: '1ère' },
    { value: '2ème', label: '2ème' },
    { value: '3ème', label: '3ème' },
    { value: '4ème', label: '4ème' },
    { value: '5ème', label: '5ème' },
    { value: '6ème', label: '6ème' }
  ];

  const statusOptions = [
    { value: 'active', label: 'Actif' },
    { value: 'inactive', label: 'Inactif' },
    { value: 'transferred', label: 'Transféré' },
    { value: 'graduated', label: 'Diplômé' }
  ];

  const genderOptions = [
    { value: 'M', label: 'Masculin' },
    { value: 'F', label: 'Féminin' }
  ];

  // Colonnes pour la vue tableau
  const tableColumns: Column<Student>[] = [
    {
      key: 'studentNumber',
      title: 'N° Élève',
      width: '120px',
      sortable: true
    },
    {
      key: 'firstName',
      title: 'Prénom',
      sortable: true,
      render: (value, student) => (
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
            <Users className="h-4 w-4 text-emerald-600" />
          </div>
          <span className="font-medium">{student.firstName} {student.lastName}</span>
        </div>
      )
    },
    {
      key: 'className',
      title: 'Classe',
      sortable: true
    },
    {
      key: 'gender',
      title: 'Genre',
      render: (value) => value === 'M' ? 'Masculin' : 'Féminin'
    },
    {
      key: 'status',
      title: 'Statut',
      render: (value) => {
        const variant = value === 'active' ? 'success' : 
                      value === 'inactive' ? 'warning' : 
                      value === 'transferred' ? 'info' : 'default';
        const label = value === 'active' ? 'Actif' :
                     value === 'inactive' ? 'Inactif' :
                     value === 'transferred' ? 'Transféré' : 'Diplômé';
        return <AdminEcoleBadge variant={variant} size="sm">{label}</AdminEcoleBadge>;
      }
    },
    {
      key: 'parentName',
      title: 'Parent',
      sortable: true
    },
    {
      key: 'parentPhone',
      title: 'Téléphone',
      width: '140px'
    }
  ];

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      classId: '',
      level: '',
      status: '',
      gender: ''
    });
    setSearchTerm('');
  };

  const hasActiveFilters = Object.values(filters).some(value => value !== '') || searchTerm !== '';

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
        <p className="text-red-600">Erreur lors du chargement des élèves</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Statistiques */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <AdminEcoleStats
            title="Total Élèves"
            value={stats.total}
            icon={<Users className="h-6 w-6" />}
            variant="default"
          />
          <AdminEcoleStats
            title="Élèves Actifs"
            value={stats.active}
            icon={<Users className="h-6 w-6" />}
            variant="success"
          />
          <AdminEcoleStats
            title="Garçons"
            value={stats.byGender.male}
            icon={<Users className="h-6 w-6" />}
            variant="info"
          />
          <AdminEcoleStats
            title="Filles"
            value={stats.byGender.female}
            icon={<Users className="h-6 w-6" />}
            variant="warning"
          />
        </div>
      )}

      {/* Header avec actions */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              Gestion des Élèves
            </h2>
            <p className="text-gray-600 mt-1">
              {students.length} élève{students.length > 1 ? 's' : ''} trouvé{students.length > 1 ? 's' : ''}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <AdminEcoleButton
              variant="outline"
              size="sm"
              icon={<Download className="h-4 w-4" />}
            >
              Exporter
            </AdminEcoleButton>

            {onAddStudent && (
              <AdminEcoleButton
                variant="primary"
                icon={<Plus className="h-4 w-4" />}
                onClick={onAddStudent}
              >
                Nouvel Élève
              </AdminEcoleButton>
            )}
          </div>
        </div>

        {/* Barre de recherche et filtres */}
        <div className="mt-6 space-y-4">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Recherche */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher par nom, prénom ou numéro d'élève..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              />
            </div>

            {/* Boutons de vue */}
            <div className="flex items-center bg-gray-100 rounded-md p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded ${viewMode === 'grid' ? 'bg-white shadow-sm' : ''}`}
              >
                <Grid className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode('table')}
                className={`p-2 rounded ${viewMode === 'table' ? 'bg-white shadow-sm' : ''}`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Filtres */}
          <div className="flex flex-wrap gap-4">
            <select
              value={filters.level}
              onChange={(e) => handleFilterChange('level', e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            >
              <option value="">Tous les niveaux</option>
              {levelOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            <select
              value={filters.status}
              onChange={(e) => handleFilterChange('status', e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            >
              <option value="">Tous les statuts</option>
              {statusOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            <select
              value={filters.gender}
              onChange={(e) => handleFilterChange('gender', e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            >
              <option value="">Tous les genres</option>
              {genderOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            {hasActiveFilters && (
              <AdminEcoleButton
                variant="ghost"
                size="sm"
                onClick={clearFilters}
              >
                Effacer les filtres
              </AdminEcoleButton>
            )}
          </div>
        </div>
      </div>

      {/* Liste des élèves */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading ? (
            Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-lg p-6 animate-pulse">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-gray-200 rounded-full"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                  </div>
                </div>
              </div>
            ))
          ) : students.length === 0 ? (
            <div className="col-span-full bg-white border border-gray-200 rounded-lg p-12 text-center">
              <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Aucun élève trouvé
              </h3>
              <p className="text-gray-600 mb-4">
                {hasActiveFilters 
                  ? "Aucun élève ne correspond aux critères de recherche."
                  : "Commencez par ajouter des élèves à votre école."
                }
              </p>
              {onAddStudent && !hasActiveFilters && (
                <AdminEcoleButton
                  variant="primary"
                  icon={<Plus className="h-4 w-4" />}
                  onClick={onAddStudent}
                >
                  Ajouter un élève
                </AdminEcoleButton>
              )}
            </div>
          ) : (
            students.map((student) => (
              <EleveCard
                key={student.id}
                student={student}
                onViewDetails={onViewStudent}
                onEdit={onEditStudent}
                onDelete={onDeleteStudent}
              />
            ))
          )}
        </div>
      ) : (
        <AdminEcoleTable
          data={students}
          columns={tableColumns}
          loading={isLoading}
          searchable={false}
          pagination={true}
          pageSize={15}
          emptyMessage="Aucun élève trouvé"
          actions={(student) => (
            <div className="flex items-center space-x-2">
              {onViewStudent && (
                <AdminEcoleButton
                  variant="ghost"
                  size="sm"
                  onClick={() => onViewStudent(student)}
                >
                  Voir
                </AdminEcoleButton>
              )}
              {onEditStudent && (
                <AdminEcoleButton
                  variant="outline"
                  size="sm"
                  onClick={() => onEditStudent(student)}
                >
                  Modifier
                </AdminEcoleButton>
              )}
            </div>
          )}
          onRowClick={onViewStudent}
        />
      )}
    </div>
  );
};

export default ElevesList;
