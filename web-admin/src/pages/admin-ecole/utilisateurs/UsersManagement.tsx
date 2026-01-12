import React, { useState, useMemo } from 'react';
import { 
  Users, 
  UserPlus, 
  Search, 
  Edit, 
  Trash2, 
  Eye, 
  Mail, 
  Phone, 
  Shield, 
  CheckCircle, 
  XCircle, 
  Clock, 
  RefreshCw, 
  Download, 
  Key, 
  Lock, 
  UserCheck, 
  UserX, 
  Calendar, 
  Building2
} from 'lucide-react';
import { useAdminEcoleAuth } from '../../../hooks/admin-ecole/useAdminEcoleAuth';

// ============================================
// TYPES & INTERFACES
// ============================================
interface User {
  id: string;
  lastName: string;
  firstName: string;
  email: string;
  telephone: string;
  role: 'admin' | 'directeur' | 'enseignant' | 'secretaire' | 'comptable' | 'surveillant';
  statut: 'actif' | 'inactif' | 'suspendu' | 'en_attente';
  dernierAcces: string | null;
  dateCreation: string;
  avatar?: string;
  departement?: string;
  permissions: string[];
}

interface UserFormData {
  lastName: string;
  firstName: string;
  email: string;
  telephone: string;
  role: User['role'];
  departement?: string;
}

type ViewMode = 'list' | 'details' | 'add' | 'edit';

// ============================================
// MOCK DATA
// ============================================
const MOCK_USERS: User[] = [
  {
    id: '1',
    lastName: 'Mukendi',
    firstName: 'Jean',
    email: 'jean.mukendi@ecole.cd',
    telephone: '+243 812 345 678',
    role: 'admin',
    statut: 'actif',
    dernierAcces: '2024-01-15T10:30:00',
    dateCreation: '2023-09-01T08:00:00',
    departement: 'Administration',
    permissions: ['all']
  },
  {
    id: '2',
    lastName: 'Kabila',
    firstName: 'Marie',
    email: 'marie.kabila@ecole.cd',
    telephone: '+243 823 456 789',
    role: 'enseignant',
    statut: 'actif',
    dernierAcces: '2024-01-15T09:15:00',
    dateCreation: '2023-09-15T10:00:00',
    departement: 'Sciences',
    permissions: ['students:read', 'grades:write', 'attendance:write']
  },
  {
    id: '3',
    lastName: 'Tshisekedi',
    firstName: 'Paul',
    email: 'paul.tshisekedi@ecole.cd',
    telephone: '+243 834 567 890',
    role: 'secretaire',
    statut: 'inactif',
    dernierAcces: '2024-01-10T16:45:00',
    dateCreation: '2023-10-01T14:00:00',
    departement: 'Secrétariat',
    permissions: ['students:read', 'documents:write']
  },
  {
    id: '4',
    lastName: 'Lumumba',
    firstName: 'Patrick',
    email: 'patrick.lumumba@ecole.cd',
    telephone: '+243 845 678 901',
    role: 'comptable',
    statut: 'actif',
    dernierAcces: '2024-01-15T08:00:00',
    dateCreation: '2023-08-15T09:00:00',
    departement: 'Comptabilité',
    permissions: ['finance:all', 'reports:read']
  },
  {
    id: '5',
    lastName: 'Mobutu',
    firstName: 'Sarah',
    email: 'sarah.mobutu@ecole.cd',
    telephone: '+243 856 789 012',
    role: 'enseignant',
    statut: 'suspendu',
    dernierAcces: '2024-01-05T14:30:00',
    dateCreation: '2023-11-01T11:00:00',
    departement: 'Langues',
    permissions: ['students:read', 'grades:write']
  },
  {
    id: '6',
    lastName: 'Kasavubu',
    firstName: 'Alice',
    email: 'alice.kasavubu@ecole.cd',
    telephone: '+243 867 890 123',
    role: 'directeur',
    statut: 'actif',
    dernierAcces: '2024-01-15T11:00:00',
    dateCreation: '2023-07-01T08:00:00',
    departement: 'Direction',
    permissions: ['all']
  },
  {
    id: '7',
    lastName: 'Kasa-Vubu',
    firstName: 'Michel',
    email: 'michel.kasavubu@ecole.cd',
    telephone: '+243 878 901 234',
    role: 'surveillant',
    statut: 'en_attente',
    dernierAcces: null,
    dateCreation: '2024-01-10T09:00:00',
    departement: 'Surveillance',
    permissions: ['attendance:write', 'discipline:write']
  },
  {
    id: '8',
    lastName: 'Ilunga',
    firstName: 'François',
    email: 'francois.ilunga@ecole.cd',
    telephone: '+243 889 012 345',
    role: 'enseignant',
    statut: 'actif',
    dernierAcces: '2024-01-14T15:20:00',
    dateCreation: '2023-09-20T10:00:00',
    departement: 'Mathématiques',
    permissions: ['students:read', 'grades:write', 'attendance:write']
  }
];

