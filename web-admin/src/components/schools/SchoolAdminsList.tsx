import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  UserCheck, 
  UserX, 
  Mail, 
  Phone, 
  Shield,
  Eye,
  MoreVertical
} from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { Alert, AlertDescription } from '../ui/alert';
import { Textarea } from '../ui/textarea';

interface AdminData {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  role: 'ADMIN_ECOLE' | 'DIRECTEUR_ETUDES' | 'SECRETAIRE' | 'COMPTABLE';
  statut: 'ACTIF' | 'SUSPENDU' | 'INACTIF';
  dateCreation: string;
  derniereConnexion?: string;
  permissions: string[];
  ecoleId: string;
}

interface SchoolAdminsListProps {
  schoolId: string;
  schoolName: string;
  admins: AdminData[];
  onAddAdmin: (adminData: Omit<AdminData, 'id' | 'dateCreation'>) => Promise<void>;
  onEditAdmin: (id: string, adminData: Partial<AdminData>) => Promise<void>;
  onDeleteAdmin: (id: string) => Promise<void>;
  onToggleStatus: (id: string, newStatus: 'ACTIF' | 'SUSPENDU' | 'INACTIF') => Promise<void>;
  onResetPassword: (id: string) => Promise<void>;
}

const SchoolAdminsList: React.FC<SchoolAdminsListProps> = ({
  schoolId,
  schoolName,
  admins,
  onAddAdmin,
  onEditAdmin,
  onDeleteAdmin,
  onToggleStatus,
  onResetPassword
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedAdmin, setSelectedAdmin] = useState<AdminData | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    role: 'SECRETAIRE' as AdminData['role'],
    statut: 'ACTIF' as AdminData['statut'],
    permissions: [] as string[]
  });

  const roles = [
    { value: 'ADMIN_ECOLE', label: 'Administrateur École', color: 'bg-red-100 text-red-800' },
    { value: 'DIRECTEUR_ETUDES', label: 'Directeur des Études', color: 'bg-purple-100 text-purple-800' },
    { value: 'SECRETAIRE', label: 'Secrétaire', color: 'bg-blue-100 text-blue-800' },
    { value: 'COMPTABLE', label: 'Comptable', color: 'bg-green-100 text-green-800' }
  ];

  const permissions = [
    'GESTION_ELEVES',
    'GESTION_ENSEIGNANTS',
    'GESTION_NOTES',
    'GESTION_PRESENCE',
    'GESTION_FINANCES',
    'GESTION_RAPPORTS',
    'GESTION_COMMUNICATIONS',
    'GESTION_PARAMETRES'
  ];

  const filteredAdmins = admins.filter(admin => {
    const matchesSearch = 
      admin.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      admin.prenom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      admin.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesRole = roleFilter === 'all' || admin.role === roleFilter;
    const matchesStatus = statusFilter === 'all' || admin.statut === statusFilter;
    
    return matchesSearch && matchesRole && matchesStatus;
  });

  const getRoleInfo = (role: string) => {
    return roles.find(r => r.value === role) || roles[0];
  };

  const getStatusColor = (statut: string) => {
    switch (statut) {
      case 'ACTIF': return 'bg-green-100 text-green-800';
      case 'SUSPENDU': return 'bg-yellow-100 text-yellow-800';
      case 'INACTIF': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const resetForm = () => {
    setFormData({
      nom: '',
      prenom: '',
      email: '',
      telephone: '',
      role: 'SECRETAIRE',
      statut: 'ACTIF',
      permissions: []
    });
  };

  const handleAdd = async () => {
    setIsSubmitting(true);
    try {
      await onAddAdmin({
        ...formData,
        ecoleId: schoolId
      });
      setShowAddDialog(false);
      resetForm();
    } catch (error) {
      console.error('Erreur lors de l\'ajout:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = async () => {
    if (!selectedAdmin) return;
    
    setIsSubmitting(true);
    try {
      await onEditAdmin(selectedAdmin.id, formData);
      setShowEditDialog(false);
      setSelectedAdmin(null);
      resetForm();
    } catch (error) {
      console.error('Erreur lors de la modification:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!selectedAdmin) return;
    
    setIsSubmitting(true);
    try {
      await onDeleteAdmin(selectedAdmin.id);
      setShowDeleteDialog(false);
      setSelectedAdmin(null);
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const openEditDialog = (admin: AdminData) => {
    setSelectedAdmin(admin);
    setFormData({
      nom: admin.nom,
      prenom: admin.prenom,
      email: admin.email,
      telephone: admin.telephone,
      role: admin.role,
      statut: admin.statut,
      permissions: admin.permissions
    });
    setShowEditDialog(true);
  };

  const openDeleteDialog = (admin: AdminData) => {
    setSelectedAdmin(admin);
    setShowDeleteDialog(true);
  };

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-edu-gray-900">
            Administrateurs - {schoolName}
          </h3>
          <p className="text-sm text-edu-gray-600">
            {filteredAdmins.length} administrateur(s) trouvé(s)
          </p>
        </div>
        <Button
          onClick={() => {
            resetForm();
            setShowAddDialog(true);
          }}
          className="flex items-center space-x-2 bg-edu-primary-600 hover:bg-edu-primary-700"
        >
          <Plus className="h-4 w-4" />
          <span>Ajouter un administrateur</span>
        </Button>
      </div>

      {/* Filtres */}
      <Card>
        <CardContent className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-edu-gray-400" />
              <Input
                placeholder="Rechercher un administrateur..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            <Select value={roleFilter} onValueChange={setRoleFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filtrer par rôle" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les rôles</SelectItem>
                {roles.map((role) => (
                  <SelectItem key={role.value} value={role.value}>
                    {role.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filtrer par statut" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les statuts</SelectItem>
                <SelectItem value="ACTIF">Actif</SelectItem>
                <SelectItem value="SUSPENDU">Suspendu</SelectItem>
                <SelectItem value="INACTIF">Inactif</SelectItem>
              </SelectContent>
            </Select>

            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                onClick={() => {
                  setSearchTerm('');
                  setRoleFilter('all');
                  setStatusFilter('all');
                }}
                className="flex-1"
              >
                Effacer les filtres
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Liste des administrateurs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredAdmins.map((admin) => (
          <Card key={admin.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-edu-primary-100 rounded-full flex items-center justify-center">
                    <Shield className="h-5 w-5 text-edu-primary-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-edu-gray-900">
                      {admin.prenom} {admin.nom}
                    </h4>
                    <p className="text-sm text-edu-gray-600">{admin.email}</p>
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => openEditDialog(admin)}>
                      <Edit className="h-4 w-4 mr-2" />
                      Modifier
                    </DropdownMenuItem>
                    <DropdownMenuItem 
                      onClick={() => onResetPassword(admin.id)}
                      className="text-blue-600"
                    >
                      <Shield className="h-4 w-4 mr-2" />
                      Réinitialiser mot de passe
                    </DropdownMenuItem>
                    <DropdownMenuItem 
                      onClick={() => onToggleStatus(
                        admin.id, 
                        admin.statut === 'ACTIF' ? 'SUSPENDU' : 'ACTIF'
                      )}
                      className={admin.statut === 'ACTIF' ? 'text-yellow-600' : 'text-green-600'}
                    >
                      {admin.statut === 'ACTIF' ? (
                        <>
                          <UserX className="h-4 w-4 mr-2" />
                          Suspendre
                        </>
                      ) : (
                        <>
                          <UserCheck className="h-4 w-4 mr-2" />
                          Activer
                        </>
                      )}
                    </DropdownMenuItem>
                    <DropdownMenuItem 
                      onClick={() => openDeleteDialog(admin)}
                      className="text-red-600"
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Supprimer
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <Badge className={getRoleInfo(admin.role).color}>
                  {getRoleInfo(admin.role).label}
                </Badge>
                <Badge className={getStatusColor(admin.statut)}>
                  {admin.statut}
                </Badge>
              </div>

              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-sm text-edu-gray-600">
                  <Phone className="h-4 w-4" />
                  <span>{admin.telephone}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-edu-gray-600">
                  <Mail className="h-4 w-4" />
                  <span>{admin.email}</span>
                </div>
              </div>

              <div className="pt-2 border-t">
                <p className="text-xs text-edu-gray-500">
                  Créé le: {new Date(admin.dateCreation).toLocaleDateString('fr-FR')}
                </p>
                {admin.derniereConnexion && (
                  <p className="text-xs text-edu-gray-500">
                    Dernière connexion: {new Date(admin.derniereConnexion).toLocaleDateString('fr-FR')}
                  </p>
                )}
              </div>

              <div className="space-y-1">
                <p className="text-xs font-medium text-edu-gray-700">Permissions:</p>
                <div className="flex flex-wrap gap-1">
                  {admin.permissions.slice(0, 3).map((permission, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {permission.replace('GESTION_', '')}
                    </Badge>
                  ))}
                  {admin.permissions.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{admin.permissions.length - 3}
                    </Badge>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredAdmins.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <Shield className="h-12 w-12 text-edu-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-edu-gray-900 mb-2">
              Aucun administrateur trouvé
            </h3>
            <p className="text-edu-gray-600 mb-4">
              Aucun administrateur ne correspond aux critères de recherche.
            </p>
            <Button
              onClick={() => {
                setSearchTerm('');
                setRoleFilter('all');
                setStatusFilter('all');
              }}
              variant="outline"
            >
              Effacer les filtres
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Dialog d'ajout */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Ajouter un Administrateur</DialogTitle>
            <DialogDescription>
              Créer un nouveau compte administrateur pour {schoolName}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Prénom *</label>
                <Input
                  value={formData.prenom}
                  onChange={(e) => setFormData(prev => ({ ...prev, prenom: e.target.value }))}
                  placeholder="Prénom"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Nom *</label>
                <Input
                  value={formData.nom}
                  onChange={(e) => setFormData(prev => ({ ...prev, nom: e.target.value }))}
                  placeholder="Nom de famille"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Email *</label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  placeholder="email@ecole.cd"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Téléphone *</label>
                <Input
                  value={formData.telephone}
                  onChange={(e) => setFormData(prev => ({ ...prev, telephone: e.target.value }))}
                  placeholder="+243 xxx xxx xxx"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Rôle *</label>
                <Select 
                  value={formData.role} 
                  onValueChange={(value: AdminData['role']) => 
                    setFormData(prev => ({ ...prev, role: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {roles.map((role) => (
                      <SelectItem key={role.value} value={role.value}>
                        {role.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Statut</label>
                <Select 
                  value={formData.statut} 
                  onValueChange={(value: AdminData['statut']) => 
                    setFormData(prev => ({ ...prev, statut: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ACTIF">Actif</SelectItem>
                    <SelectItem value="SUSPENDU">Suspendu</SelectItem>
                    <SelectItem value="INACTIF">Inactif</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Permissions</label>
              <div className="grid grid-cols-2 gap-2">
                {permissions.map((permission) => (
                  <label key={permission} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={formData.permissions.includes(permission)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFormData(prev => ({
                            ...prev,
                            permissions: [...prev.permissions, permission]
                          }));
                        } else {
                          setFormData(prev => ({
                            ...prev,
                            permissions: prev.permissions.filter(p => p !== permission)
                          }));
                        }
                      }}
                      className="rounded"
                    />
                    <span className="text-sm">{permission.replace('GESTION_', '')}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end space-x-2 pt-4">
              <Button
                variant="outline"
                onClick={() => setShowAddDialog(false)}
                disabled={isSubmitting}
              >
                Annuler
              </Button>
              <Button
                onClick={handleAdd}
                disabled={isSubmitting}
                className="bg-edu-primary-600 hover:bg-edu-primary-700"
              >
                {isSubmitting ? 'Création...' : 'Créer l\'administrateur'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Dialog de modification */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Modifier l'Administrateur</DialogTitle>
            <DialogDescription>
              Modifier les informations de {selectedAdmin?.prenom} {selectedAdmin?.nom}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            {/* Même formulaire que pour l'ajout */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Prénom *</label>
                <Input
                  value={formData.prenom}
                  onChange={(e) => setFormData(prev => ({ ...prev, prenom: e.target.value }))}
                  placeholder="Prénom"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Nom *</label>
                <Input
                  value={formData.nom}
                  onChange={(e) => setFormData(prev => ({ ...prev, nom: e.target.value }))}
                  placeholder="Nom de famille"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Email *</label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  placeholder="email@ecole.cd"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Téléphone *</label>
                <Input
                  value={formData.telephone}
                  onChange={(e) => setFormData(prev => ({ ...prev, telephone: e.target.value }))}
                  placeholder="+243 xxx xxx xxx"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Rôle *</label>
                <Select 
                  value={formData.role} 
                  onValueChange={(value: AdminData['role']) => 
                    setFormData(prev => ({ ...prev, role: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {roles.map((role) => (
                      <SelectItem key={role.value} value={role.value}>
                        {role.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Statut</label>
                <Select 
                  value={formData.statut} 
                  onValueChange={(value: AdminData['statut']) => 
                    setFormData(prev => ({ ...prev, statut: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ACTIF">Actif</SelectItem>
                    <SelectItem value="SUSPENDU">Suspendu</SelectItem>
                    <SelectItem value="INACTIF">Inactif</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Permissions</label>
              <div className="grid grid-cols-2 gap-2">
                {permissions.map((permission) => (
                  <label key={permission} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={formData.permissions.includes(permission)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFormData(prev => ({
                            ...prev,
                            permissions: [...prev.permissions, permission]
                          }));
                        } else {
                          setFormData(prev => ({
                            ...prev,
                            permissions: prev.permissions.filter(p => p !== permission)
                          }));
                        }
                      }}
                      className="rounded"
                    />
                    <span className="text-sm">{permission.replace('GESTION_', '')}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end space-x-2 pt-4">
              <Button
                variant="outline"
                onClick={() => setShowEditDialog(false)}
                disabled={isSubmitting}
              >
                Annuler
              </Button>
              <Button
                onClick={handleEdit}
                disabled={isSubmitting}
                className="bg-edu-primary-600 hover:bg-edu-primary-700"
              >
                {isSubmitting ? 'Modification...' : 'Modifier'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Dialog de suppression */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Supprimer l'Administrateur</DialogTitle>
            <DialogDescription>
              Êtes-vous sûr de vouloir supprimer {selectedAdmin?.prenom} {selectedAdmin?.nom} ?
            </DialogDescription>
          </DialogHeader>
          <Alert>
            <AlertDescription>
              Cette action est irréversible. L'administrateur perdra définitivement l'accès au système.
            </AlertDescription>
          </Alert>
          <div className="flex items-center justify-end space-x-2 pt-4">
            <Button
              variant="outline"
              onClick={() => setShowDeleteDialog(false)}
              disabled={isSubmitting}
            >
              Annuler
            </Button>
            <Button
              onClick={handleDelete}
              disabled={isSubmitting}
              className="bg-red-600 hover:bg-red-700"
            >
              {isSubmitting ? 'Suppression...' : 'Supprimer'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default SchoolAdminsList;
