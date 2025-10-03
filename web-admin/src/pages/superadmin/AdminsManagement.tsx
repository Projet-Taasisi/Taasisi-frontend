import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  Edit, 
  Trash2, 
  Eye, 
  Shield, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Download,
  RefreshCw,
  School
} from 'lucide-react';
import {
  SuperAdminCard,
  SuperAdminButton,
  SuperAdminBadge,
  SuperAdminStats,
  SuperAdminRefreshButton,
  SuperAdminInput
} from '../../components/ui/superadmin';

interface SchoolAdmin {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: 'DIRECTEUR' | 'ADMIN' | 'SECRETAIRE' | 'COMPTABLE';
  status: 'active' | 'inactive' | 'suspended';
  school: {
    id: number;
    name: string;
    city: string;
  };
  permissions: string[];
  lastLogin: string;
  createdAt: string;
  avatar?: string;
}

interface AdminStats {
  totalAdmins: number;
  activeAdmins: number;
  inactiveAdmins: number;
  suspendedAdmins: number;
  newThisMonth: number;
  byRole: {
    directeurs: number;
    admins: number;
    secretaires: number;
    comptables: number;
  };
}

const AdminsManagement: React.FC = () => {
  const navigate = useNavigate();
  const [admins, setAdmins] = useState<SchoolAdmin[]>([]);
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive' | 'suspended'>('all');
  const [roleFilter, setRoleFilter] = useState<'all' | 'DIRECTEUR' | 'ADMIN' | 'SECRETAIRE' | 'COMPTABLE'>('all');
  const [selectedAdmins, setSelectedAdmins] = useState<number[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchAdmins();
  }, []);

  const fetchAdmins = async () => {
    setLoading(true);
    
    // Mock data - simulation d'appel API
    const mockStats: AdminStats = {
      totalAdmins: 89,
      activeAdmins: 76,
      inactiveAdmins: 8,
      suspendedAdmins: 5,
      newThisMonth: 12,
      byRole: {
        directeurs: 45,
        admins: 28,
        secretaires: 12,
        comptables: 4
      }
    };

    const mockAdmins: SchoolAdmin[] = [
      {
        id: 1,
        firstName: 'Marie',
        lastName: 'Kabila',
        email: 'marie.kabila@saintjoseph.cd',
        phone: '+243 81 234 5679',
        role: 'DIRECTEUR',
        status: 'active',
        school: {
          id: 1,
          name: 'École Primaire Saint-Joseph',
          city: 'Kinshasa'
        },
        permissions: ['manage_students', 'manage_teachers', 'view_reports', 'manage_finances'],
        lastLogin: '2024-01-08T14:30:00Z',
        createdAt: '2022-09-01T00:00:00Z'
      },
      {
        id: 2,
        firstName: 'Jean',
        lastName: 'Mukendi',
        email: 'jean.mukendi@lasagesse.cd',
        phone: '+243 81 345 6789',
        role: 'DIRECTEUR',
        status: 'active',
        school: {
          id: 2,
          name: 'Complexe Scolaire La Sagesse',
          city: 'Lubumbashi'
        },
        permissions: ['manage_students', 'manage_teachers', 'view_reports', 'manage_finances'],
        lastLogin: '2024-01-08T09:15:00Z',
        createdAt: '2023-02-15T00:00:00Z'
      },
      {
        id: 3,
        firstName: 'Grace',
        lastName: 'Mwamba',
        email: 'grace.mwamba@mwanga.cd',
        phone: '+243 81 456 7890',
        role: 'ADMIN',
        status: 'active',
        school: {
          id: 3,
          name: 'Institut Technique Mwanga',
          city: 'Goma'
        },
        permissions: ['manage_students', 'view_reports'],
        lastLogin: '2024-01-07T16:45:00Z',
        createdAt: '2023-05-20T00:00:00Z'
      },
      {
        id: 4,
        firstName: 'Paul',
        lastName: 'Tshisekedi',
        email: 'paul.tshisekedi@espoir.cd',
        phone: '+243 81 567 8901',
        role: 'SECRETAIRE',
        status: 'active',
        school: {
          id: 4,
          name: 'École Secondaire Espoir',
          city: 'Mbuji-Mayi'
        },
        permissions: ['manage_students', 'view_basic_reports'],
        lastLogin: '2024-01-08T11:20:00Z',
        createdAt: '2023-08-10T00:00:00Z'
      },
      {
        id: 5,
        firstName: 'Claudine',
        lastName: 'Kasongo',
        email: 'claudine.kasongo@malula.cd',
        phone: '+243 81 678 9012',
        role: 'COMPTABLE',
        status: 'inactive',
        school: {
          id: 5,
          name: 'Collège Cardinal Malula',
          city: 'Kisangani'
        },
        permissions: ['manage_finances', 'view_financial_reports'],
        lastLogin: '2023-12-15T08:30:00Z',
        createdAt: '2023-01-05T00:00:00Z'
      },
      {
        id: 6,
        firstName: 'David',
        lastName: 'Ngozi',
        email: 'david.ngozi@excellence.cd',
        phone: '+243 81 789 0123',
        role: 'DIRECTEUR',
        status: 'suspended',
        school: {
          id: 6,
          name: 'École Excellence',
          city: 'Bukavu'
        },
        permissions: [],
        lastLogin: '2023-11-20T12:00:00Z',
        createdAt: '2022-03-12T00:00:00Z'
      }
    ];

    await new Promise(resolve => setTimeout(resolve, 1000));
    setStats(mockStats);
    setAdmins(mockAdmins);
    setLoading(false);
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchAdmins();
    setRefreshing(false);
  };

  const filteredAdmins = admins.filter(admin => {
    const matchesSearch = 
      admin.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      admin.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      admin.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      admin.school.name.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || admin.status === statusFilter;
    const matchesRole = roleFilter === 'all' || admin.role === roleFilter;
    
    return matchesSearch && matchesStatus && matchesRole;
  });

  const handleSelectAdmin = (adminId: number) => {
    setSelectedAdmins(prev => 
      prev.includes(adminId) 
        ? prev.filter(id => id !== adminId)
        : [...prev, adminId]
    );
  };

  const handleSelectAll = () => {
    if (selectedAdmins.length === filteredAdmins.length) {
      setSelectedAdmins([]);
    } else {
      setSelectedAdmins(filteredAdmins.map(admin => admin.id));
    }
  };

  const getStatusBadge = (status: SchoolAdmin['status']) => {
    switch (status) {
      case 'active':
        return (
          <SuperAdminBadge variant="success">
            <CheckCircle className="w-5 h-5 mr-1" />
            Actif
          </SuperAdminBadge>
        );
      case 'inactive':
        return (
          <SuperAdminBadge variant="error">
            <XCircle className="w-5 h-5 mr-1" />
            Inactif
          </SuperAdminBadge>
        );
      case 'suspended':
        return (
          <SuperAdminBadge variant="warning">
            <AlertTriangle className="w-5 h-5 mr-1" />
            Suspendu
          </SuperAdminBadge>
        );
    }
  };

  const getRoleBadge = (role: SchoolAdmin['role']) => {
    const roleColors = {
      'DIRECTEUR': 'bg-purple-100 text-purple-800',
      'ADMIN': 'bg-blue-100 text-blue-800',
      'SECRETAIRE': 'bg-green-100 text-green-800',
      'COMPTABLE': 'bg-yellow-100 text-yellow-800'
    };

    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${roleColors[role]}`}>
        {role}
      </span>
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString('fr-FR', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement des administrateurs...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center">
            <Users className="w-8 h-8 mr-3 text-blue-600" />
            Gestion des Administrateurs
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Gérez les administrateurs et leurs permissions dans toutes les écoles
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <SuperAdminRefreshButton
            variant="outline"
            loading={refreshing}
            refreshAction={handleRefresh}
          >
            {refreshing ? 'Actualisation...' : 'Actualiser'}
          </SuperAdminRefreshButton>
          <SuperAdminButton
            variant="outline"
            icon={Download}
          >
            Exporter
          </SuperAdminButton>
          <SuperAdminButton 
            variant="primary" 
            icon={Plus}
            onClick={() => navigate('/superadmin/admins-ecoles/create')}
          >
            Nouvel Admin
          </SuperAdminButton>
        </div>
      </div>

      {/* Statistiques */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <SuperAdminStats
            title="Total Admins"
            value={stats.totalAdmins}
            change={{ value: stats.newThisMonth, type: 'increase', period: 'ce mois' }}
            icon={<Users className="w-6 h-6" />}
            variant="default"
          />
          <SuperAdminStats
            title="Actifs"
            value={stats.activeAdmins}
            icon={<CheckCircle className="w-6 h-6" />}
            variant="success"
          />
          <SuperAdminStats
            title="Directeurs"
            value={stats.byRole.directeurs}
            icon={<Shield className="w-6 h-6" />}
            variant="info"
          />
          <SuperAdminStats
            title="Suspendus"
            value={stats.suspendedAdmins}
            icon={<AlertTriangle className="w-6 h-6" />}
            variant="warning"
          />
        </div>
      )}

      {/* Filtres et recherche */}
      <SuperAdminCard>
        <div className="p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <SuperAdminInput
                  type="text"
                  placeholder="Rechercher un administrateur..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
              
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as any)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">Tous les statuts</option>
                <option value="active">Actifs</option>
                <option value="inactive">Inactifs</option>
                <option value="suspended">Suspendus</option>
              </select>
              
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value as any)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">Tous les rôles</option>
                <option value="DIRECTEUR">Directeurs</option>
                <option value="ADMIN">Administrateurs</option>
                <option value="SECRETAIRE">Secrétaires</option>
                <option value="COMPTABLE">Comptables</option>
              </select>
            </div>
            
            {selectedAdmins.length > 0 && (
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">
                  {selectedAdmins.length} sélectionné(s)
                </span>
                <SuperAdminButton variant="outline" size="sm">
                  Actions groupées
                </SuperAdminButton>
              </div>
            )}
          </div>
        </div>
      </SuperAdminCard>

      {/* Liste des administrateurs */}
      <SuperAdminCard>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-800">
              <tr>
                <th className="px-6 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={selectedAdmins.length === filteredAdmins.length && filteredAdmins.length > 0}
                    onChange={handleSelectAll}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Administrateur
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  École
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Rôle
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Dernière connexion
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
              {filteredAdmins.map((admin) => (
                <tr key={admin.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                  <td className="px-6 py-4">
                    <input
                      type="checkbox"
                      checked={selectedAdmins.includes(admin.id)}
                      onChange={() => handleSelectAdmin(admin.id)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                        <span className="text-white font-medium text-sm">
                          {admin.firstName[0]}{admin.lastName[0]}
                        </span>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900 dark:text-white">
                          {admin.firstName} {admin.lastName}
                        </div>
                        <div className="text-sm text-gray-500 flex items-center">
                          <Mail className="w-5 h-5 mr-1" />
                          {admin.email}
                        </div>
                        <div className="text-sm text-gray-500 flex items-center">
                          <Phone className="w-5 h-5 mr-1" />
                          {admin.phone}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900 dark:text-white font-medium">
                      {admin.school.name}
                    </div>
                    <div className="text-sm text-gray-500 flex items-center">
                      <MapPin className="w-5 h-5 mr-1" />
                      {admin.school.city}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {getRoleBadge(admin.role)}
                  </td>
                  <td className="px-6 py-4">
                    {getStatusBadge(admin.status)}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    <div className="flex items-center">
                      <Calendar className="w-5 h-5 mr-1" />
                      {formatDateTime(admin.lastLogin)}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <SuperAdminButton
                        variant="outline"
                        size="sm"
                        icon={Eye}
                        onClick={() => navigate(`/superadmin/admins-ecoles/${admin.id}`)}
                      >
                        Voir
                      </SuperAdminButton>
                      <SuperAdminButton
                        variant="outline"
                        size="sm"
                        icon={Edit}
                        onClick={() => navigate(`/superadmin/admins-ecoles/${admin.id}/edit`)}
                      >
                        Modifier
                      </SuperAdminButton>
                      <SuperAdminButton
                        variant="outline"
                        size="sm"
                        icon={Trash2}
                        className="text-red-600 hover:text-red-800"
                      >
                        Supprimer
                      </SuperAdminButton>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {filteredAdmins.length === 0 && (
            <div className="text-center py-12">
              <Users className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">Aucun administrateur trouvé</h3>
              <p className="mt-1 text-sm text-gray-500">
                {searchTerm || statusFilter !== 'all' || roleFilter !== 'all'
                  ? 'Aucun administrateur ne correspond à vos critères de recherche.'
                  : 'Commencez par créer un nouvel administrateur.'
                }
              </p>
              {(!searchTerm && statusFilter === 'all' && roleFilter === 'all') && (
                <SuperAdminButton 
                  variant="primary" 
                  className="mt-4"
                  icon={Plus}
                  onClick={() => navigate('/superadmin/admins-ecoles/create')}
                >
                  Créer un administrateur
                </SuperAdminButton>
              )}
            </div>
          )}
        </div>
      </SuperAdminCard>
    </div>
  );
};

export default AdminsManagement;
