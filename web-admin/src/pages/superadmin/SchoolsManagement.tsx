import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Plus,
  Filter,
  Eye,
  Edit,
  School as SchoolIcon, // Renamed to avoid conflict with interface School
  Users,
  MapPin,
  Mail,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Trash2,
  ToggleRight,
  ToggleLeft
} from 'lucide-react';
import {
  SuperAdminCard,
  SuperAdminButton,
  SuperAdminBadge,
  SuperAdminInput,
  SuperAdminStats,
  SchoolDetailsModal,
  SchoolEditModal,
  SuperAdminPagination,
  SuperAdminDropdown
} from '../../components/ui/SuperAdmin';
import { LoadingSpinner } from '../../components/ui/LoadingSpinner';
import { useNotifications } from '../../hooks/useNotifications';
import { apiClient } from '../../api';

import { useSchools } from '../../hooks/superadmin/useSchools';
import type { School } from '../../hooks/superadmin/useSchools';

const SchoolsManagement: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive' | 'pending'>('all');
  const [selectedSchools, setSelectedSchools] = useState<string[]>([]); // Changed to string[]
  const [selectedSchool, setSelectedSchool] = useState<School | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  const [page, setPage] = useState(1);
  const [pageSize] = useState(10); // Or use a state for changing page size

  // Reset to page 1 when filters change
  React.useEffect(() => {
    setPage(1);
  }, [searchTerm, statusFilter]);

  const { schools, totalSchools, loading, error, fetchSchools } = useSchools({
    page,
    size: pageSize,
    searchTerm,
    statusFilter,
  });

  // Statistiques calculées (adaptées aux données réelles)
  const stats = useMemo(() => {
    const activeSchools = schools.filter(s => s.status === 'active').length;
    const pendingSchools = schools.filter(s => s.status === 'pending').length;
    const totalStudents = schools.reduce((sum, s) => sum + s.totalStudents, 0);

    return {
      totalSchools,
      activeSchools,
      pendingSchools,
      totalStudents
    };
  }, [schools, totalSchools]);

  const getStatusBadge = (status: School['status']) => {
    switch (status) {
      case 'active':
        return (
          <SuperAdminBadge variant="success" icon={CheckCircle}>
            Actif
          </SuperAdminBadge>
        );
      case 'inactive':
        return (
          <SuperAdminBadge variant="error" icon={XCircle}>
            Inactif
          </SuperAdminBadge>
        );
      case 'pending':
        return (
          <SuperAdminBadge variant="warning" icon={AlertTriangle}>
            En attente
          </SuperAdminBadge>
        );
    }
  };

  const handleSelectSchool = (schoolId: string) => { // Changed to string
    setSelectedSchools(prev =>
      prev.includes(schoolId)
        ? prev.filter(id => id !== schoolId)
        : [...prev, schoolId]
    );
  };

  const handleViewSchool = (school: School) => {
    setSelectedSchool(school);
    setShowDetailsModal(true);
  };

  const handleEditSchool = (school: School) => {
    setSelectedSchool(school);
    setShowEditModal(true);
  };

  const { showSuccess, showError } = useNotifications();

  const handleDeleteSchool = async (schoolId: string) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer cette école ? Cette action est irréversible.')) {
      return;
    }
    try {
      await apiClient.delete(`/api/school/api/ecoles/${schoolId}`);
      showSuccess('Succès', 'L\'école a été supprimée avec succès.');
      fetchSchools(); // Re-fetch schools after deletion
    } catch (error: any) {
      console.error('Erreur lors de la suppression de l\'école:', error);
      showError('Erreur', `Échec de la suppression de l\'école: ${error.message || 'Une erreur inconnue est survenue.'}`);
    }
  };

  const handleUpdateSchoolStatus = async (schoolId: string, status: 'active' | 'inactive') => {
    if (!window.confirm(`Êtes-vous sûr de vouloir ${status === 'active' ? 'activer' : 'désactiver'} cette école ?`)) {
      return;
    }
    try {
      // Update school status via PUT to /api/ecoles/{id} with est_active field
      await apiClient.put(`/api/school/api/ecoles/${schoolId}`, { est_active: status === 'active' });
      showSuccess('Succès', `L\'école a été ${status === 'active' ? 'activée' : 'désactivée'} avec succès.`);
      fetchSchools(); // Re-fetch schools after status update
    } catch (error: any) {
      console.error('Erreur lors de la mise à jour du statut de l\'école:', error);
      showError('Erreur', `Échec de la mise à jour du statut de l\'école: ${error.message || 'Une erreur inconnue est survenue.'}`);
    }
  };

  const handleSaveSchool = (updatedSchool: School) => {
    // This is handled by SchoolEdit.tsx now
    console.log('handleSaveSchool called in SchoolsManagement, but should be handled by SchoolEdit', updatedSchool);
  };

  const handleSelectAll = () => {
    if (selectedSchools.length === schools.length) {
      setSelectedSchools([]);
    } else {
      setSelectedSchools(schools.map(s => s.id));
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center">
            <SchoolIcon className="w-8 h-8 mr-3 text-blue-600" />
            Gestion des Écoles
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Gérez toutes les écoles du réseau EduEmpower
          </p>
        </div>
        <SuperAdminButton
          variant="primary"
          icon={Plus}
          onClick={() => navigate('/superadmin/ecoles/create')}
        >
          Nouvelle École
        </SuperAdminButton>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <SuperAdminStats
          title="Écoles Totales"
          value={stats.totalSchools}
          icon={SchoolIcon}
          variant="default"
        />
        <SuperAdminStats
          title="Écoles Actives"
          value={stats.activeSchools}
          change={{ value: 12.5, type: 'increase', period: 'ce mois' }}
          icon={CheckCircle}
          variant="success"
        />
        <SuperAdminStats
          title="En Attente"
          value={stats.pendingSchools}
          icon={AlertTriangle}
          variant="warning"
        />
        <SuperAdminStats
          title="Élèves Totaux"
          value={stats.totalStudents.toLocaleString()}
          change={{ value: 8.3, type: 'increase', period: 'ce trimestre' }}
          icon={Users}
          variant="default"
        />
      </div>

      {/* Filtres et recherche */}
      <SuperAdminCard>
        <div className="p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-4">
            <div className="flex-1 max-w-md">
              <SuperAdminInput
                placeholder="Rechercher par nom, code ou ville..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                icon={Search}
              />
            </div>

            <div className="flex items-center space-x-3">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as 'all' | 'active' | 'inactive' | 'pending')}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">Tous les statuts</option>
                <option value="active">Actif</option>
                <option value="inactive">Inactif</option>
                <option value="pending">En attente</option>
              </select>

              <SuperAdminButton variant="outline" icon={Filter} size="sm">
                Filtres
              </SuperAdminButton>
            </div>
          </div>
        </div>
      </SuperAdminCard>

      {/* Actions en lot */}
      {selectedSchools.length > 0 && (
        <SuperAdminCard variant="elevated">
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-blue-700 dark:text-blue-300">
                {selectedSchools.length} école(s) sélectionnée(s)
              </span>
              <div className="flex items-center space-x-2">
                <SuperAdminButton
                  variant="outline"
                  size="sm"
                  onClick={() => selectedSchools.forEach(id => handleUpdateSchoolStatus(id, 'active'))}
                  disabled={selectedSchools.length === 0}
                >
                  Activer la sélection
                </SuperAdminButton>
                <SuperAdminButton
                  variant="outline"
                  size="sm"
                  onClick={() => selectedSchools.forEach(id => handleUpdateSchoolStatus(id, 'inactive'))}
                  disabled={selectedSchools.length === 0}
                >
                  Désactiver la sélection
                </SuperAdminButton>
                <SuperAdminButton
                  variant="error"
                  size="sm"
                  onClick={() => selectedSchools.forEach(id => handleDeleteSchool(id))}
                  disabled={selectedSchools.length === 0}
                >
                  Supprimer la sélection
                </SuperAdminButton>
              </div>
            </div>
          </div>
        </SuperAdminCard>
      )}

      {/* Liste des écoles */}
      <SuperAdminCard className="relative">
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-75 dark:bg-gray-900 dark:bg-opacity-75 z-10">
            <LoadingSpinner />
          </div>
        )}

        {error && (
          <div className="p-4 text-red-700 bg-red-100 dark:bg-red-900 dark:text-red-200 rounded-md mb-4">
            <p>{error}</p>
            <SuperAdminButton onClick={fetchSchools} variant="secondary" size="sm" className="mt-2">
              Réessayer
            </SuperAdminButton>
          </div>
        )}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-800">
              <tr>
                <th className="px-6 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={selectedSchools.length === schools.length && schools.length > 0}
                    onChange={handleSelectAll}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  École
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Localisation
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Effectifs
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Directeur
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
              {schools.length === 0 && !loading && !error ? (
                <tr>
                  <td colSpan={7} className="px-6 py-10 text-center text-sm text-gray-500 dark:text-gray-400">
                    <SchoolIcon className="mx-auto h-12 w-12 text-gray-400" />
                    <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">
                      Aucune école trouvée
                    </h3>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                      Essayez de modifier vos critères de recherche.
                    </p>
                  </td>
                </tr>
              ) : (
                schools.map((school) => (
                  <tr key={school.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                    <td className="px-6 py-4">
                      <input
                        type="checkbox"
                        checked={selectedSchools.includes(school.id)}
                        onChange={() => handleSelectSchool(school.id)}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                            <SchoolIcon className="h-5 w-5 text-white" />
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900 dark:text-white">
                            {school.name}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            {school.code}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center text-sm text-gray-900 dark:text-white">
                        <MapPin className="h-4 w-4 mr-1 text-gray-400" />
                        <div>
                          <div>{school.city}</div>
                          <div className="text-xs text-gray-500">{school.province}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900 dark:text-white">
                        <div className="flex items-center mb-1">
                          <Users className="h-3 w-3 mr-1 text-blue-500" />
                          {school.totalStudents} élèves
                        </div>
                        <div className="flex items-center text-xs text-gray-500">
                          <Users className="h-3 w-3 mr-1" />
                          {school.totalTeachers} enseignants
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900 dark:text-white">
                        <div className="font-medium">{school.director.name}</div>
                        <div className="text-xs text-gray-500 flex items-center mt-1">
                          <Mail className="h-3 w-3 mr-1" />
                          {school.director.email}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {getStatusBadge(school.status)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <SuperAdminButton
                          variant="outline"
                          size="sm"
                          icon={Eye}
                          onClick={() => handleViewSchool(school)}
                        >
                          Voir
                        </SuperAdminButton>
                        <SuperAdminButton
                          variant="outline"
                          size="sm"
                          icon={Edit}
                          onClick={() => handleEditSchool(school)}
                        >
                          Modifier
                        </SuperAdminButton>
                        <SuperAdminDropdown
                          items={[
                            {
                              id: 'activate',
                              label: 'Activer',
                              icon: ToggleRight,
                              onClick: () => handleUpdateSchoolStatus(school.id, 'active'),
                            },
                            {
                              id: 'deactivate',
                              label: 'Désactiver',
                              icon: ToggleLeft,
                              onClick: () => handleUpdateSchoolStatus(school.id, 'inactive'),
                            },
                            {
                              id: 'delete',
                              label: 'Supprimer',
                              icon: Trash2,
                              variant: 'danger',
                              onClick: () => handleDeleteSchool(school.id),
                            },
                          ]}
                        />
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {totalSchools > pageSize && (
          <SuperAdminPagination
            currentPage={page}
            totalPages={Math.ceil(totalSchools / pageSize)}
            onPageChange={setPage}
            isLoading={loading}
          />
        )}

      </SuperAdminCard>

      {/* Modals */}
      <SchoolDetailsModal
        isOpen={showDetailsModal}
        onClose={() => setShowDetailsModal(false)}
        school={selectedSchool}
      />

      <SchoolEditModal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        school={selectedSchool}
        onSave={handleSaveSchool}
      />
    </div>
  );
};

export default SchoolsManagement;
