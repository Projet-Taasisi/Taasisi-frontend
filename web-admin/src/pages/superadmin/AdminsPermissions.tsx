import React, { useState } from 'react';
import { 
  Shield, 
  Users,
  Search,
  Filter,
  Plus,
  Edit3,
  Trash2,
  UserCheck
} from 'lucide-react';
import {
  SuperAdminCard,
  SuperAdminButton,
  SuperAdminInput,
  SuperAdminBadge
} from '../../components/ui/superadmin';

// Interfaces TypeScript
interface Permission {
  id: string;
  name: string;
  description: string;
  category: 'users' | 'content' | 'settings' | 'reports' | 'system';
  level: number; // 1-10, 10 étant le plus élevé
}

interface Role {
  id: string;
  name: string;
  description: string;
  level: number;
  permissions: Permission[];
  schoolId?: string;
  isSystemRole: boolean;
  userCount: number;
}

interface School {
  id: string;
  name: string;
  adminCount: number;
  isActive: boolean;
}

interface AdminUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  schoolId: string;
  schoolName: string;
  roleId: string;
  roleName: string;
  roleLevel: number;
  isActive: boolean;
  lastLogin?: string;
}

// Composant de gestion des rôles
const RolesManagement: React.FC = () => {
  const [roles] = useState<Role[]>([
    {
      id: '1',
      name: 'Directeur',
      description: 'Accès complet à toutes les fonctionnalités de l\'école',
      level: 10,
      permissions: [],
      isSystemRole: true,
      userCount: 3
    },
    {
      id: '2', 
      name: 'Administrateur Pédagogique',
      description: 'Gestion des cours, professeurs et élèves',
      level: 8,
      permissions: [],
      isSystemRole: true,
      userCount: 12
    },
    {
      id: '3',
      name: 'Secrétaire',
      description: 'Gestion administrative et communication',
      level: 5,
      permissions: [],
      isSystemRole: true,
      userCount: 8
    }
  ]);

  const [showCreateModal, setShowCreateModal] = useState(false);
  
  const handleCreateRole = () => {
    setShowCreateModal(true);
    // TODO: Implémenter la création de rôle
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          Gestion des Rôles
        </h2>
        <SuperAdminButton onClick={handleCreateRole}>
          <Plus className="w-5 h-5 mr-2" />
          Nouveau Rôle
        </SuperAdminButton>
      </div>

      <div className="grid gap-4">
        {roles.map((role) => (
          <SuperAdminCard key={role.id}>
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center justify-center w-10 h-10 bg-blue-100 dark:bg-blue-900/50 rounded-lg">
                    <UserCheck className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                      {role.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {role.description}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <SuperAdminBadge variant={role.level >= 8 ? 'error' : role.level >= 5 ? 'warning' : 'success'}>
                    Niveau {role.level}
                  </SuperAdminBadge>
                  <SuperAdminBadge variant="primary">
                    {role.userCount} utilisateurs
                  </SuperAdminBadge>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-300">
                  <span>Permissions: {role.permissions.length}</span>
                  <span>Type: {role.isSystemRole ? 'Système' : 'Personnalisé'}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <SuperAdminButton variant="outline" size="sm">
                    <Edit3 className="w-5 h-5 mr-1" />
                    Modifier
                  </SuperAdminButton>
                  {!role.isSystemRole && (
                    <SuperAdminButton variant="outline" size="sm">
                      <Trash2 className="w-5 h-5 mr-1" />
                      Supprimer
                    </SuperAdminButton>
                  )}
                </div>
              </div>
            </div>
          </SuperAdminCard>
        ))}
      </div>
    </div>
  );
};

// Composant de gestion des permissions
const PermissionsManagement: React.FC = () => {
  const [permissions] = useState<Permission[]>([
    { id: '1', name: 'Gestion des utilisateurs', description: 'Créer, modifier et supprimer des utilisateurs', category: 'users', level: 8 },
    { id: '2', name: 'Consultation des utilisateurs', description: 'Voir la liste des utilisateurs', category: 'users', level: 3 },
    { id: '3', name: 'Gestion du contenu', description: 'Créer et modifier le contenu pédagogique', category: 'content', level: 6 },
    { id: '4', name: 'Publication de contenu', description: 'Publier et dépublier du contenu', category: 'content', level: 7 },
    { id: '5', name: 'Configuration système', description: 'Modifier les paramètres système', category: 'system', level: 9 },
    { id: '6', name: 'Génération de rapports', description: 'Créer et exporter des rapports', category: 'reports', level: 5 },
    { id: '7', name: 'Paramètres école', description: 'Modifier les paramètres de l\'école', category: 'settings', level: 7 }
  ]);

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [expandedPermissions, setExpandedPermissions] = useState<Set<string>>(new Set());

  const categories = [
    { key: 'all', label: 'Toutes', color: 'bg-gray-100 text-gray-800' },
    { key: 'users', label: 'Utilisateurs', color: 'bg-blue-100 text-blue-800' },
    { key: 'content', label: 'Contenu', color: 'bg-green-100 text-green-800' },
    { key: 'settings', label: 'Paramètres', color: 'bg-yellow-100 text-yellow-800' },
    { key: 'reports', label: 'Rapports', color: 'bg-purple-100 text-purple-800' },
    { key: 'system', label: 'Système', color: 'bg-red-100 text-red-800' }
  ];

  const filteredPermissions = selectedCategory === 'all' 
    ? permissions 
    : permissions.filter(p => p.category === selectedCategory);

  const togglePermissionExpansion = (permissionId: string) => {
    const newExpanded = new Set(expandedPermissions);
    if (newExpanded.has(permissionId)) {
      newExpanded.delete(permissionId);
    } else {
      newExpanded.add(permissionId);
    }
    setExpandedPermissions(newExpanded);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          Gestion des Permissions
        </h2>
        <SuperAdminButton>
          <Plus className="w-5 h-5 mr-2" />
          Nouvelle Permission
        </SuperAdminButton>
      </div>

      {/* Filtres par catégorie */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category.key}
            onClick={() => setSelectedCategory(category.key)}
            className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
              selectedCategory === category.key
                ? category.color
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>

      {/* Liste des permissions */}
      <div className="grid gap-4">
        {filteredPermissions.map((permission) => (
          <SuperAdminCard key={permission.id}>
            <div className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center justify-center w-8 h-8 bg-blue-100 dark:bg-blue-900/50 rounded-lg">
                    <Shield className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900 dark:text-white">
                      {permission.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {permission.description}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <SuperAdminBadge variant={permission.level >= 8 ? 'error' : permission.level >= 5 ? 'warning' : 'success'}>
                    Niveau {permission.level}
                  </SuperAdminBadge>
                  <SuperAdminBadge variant="primary">
                    {permission.category}
                  </SuperAdminBadge>
                  <SuperAdminButton variant="outline" size="sm">
                    <Edit3 className="w-5 h-5" />
                  </SuperAdminButton>
                </div>
              </div>
            </div>
          </SuperAdminCard>
        ))}
      </div>
    </div>
  );
};

const UsersManagement: React.FC = () => {
  const [users] = useState<AdminUser[]>([
    {
      id: '1',
      firstName: 'Marie',
      lastName: 'Dupont',
      email: 'marie.dupont@ecole-saintjoseph.fr',
      schoolId: 'school1',
      schoolName: 'École Primaire Saint-Joseph',
      roleId: '1',
      roleName: 'Directeur',
      roleLevel: 10,
      isActive: true,
      lastLogin: '2024-01-08T10:30:00Z'
    },
    {
      id: '2',
      firstName: 'Pierre',
      lastName: 'Martin',
      email: 'pierre.martin@college-notredame.fr',
      schoolId: 'school2',
      schoolName: 'Collège Notre-Dame',
      roleId: '2',
      roleName: 'Administrateur Pédagogique',
      roleLevel: 8,
      isActive: true,
      lastLogin: '2024-01-08T09:15:00Z'
    },
    {
      id: '3',
      firstName: 'Sophie',
      lastName: 'Bernard',
      email: 'sophie.bernard@lycee-victorhugo.fr',
      schoolId: 'school3',
      schoolName: 'Lycée Victor Hugo',
      roleId: '3',
      roleName: 'Secrétaire',
      roleLevel: 5,
      isActive: false,
      lastLogin: '2024-01-05T16:45:00Z'
    }
  ]);

  const [selectedUsers, setSelectedUsers] = useState<Set<string>>(new Set());
  const [bulkAction, setBulkAction] = useState<string>('');

  const toggleUserSelection = (userId: string) => {
    const newSelected = new Set(selectedUsers);
    if (newSelected.has(userId)) {
      newSelected.delete(userId);
    } else {
      newSelected.add(userId);
    }
    setSelectedUsers(newSelected);
  };

  const selectAllUsers = () => {
    if (selectedUsers.size === users.length) {
      setSelectedUsers(new Set());
    } else {
      setSelectedUsers(new Set(users.map(u => u.id)));
    }
  };

  const executeBulkAction = () => {
    if (bulkAction && selectedUsers.size > 0) {
      console.log(`Exécution de l'action ${bulkAction} sur ${selectedUsers.size} utilisateurs`);
      // TODO: Implémenter les actions en lot
      setSelectedUsers(new Set());
      setBulkAction('');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          Gestion des Utilisateurs
        </h2>
        <SuperAdminButton>
          <Plus className="w-5 h-5 mr-2" />
          Nouvel Utilisateur
        </SuperAdminButton>
      </div>

      {/* Actions en lot */}
      {selectedUsers.size > 0 && (
        <SuperAdminCard>
          <div className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-300">
                {selectedUsers.size} utilisateur(s) sélectionné(s)
              </span>
              <div className="flex items-center space-x-3">
                <select
                  value={bulkAction}
                  onChange={(e) => setBulkAction(e.target.value)}
                  className="px-3 py-1 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                >
                  <option value="">Choisir une action</option>
                  <option value="activate">Activer</option>
                  <option value="deactivate">Désactiver</option>
                  <option value="change-role">Changer de rôle</option>
                  <option value="delete">Supprimer</option>
                </select>
                <SuperAdminButton 
                  size="sm" 
                  onClick={executeBulkAction}
                  disabled={!bulkAction}
                >
                  Exécuter
                </SuperAdminButton>
              </div>
            </div>
          </div>
        </SuperAdminCard>
      )}

      {/* Liste des utilisateurs */}
      <SuperAdminCard>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-800">
              <tr>
                <th className="px-4 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={selectedUsers.size === users.length}
                    onChange={selectAllUsers}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Utilisateur
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  École
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Rôle
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Dernière connexion
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                  <td className="px-4 py-4">
                    <input
                      type="checkbox"
                      checked={selectedUsers.has(user.id)}
                      onChange={() => toggleUserSelection(user.id)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-8 w-8">
                        <div className="h-8 w-8 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center">
                          <span className="text-sm font-medium text-blue-600">
                            {user.firstName[0]}{user.lastName[0]}
                          </span>
                        </div>
                      </div>
                      <div className="ml-3">
                        <div className="text-sm font-medium text-gray-900 dark:text-white">
                          {user.firstName} {user.lastName}
                        </div>
                        <div className="text-sm text-gray-500">{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-900 dark:text-white">
                    {user.schoolName}
                  </td>
                  <td className="px-4 py-4">
                    <SuperAdminBadge variant={user.roleLevel >= 8 ? 'error' : user.roleLevel >= 5 ? 'warning' : 'success'}>
                      {user.roleName}
                    </SuperAdminBadge>
                  </td>
                  <td className="px-4 py-4">
                    <SuperAdminBadge variant={user.isActive ? 'success' : 'error'}>
                      {user.isActive ? 'Actif' : 'Inactif'}
                    </SuperAdminBadge>
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-500">
                    {user.lastLogin ? new Date(user.lastLogin).toLocaleDateString('fr-FR') : 'Jamais'}
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center space-x-2">
                      <SuperAdminButton variant="outline" size="sm">
                        <Edit3 className="w-5 h-5" />
                      </SuperAdminButton>
                      <SuperAdminButton variant="outline" size="sm">
                        <Trash2 className="w-5 h-5" />
                      </SuperAdminButton>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SuperAdminCard>
    </div>
  );
};

const AdminsPermissions: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'roles' | 'permissions' | 'users'>('roles');
  const [selectedSchool, setSelectedSchool] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
            <Shield className="w-8 h-8 mr-3 text-blue-600" />
            Permissions des Administrateurs
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mt-1">
            Gestion des rôles, permissions et accès des administrateurs d'école
          </p>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="border-b border-gray-200 dark:border-gray-700">
        <nav className="-mb-px flex space-x-8">
          {[
            { key: 'roles', label: 'Rôles', icon: UserCheck },
            { key: 'permissions', label: 'Permissions', icon: Shield },
            { key: 'users', label: 'Utilisateurs', icon: Users }
          ].map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key as 'roles' | 'permissions' | 'users')}
              className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center ${
                activeTab === key
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <Icon className="w-5 h-5 mr-2" />
              {label}
            </button>
          ))}
        </nav>
      </div>

      {/* Filters */}
      <SuperAdminCard>
        <div className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">
              Filtres et Recherche
            </h3>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center text-sm text-gray-600 hover:text-gray-900"
            >
              <Filter className="w-5 h-5 mr-1" />
              {showFilters ? 'Masquer' : 'Afficher'} les filtres
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <SuperAdminInput
              placeholder="Rechercher..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              icon={<Search className="w-5 h-5" />}
            />
            
            <select
              value={selectedSchool}
              onChange={(e) => setSelectedSchool(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            >
              <option value="all">Toutes les écoles</option>
              <option value="school1">École Primaire Saint-Joseph</option>
              <option value="school2">Collège Notre-Dame</option>
              <option value="school3">Lycée Victor Hugo</option>
            </select>
            
            {showFilters && (
              <select className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                <option value="all">Tous les niveaux</option>
                <option value="high">Niveau élevé (8-10)</option>
                <option value="medium">Niveau moyen (5-7)</option>
                <option value="low">Niveau faible (1-4)</option>
              </select>
            )}
          </div>
        </div>
      </SuperAdminCard>

      {/* Content based on active tab */}
      {activeTab === 'roles' && <RolesManagement />}
      {activeTab === 'permissions' && <PermissionsManagement />}
      {activeTab === 'users' && <UsersManagement />}
    </div>
  );
};

export default AdminsPermissions;
