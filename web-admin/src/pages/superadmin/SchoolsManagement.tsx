import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Search, 
  Plus, 
  Filter, 
  Eye, 
  Edit, 
  School, 
  Users, 
  MapPin, 
  Mail,
  CheckCircle,
  XCircle,
  AlertTriangle
} from 'lucide-react';
import {
  SuperAdminCard,
  SuperAdminButton,
  SuperAdminBadge,
  SuperAdminInput,
  SuperAdminStats,
  SuperAdminDropdown,
  SchoolDetailsModal,
  SchoolEditModal
} from '../../components/ui/superadmin';

interface School {
  id: number;
  name: string;
  code: string;
  type: 'primaire' | 'secondaire' | 'technique' | 'universitaire';
  address: string;
  city: string;
  province: string;
  phone: string;
  email: string;
  status: 'active' | 'inactive' | 'pending';
  totalStudents: number;
  totalTeachers: number;
  totalStaff: number;
  createdAt: string;
  lastActivity: string;
  director: {
    name: string;
    email: string;
    phone: string;
  };
}

const SchoolsManagement: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive' | 'pending'>('all');
  const [selectedSchools, setSelectedSchools] = useState<number[]>([]);
  const [selectedSchool, setSelectedSchool] = useState<School | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  // Mock data pour les écoles
  const [schools] = useState<School[]>([
    {
      id: 1,
      name: 'École Primaire Saint-Joseph',
      code: 'EPSJ001',
      type: 'primaire',
      address: '123 Avenue de la Paix',
      city: 'Kinshasa',
      province: 'Kinshasa',
      phone: '+243 81 234 5678',
      email: 'contact@saintjoseph.cd',
      status: 'active',
      totalStudents: 450,
      totalTeachers: 25,
      totalStaff: 8,
      createdAt: '2023-01-15',
      lastActivity: '2024-01-08',
      director: {
        name: 'Marie Kabila',
        email: 'marie.kabila@saintjoseph.cd',
        phone: '+243 81 234 5679'
      }
    },
    {
      id: 2,
      name: 'Lycée Technique de Gombe',
      code: 'LTG002',
      type: 'technique',
      address: '456 Boulevard du 30 Juin',
      city: 'Kinshasa',
      province: 'Kinshasa',
      phone: '+243 81 345 6789',
      email: 'info@lyceetechnique.cd',
      status: 'active',
      totalStudents: 680,
      totalTeachers: 42,
      totalStaff: 15,
      createdAt: '2023-03-20',
      lastActivity: '2024-01-08',
      director: {
        name: 'Jean Mukendi',
        email: 'jean.mukendi@lyceetechnique.cd',
        phone: '+243 81 345 6790'
      }
    },
    {
      id: 3,
      name: 'Institut Supérieur de Commerce',
      code: 'ISC003',
      type: 'universitaire',
      address: '789 Avenue Kasavubu',
      city: 'Lubumbashi',
      province: 'Haut-Katanga',
      phone: '+243 81 456 7890',
      email: 'contact@isc-lubumbashi.cd',
      status: 'pending',
      totalStudents: 320,
      totalTeachers: 18,
      totalStaff: 6,
      createdAt: '2023-12-01',
      lastActivity: '2024-01-05',
      director: {
        name: 'Paul Mwamba',
        email: 'paul.mwamba@isc-lubumbashi.cd',
        phone: '+243 81 456 7891'
      }
    },
    {
      id: 4,
      name: 'École Maternelle Les Petits Anges',
      code: 'EMPA004',
      type: 'primaire',
      address: '321 Rue de la Liberté',
      city: 'Bukavu',
      province: 'Sud-Kivu',
      phone: '+243 81 567 8901',
      email: 'info@petitsanges.cd',
      status: 'inactive',
      totalStudents: 85,
      totalTeachers: 8,
      totalStaff: 3,
      createdAt: '2023-06-10',
      lastActivity: '2023-12-15',
      director: {
        name: 'Sophie Ndaya',
        email: 'sophie.ndaya@petitsanges.cd',
        phone: '+243 81 567 8902'
      }
    }
  ]);

  // Statistiques calculées
  const stats = useMemo(() => {
    const totalSchools = schools.length;
    const activeSchools = schools.filter(s => s.status === 'active').length;
    const pendingSchools = schools.filter(s => s.status === 'pending').length;
    const totalStudents = schools.reduce((sum, s) => sum + s.totalStudents, 0);
    
    return {
      totalSchools,
      activeSchools,
      pendingSchools,
      totalStudents
    };
  }, [schools]);

  // Filtrage des écoles
  const filteredSchools = useMemo(() => {
    return schools.filter(school => {
      const matchesSearch = school.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           school.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           school.city.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || school.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    });
  }, [schools, searchTerm, statusFilter]);

  const getStatusBadge = (status: School['status']) => {
    switch (status) {
      case 'active':
        return (
          <SuperAdminBadge variant="success" icon={<CheckCircle className="w-5 h-5" />}>
            Actif
          </SuperAdminBadge>
        );
      case 'inactive':
        return (
          <SuperAdminBadge variant="error" icon={<XCircle className="w-5 h-5" />}>
            Inactif
          </SuperAdminBadge>
        );
      case 'pending':
        return (
          <SuperAdminBadge variant="warning" icon={<AlertTriangle className="w-5 h-5" />}>
            En attente
          </SuperAdminBadge>
        );
    }
  };

  const handleSelectSchool = (schoolId: number) => {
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

  const handleSaveSchool = (updatedSchool: School) => {
    // TODO: Implement API call to update school
    console.log('Saving school:', updatedSchool);
  };

  const handleDeleteSchool = (school: School) => {
    // TODO: Implement delete confirmation and API call
    console.log('Deleting school:', school.name);
  };

  const handleArchiveSchool = (school: School) => {
    // TODO: Implement archive functionality
    console.log('Archiving school:', school.name);
  };

  const handleSelectAll = () => {
    if (selectedSchools.length === filteredSchools.length) {
      setSelectedSchools([]);
    } else {
      setSelectedSchools(filteredSchools.map(s => s.id));
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center">
            <School className="w-8 h-8 mr-3 text-blue-600" />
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
          icon={<School className="w-6 h-6" />}
          variant="default"
        />
        <SuperAdminStats
          title="Écoles Actives"
          value={stats.activeSchools}
          change={{ value: 12.5, type: 'increase', period: 'ce mois' }}
          icon={<CheckCircle className="w-6 h-6" />}
          variant="success"
        />
        <SuperAdminStats
          title="En Attente"
          value={stats.pendingSchools}
          icon={<AlertTriangle className="w-6 h-6" />}
          variant="warning"
        />
        <SuperAdminStats
          title="Élèves Totaux"
          value={stats.totalStudents.toLocaleString()}
          change={{ value: 8.3, type: 'increase', period: 'ce trimestre' }}
          icon={<Users className="w-6 h-6" />}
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
                icon={<Search className="w-5 h-5" />}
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
                <SuperAdminButton variant="outline" size="sm">
                  Activer
                </SuperAdminButton>
                <SuperAdminButton variant="outline" size="sm">
                  Désactiver
                </SuperAdminButton>
                <SuperAdminButton variant="error" size="sm">
                  Supprimer
                </SuperAdminButton>
              </div>
            </div>
          </div>
        </SuperAdminCard>
      )}

      {/* Liste des écoles */}
      <SuperAdminCard>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-800">
              <tr>
                <th className="px-6 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={selectedSchools.length === filteredSchools.length && filteredSchools.length > 0}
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
              {filteredSchools.map((school) => (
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
                          <School className="h-5 w-5 text-white" />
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
                      <div className="relative">
                        <button className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors duration-200">
                          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredSchools.length === 0 && (
          <div className="text-center py-12">
            <School className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">
              Aucune école trouvée
            </h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Essayez de modifier vos critères de recherche.
            </p>
          </div>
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