// ============================================
// COMPONENT: UsersManagement
// ============================================
const UsersManagement: React.FC = () => {
  useAdminEcoleAuth();
  
  // State
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [isLoading, setIsLoading] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [userToDelete, setUserToDelete] = useState<User | null>(null);
  
  // Form state - moved to component level to comply with React hooks rules
  const [formData, setFormData] = useState<UserFormData>({
    lastName: '',
    firstName: '',
    email: '',
    telephone: '',
    role: 'enseignant',
    departement: ''
  });

  // Filtered users
  const filteredUsers = useMemo(() => {
    return users.filter(user => {
      const matchesSearch = 
        user.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesRole = filterRole === 'all' || user.role === filterRole;
      const matchesStatus = filterStatus === 'all' || user.statut === filterStatus;
      
      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, searchTerm, filterRole, filterStatus]);

  // Stats
  const stats = useMemo(() => ({
    total: users.length,
    actifs: users.filter(u => u.statut === 'actif').length,
    inactifs: users.filter(u => u.statut === 'inactif').length,
    suspendus: users.filter(u => u.statut === 'suspendu').length,
    enAttente: users.filter(u => u.statut === 'en_attente').length
  }), [users]);

  // ============================================
  // HANDLERS
  // ============================================
  const handleAddUser = () => {
    setSelectedUser(null);
    setFormData({
      lastName: '',
      firstName: '',
      email: '',
      telephone: '',
      role: 'enseignant',
      departement: ''
    });
    setViewMode('add');
  };

  const handleEditUser = (user: User) => {
    setSelectedUser(user);
    setFormData({
      lastName: user.lastName,
      firstName: user.firstName,
      email: user.email,
      telephone: user.telephone,
      role: user.role,
      departement: user.departement || ''
    });
    setViewMode('edit');
  };

  const handleViewUser = (user: User) => {
    setSelectedUser(user);
    setViewMode('details');
  };

  const handleDeleteRequest = (user: User) => {
    setUserToDelete(user);
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = () => {
    if (userToDelete) {
      setUsers(prev => prev.filter(u => u.id !== userToDelete.id));
      setShowDeleteModal(false);
      setUserToDelete(null);
    }
  };

  const handleToggleStatus = (user: User) => {
    const newStatus = user.statut === 'actif' ? 'inactif' : 'actif';
    setUsers(prev => prev.map(u => 
      u.id === user.id ? { ...u, statut: newStatus } : u
    ));
  };

  const handleResetPassword = (user: User) => {
    alert(`📧 Email de réinitialisation envoyé à ${user.email}`);
  };

  const handleFormSubmit = (formData: UserFormData) => {
    if (viewMode === 'add') {
      const newUser: User = {
        id: String(Date.now()),
        ...formData,
        statut: 'en_attente',
        dernierAcces: null,
        dateCreation: new Date().toISOString(),
        permissions: []
      };
      setUsers(prev => [...prev, newUser]);
      alert('✅ Utilisateur créé avec succès!');
    } else if (viewMode === 'edit' && selectedUser) {
      setUsers(prev => prev.map(u => 
        u.id === selectedUser.id ? { ...u, ...formData } : u
      ));
      alert('✅ Utilisateur modifié avec succès!');
    }
    setViewMode('list');
    setSelectedUser(null);
  };

  const handleBackToList = () => {
    setViewMode('list');
    setSelectedUser(null);
  };

  const handleRefresh = async () => {
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setIsLoading(false);
  };

  const handleExport = () => {
    alert('📊 Export des utilisateurs en cours...');
  };

  // ============================================
  // RENDER HELPERS
  // ============================================
  const getStatutBadge = (statut: User['statut']) => {
    const config = {
      actif: { bg: 'bg-success-100 dark:bg-success-900/20', text: 'text-success-700 dark:text-success-400', icon: CheckCircle, label: 'Actif' },
      inactif: { bg: 'bg-gray-100 dark:bg-gray-900/20', text: 'text-gray-700 dark:text-gray-400', icon: XCircle, label: 'Inactif' },
      suspendu: { bg: 'bg-error-100 dark:bg-error-900/20', text: 'text-error-700 dark:text-error-400', icon: Lock, label: 'Suspendu' },
      en_attente: { bg: 'bg-warning-100 dark:bg-warning-900/20', text: 'text-warning-700 dark:text-warning-400', icon: Clock, label: 'En attente' }
    };
    const { bg, text, icon: Icon, label } = config[statut];
    return (
      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-full ${bg} ${text}`}>
        <Icon className="w-3 h-3" />
        {label}
      </span>
    );
  };

  const getRoleBadge = (role: User['role']) => {
    const config = {
      admin: { bg: 'bg-purple-100 dark:bg-purple-900/20', text: 'text-purple-700 dark:text-purple-400', label: 'Admin' },
      directeur: { bg: 'bg-indigo-100 dark:bg-indigo-900/20', text: 'text-indigo-700 dark:text-indigo-400', label: 'Directeur' },
      enseignant: { bg: 'bg-blue-100 dark:bg-blue-900/20', text: 'text-blue-700 dark:text-blue-400', label: 'Enseignant' },
      secretaire: { bg: 'bg-yellow-100 dark:bg-yellow-900/20', text: 'text-yellow-700 dark:text-yellow-400', label: 'Secrétaire' },
      comptable: { bg: 'bg-emerald-100 dark:bg-emerald-900/20', text: 'text-emerald-700 dark:text-emerald-400', label: 'Comptable' },
      surveillant: { bg: 'bg-orange-100 dark:bg-orange-900/20', text: 'text-orange-700 dark:text-orange-400', label: 'Surveillant' }
    };
    const { bg, text, label } = config[role];
    return (
      <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${bg} ${text}`}>
        {label}
      </span>
    );
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'Jamais';
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // ============================================
  // RENDER: User Form
  // ============================================
  const renderUserForm = () => {
    // formData is now managed at component level

    return (
      <div className="space-y-6">
        {/* Header */}
        <div className="bg-surface rounded-2xl p-6 border border-border shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={handleBackToList}
                className="p-2 hover:bg-surface-variant rounded-lg transition-colors"
              >
                ←
              </button>
              <div>
                <h1 className="text-2xl font-bold text-text">
                  {viewMode === 'add' ? 'Nouvel Utilisateur' : 'Modifier Utilisateur'}
                </h1>
                <p className="text-text-muted mt-1">
                  {viewMode === 'add' ? 'Créer un nouveau compte utilisateur' : `Modification de ${selectedUser?.firstName} ${selectedUser?.lastName}`}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="bg-surface rounded-2xl p-6 border border-border shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Nom */}
            <div>
              <label className="block text-sm font-medium text-text mb-2">Nom</label>
              <input
                type="text"
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg border border-border bg-surface text-text focus:ring-2 focus:ring-primary focus:border-primary"
                placeholder="Entrez le nom"
              />
            </div>

            {/* Prénom */}
            <div>
              <label className="block text-sm font-medium text-text mb-2">Prénom</label>
              <input
                type="text"
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg border border-border bg-surface text-text focus:ring-2 focus:ring-primary focus:border-primary"
                placeholder="Entrez le prénom"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-text mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pl-11 pr-4 py-2.5 rounded-lg border border-border bg-surface text-text focus:ring-2 focus:ring-primary focus:border-primary"
                  placeholder="email@ecole.cd"
                />
              </div>
            </div>

            {/* Téléphone */}
            <div>
              <label className="block text-sm font-medium text-text mb-2">Téléphone</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
                <input
                  type="tel"
                  value={formData.telephone}
                  onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
                  className="w-full pl-11 pr-4 py-2.5 rounded-lg border border-border bg-surface text-text focus:ring-2 focus:ring-primary focus:border-primary"
                  placeholder="+243 XXX XXX XXX"
                />
              </div>
            </div>

            {/* Rôle */}
            <div>
              <label className="block text-sm font-medium text-text mb-2">Rôle</label>
              <select
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value as User['role'] })}
                className="w-full px-4 py-2.5 rounded-lg border border-border bg-surface text-text focus:ring-2 focus:ring-primary focus:border-primary"
              >
                <option value="enseignant">Enseignant</option>
                <option value="secretaire">Secrétaire</option>
                <option value="comptable">Comptable</option>
                <option value="surveillant">Surveillant</option>
                <option value="directeur">Directeur</option>
                <option value="admin">Administrateur</option>
              </select>
            </div>

            {/* Département */}
            <div>
              <label className="block text-sm font-medium text-text mb-2">Département</label>
              <div className="relative">
                <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
                <input
                  type="text"
                  value={formData.departement}
                  onChange={(e) => setFormData({ ...formData, departement: e.target.value })}
                  className="w-full pl-11 pr-4 py-2.5 rounded-lg border border-border bg-surface text-text focus:ring-2 focus:ring-primary focus:border-primary"
                  placeholder="Ex: Sciences, Administration..."
                />
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-border">
            <button
              onClick={handleBackToList}
              className="px-6 py-2.5 rounded-lg border border-border text-text hover:bg-surface-variant transition-colors"
            >
              Annuler
            </button>
            <button
              onClick={() => handleFormSubmit(formData)}
              className="px-6 py-2.5 rounded-lg bg-primary text-white hover:bg-primary-600 transition-colors flex items-center gap-2"
            >
              <UserCheck className="w-4 h-4" />
              {viewMode === 'add' ? 'Créer l\'utilisateur' : 'Enregistrer les modifications'}
            </button>
          </div>
        </div>
      </div>
    );
  };

  // ============================================
  // RENDER: User Details
  // ============================================
  const renderUserDetails = () => {
    if (!selectedUser) return null;

    return (
      <div className="space-y-6">
        {/* Header */}
        <div className="bg-surface rounded-2xl p-6 border border-border shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={handleBackToList}
                className="p-2 hover:bg-surface-variant rounded-lg transition-colors"
              >
                ←
              </button>
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-600 rounded-full flex items-center justify-center text-white text-xl font-bold">
                  {selectedUser.firstName[0]}{selectedUser.lastName[0]}
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-text">
                    {selectedUser.firstName} {selectedUser.lastName}
                  </h1>
                  <div className="flex items-center gap-3 mt-1">
                    {getRoleBadge(selectedUser.role)}
                    {getStatutBadge(selectedUser.statut)}
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleEditUser(selectedUser)}
                className="px-4 py-2 rounded-lg bg-primary text-white hover:bg-primary-600 transition-colors flex items-center gap-2"
              >
                <Edit className="w-4 h-4" />
                Modifier
              </button>
            </div>
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Informations personnelles */}
          <div className="bg-surface rounded-2xl p-6 border border-border shadow-sm">
            <h3 className="text-lg font-semibold text-text mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" />
              Informations personnelles
            </h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-text-muted" />
                <div>
                  <p className="text-sm text-text-muted">Email</p>
                  <p className="text-text font-medium">{selectedUser.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-text-muted" />
                <div>
                  <p className="text-sm text-text-muted">Téléphone</p>
                  <p className="text-text font-medium">{selectedUser.telephone}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Building2 className="w-5 h-5 text-text-muted" />
                <div>
                  <p className="text-sm text-text-muted">Département</p>
                  <p className="text-text font-medium">{selectedUser.departement || 'Non assigné'}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Activité */}
          <div className="bg-surface rounded-2xl p-6 border border-border shadow-sm">
            <h3 className="text-lg font-semibold text-text mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              Activité
            </h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-text-muted" />
                <div>
                  <p className="text-sm text-text-muted">Date de création</p>
                  <p className="text-text font-medium">{formatDate(selectedUser.dateCreation)}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-text-muted" />
                <div>
                  <p className="text-sm text-text-muted">Dernier accès</p>
                  <p className="text-text font-medium">{formatDate(selectedUser.dernierAcces)}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Permissions */}
          <div className="bg-surface rounded-2xl p-6 border border-border shadow-sm lg:col-span-2">
            <h3 className="text-lg font-semibold text-text mb-4 flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              Permissions
            </h3>
            <div className="flex flex-wrap gap-2">
              {selectedUser.permissions.map((perm, idx) => (
                <span key={idx} className="px-3 py-1.5 bg-surface-variant rounded-lg text-sm text-text">
                  {perm}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Actions rapides */}
        <div className="bg-surface rounded-2xl p-6 border border-border shadow-sm">
          <h3 className="text-lg font-semibold text-text mb-4">Actions rapides</h3>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => handleResetPassword(selectedUser)}
              className="px-4 py-2.5 rounded-lg border border-border hover:bg-surface-variant transition-colors flex items-center gap-2"
            >
              <Key className="w-4 h-4" />
              Réinitialiser le mot de passe
            </button>
            <button
              onClick={() => handleToggleStatus(selectedUser)}
              className={`px-4 py-2.5 rounded-lg border transition-colors flex items-center gap-2 ${
                selectedUser.statut === 'actif' 
                  ? 'border-error text-error hover:bg-error-50' 
                  : 'border-success text-success hover:bg-success-50'
              }`}
            >
              {selectedUser.statut === 'actif' ? (
                <>
                  <UserX className="w-4 h-4" />
                  Désactiver le compte
                </>
              ) : (
                <>
                  <UserCheck className="w-4 h-4" />
                  Activer le compte
                </>
              )}
            </button>
            <button
              onClick={() => handleDeleteRequest(selectedUser)}
              className="px-4 py-2.5 rounded-lg border border-error text-error hover:bg-error-50 transition-colors flex items-center gap-2"
            >
              <Trash2 className="w-4 h-4" />
              Supprimer l'utilisateur
            </button>
          </div>
        </div>
      </div>
    );
  };

  // ============================================
  // RENDER: Users List
  // ============================================
  const renderUsersList = () => (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-primary-600 rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center">
              <Users className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Gestion des Utilisateurs</h1>
              <p className="text-white/80 mt-1">
                Gérez les comptes utilisateurs de votre établissement
              </p>
            </div>
          </div>
          <button
            onClick={handleAddUser}
            className="px-5 py-2.5 bg-white text-primary rounded-xl font-medium hover:bg-white/90 transition-colors flex items-center gap-2"
          >
            <UserPlus className="w-5 h-5" />
            Nouvel utilisateur
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-surface rounded-xl p-4 border border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-text">{stats.total}</p>
              <p className="text-sm text-text-muted">Total</p>
            </div>
          </div>
        </div>
        <div className="bg-surface rounded-xl p-4 border border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-success-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-success" />
            </div>
            <div>
              <p className="text-2xl font-bold text-success">{stats.actifs}</p>
              <p className="text-sm text-text-muted">Actifs</p>
            </div>
          </div>
        </div>
        <div className="bg-surface rounded-xl p-4 border border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
              <XCircle className="w-5 h-5 text-gray-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-500">{stats.inactifs}</p>
              <p className="text-sm text-text-muted">Inactifs</p>
            </div>
          </div>
        </div>
        <div className="bg-surface rounded-xl p-4 border border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-error-100 rounded-lg flex items-center justify-center">
              <Lock className="w-5 h-5 text-error" />
            </div>
            <div>
              <p className="text-2xl font-bold text-error">{stats.suspendus}</p>
              <p className="text-sm text-text-muted">Suspendus</p>
            </div>
          </div>
        </div>
        <div className="bg-surface rounded-xl p-4 border border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-warning-100 rounded-lg flex items-center justify-center">
              <Clock className="w-5 h-5 text-warning" />
            </div>
            <div>
              <p className="text-2xl font-bold text-warning">{stats.enAttente}</p>
              <p className="text-sm text-text-muted">En attente</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-surface rounded-xl p-4 border border-border">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
            <input
              type="text"
              placeholder="Rechercher un utilisateur..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 rounded-lg border border-border bg-surface text-text focus:ring-2 focus:ring-primary focus:border-primary"
            />
          </div>
          
          {/* Role Filter */}
          <select
            value={filterRole}
            onChange={(e) => setFilterRole(e.target.value)}
            className="px-4 py-2.5 rounded-lg border border-border bg-surface text-text focus:ring-2 focus:ring-primary"
          >
            <option value="all">Tous les rôles</option>
            <option value="admin">Admin</option>
            <option value="directeur">Directeur</option>
            <option value="enseignant">Enseignant</option>
            <option value="secretaire">Secrétaire</option>
            <option value="comptable">Comptable</option>
            <option value="surveillant">Surveillant</option>
          </select>

          {/* Status Filter */}
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2.5 rounded-lg border border-border bg-surface text-text focus:ring-2 focus:ring-primary"
          >
            <option value="all">Tous les statuts</option>
            <option value="actif">Actif</option>
            <option value="inactif">Inactif</option>
            <option value="suspendu">Suspendu</option>
            <option value="en_attente">En attente</option>
          </select>

          {/* Actions */}
          <div className="flex gap-2">
            <button
              onClick={handleRefresh}
              disabled={isLoading}
              className="p-2.5 rounded-lg border border-border hover:bg-surface-variant transition-colors"
            >
              <RefreshCw className={`w-5 h-5 text-text-muted ${isLoading ? 'animate-spin' : ''}`} />
            </button>
            <button
              onClick={handleExport}
              className="p-2.5 rounded-lg border border-border hover:bg-surface-variant transition-colors"
            >
              <Download className="w-5 h-5 text-text-muted" />
            </button>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-surface rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-surface-variant">
                <th className="text-left px-6 py-4 text-sm font-semibold text-text">Utilisateur</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-text">Contact</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-text">Rôle</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-text">Statut</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-text">Dernier accès</th>
                <th className="text-right px-6 py-4 text-sm font-semibold text-text">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-surface-variant/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                        {user.firstName[0]}{user.lastName[0]}
                      </div>
                      <div>
                        <p className="font-medium text-text">{user.firstName} {user.lastName}</p>
                        <p className="text-sm text-text-muted">{user.departement || 'Non assigné'}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <p className="text-sm text-text">{user.email}</p>
                      <p className="text-sm text-text-muted">{user.telephone}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {getRoleBadge(user.role)}
                  </td>
                  <td className="px-6 py-4">
                    {getStatutBadge(user.statut)}
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-text-muted">
                      {formatDate(user.dernierAcces)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleViewUser(user)}
                        className="p-2 rounded-lg hover:bg-primary-100 text-primary transition-colors"
                        title="Voir détails"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleEditUser(user)}
                        className="p-2 rounded-lg hover:bg-warning-100 text-warning transition-colors"
                        title="Modifier"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteRequest(user)}
                        className="p-2 rounded-lg hover:bg-error-100 text-error transition-colors"
                        title="Supprimer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredUsers.length === 0 && (
          <div className="p-12 text-center">
            <Users className="w-12 h-12 text-text-muted mx-auto mb-4" />
            <p className="text-text-muted">Aucun utilisateur trouvé</p>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && userToDelete && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-surface rounded-2xl p-6 max-w-md w-full mx-4 shadow-xl">
            <h3 className="text-lg font-semibold text-text mb-2">Confirmer la suppression</h3>
            <p className="text-text-muted mb-6">
              Êtes-vous sûr de vouloir supprimer l'utilisateur <strong>{userToDelete.firstName} {userToDelete.lastName}</strong> ? 
              Cette action est irréversible.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 rounded-lg border border-border hover:bg-surface-variant transition-colors"
              >
                Annuler
              </button>
              <button
                onClick={handleConfirmDelete}
                className="px-4 py-2 rounded-lg bg-error text-white hover:bg-error-600 transition-colors"
              >
                Supprimer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  // ============================================
  // MAIN RENDER
  // ============================================
  if (viewMode === 'add' || viewMode === 'edit') {
    return renderUserForm();
  }

  if (viewMode === 'details' && selectedUser) {
    return renderUserDetails();
  }

  return renderUsersList();
};

export default UsersManagement;
