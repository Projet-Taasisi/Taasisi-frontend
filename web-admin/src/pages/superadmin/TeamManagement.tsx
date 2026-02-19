/**
 * 👥 TEAM MANAGEMENT - Gestion de l'équipe SuperAdmin
 * 
 * Version Premium - Alignée sur le Backend SuperAdmin
 */

import React, { useState, useEffect } from 'react';
import { 
  Users, 
  UserPlus, 
  Shield,
  Trash2,
  CheckCircle,
  XCircle,
  Loader2,
  AlertTriangle,
  Copy,
  Eye,
  EyeOff,
  Mail,
  Phone,
  Calendar,
  MoreVertical,
  Activity,
  Lock,
  Key
} from 'lucide-react';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import {
  SuperAdminCard,
  SuperAdminButton,
  SuperAdminStats
} from '../../components/ui/superadmin';

import { 
  TeamService,
  type TeamMember, 
  type TeamMemberCreate,
  type TeamListResponse,
  type TeamCreateResponse
} from '../../services/EcoleService';
import { useSuperAdminPermissions } from '../../hooks/useSuperAdminPermissions';
import { useNotifications } from '../../hooks/useNotifications';
import type { SuperAdminLevel } from '../../types/superadmin';

// =============================================================================
// CONFIGURATION LOCALE
// =============================================================================

const LEVEL_CONFIG: Record<SuperAdminLevel, { label: string; color: string; bgColor: string; icon: any }> = {
  'LEVEL_MASTER': { label: 'Master', color: 'text-red-700', bgColor: 'bg-red-50', icon: Shield },
  'LEVEL_CTO': { label: 'CTO', color: 'text-purple-700', bgColor: 'bg-purple-50', icon: Key },
  'LEVEL_BACKEND': { label: 'Backend', color: 'text-blue-700', bgColor: 'bg-blue-50', icon: Lock },
  'LEVEL_DEVOPS': { label: 'DevOps', color: 'text-emerald-700', bgColor: 'bg-emerald-50', icon: Activity },
  'LEVEL_FRONTEND': { label: 'Frontend', color: 'text-amber-700', bgColor: 'bg-amber-50', icon: Users },
};

const TeamManagement: React.FC = () => {
  const { hasPermission } = useSuperAdminPermissions();
  const { showError, showSuccess } = useNotifications();
  
  const canManageTeam = hasPermission('team_management');
  const canCreateMember = hasPermission('team_create');
  
  // États
  const [membres, setMembres] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [creating, setCreating] = useState(false);
  const [createdPassword, setCreatedPassword] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  
  // Formulaire
  const [form, setForm] = useState<TeamMemberCreate>({
    email: '',
    prenom: '',
    nom: '',
    niveau: 'LEVEL_FRONTEND',
    telephone: '',
    note_interne: '',
  });

  // =============================================================================
  // CHARGEMENT
  // =============================================================================

  const fetchTeam = async () => {
    setLoading(true);
    setError(null);
    try {
      const response: TeamListResponse = await TeamService.getAll();
      setMembres(response.membres);
    } catch (err: any) {
      console.error('Erreur:', err);
      const detail = err.response?.data?.detail;
      const msg = typeof detail === 'string' ? detail : 'Impossible de charger l\'équipe.';
      setError(msg);
      showError(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeam();
  }, []);

  // =============================================================================
  // HANDLERS
  // =============================================================================

  const handleCreate = async () => {
    if (!form.email || !form.prenom || !form.nom) return;
    setCreating(true);
    try {
      const payload = { ...form };
      if (!payload.telephone) delete payload.telephone;
      if (!payload.note_interne) delete payload.note_interne;

      const response: TeamCreateResponse = await TeamService.create(payload);
      setCreatedPassword(response.mot_de_passe_temporaire);
      showSuccess(`Le compte de ${form.prenom} a été créé.`);
      fetchTeam();
    } catch (err: any) {
      const detail = err.response?.data?.detail;
      showError(typeof detail === 'string' ? detail : 'Échec de la création.');
    } finally {
      setCreating(false);
    }
  };

  const handleToggleActive = async (membre: TeamMember) => {
    try {
      await TeamService.update(membre.id, { est_actif: !membre.est_actif });
      showSuccess(`${membre.nom_complet} est désormais ${membre.est_actif ? 'inactif' : 'actif'}.`);
      fetchTeam();
    } catch (err: any) {
      showError('Erreur lors du changement de statut.');
    }
  };

  const handleDelete = async (membre: TeamMember) => {
    if (!window.confirm(`Supprimer définitivement ${membre.nom_complet} ?`)) return;
    try {
      await TeamService.delete(membre.id);
      showSuccess('Membre supprimé.');
      fetchTeam();
    } catch (err: any) {
      showError('Erreur lors de la suppression.');
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    showSuccess('Mot de passe copié !');
  };

  // =============================================================================
  // RENDERING
  // =============================================================================

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-purple-100 text-purple-700 mb-2">
            <Shield className="w-3 h-3 mr-1" /> ADMINISTRATION SYSTÈME
          </div>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight dark:text-white">
            Équipe SuperAdmin
          </h1>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl font-medium">
            Gérez les accès de haut niveau. Seuls les comptes MASTER peuvent créer ou désactiver des membres.
          </p>
        </div>
        
        {canCreateMember && (
          <SuperAdminButton 
            variant="primary" 
            icon={UserPlus}
            onClick={() => {
                setShowCreateModal(true);
                setCreatedPassword(null);
                setForm({ email: '', prenom: '', nom: '', niveau: 'LEVEL_FRONTEND', telephone: '', note_interne: '' });
            }}
            className="!bg-gradient-to-r !from-purple-600 !to-indigo-600 !shadow-lg !shadow-purple-200"
          >
            Nouveau Membre
          </SuperAdminButton>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SuperAdminStats
          title="Effectif Total"
          value={membres.length}
          icon={Users}
          variant="default"
        />
        <SuperAdminStats
          title="Opérationnels"
          value={membres.filter(m => m.est_actif).length}
          icon={CheckCircle}
          variant="success"
        />
        <SuperAdminStats
          title="Répartition Master"
          value={membres.filter(m => m.niveau === 'LEVEL_MASTER').length}
          icon={Shield}
          variant="info"
        />
      </div>

      {/* Team Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {loading ? (
            Array(4).fill(0).map((_, i) => (
                <div key={i} className="h-48 rounded-3xl bg-slate-100 animate-pulse" />
            ))
        ) : membres.length === 0 ? (
            <div className="col-span-full py-20 text-center bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
                <Users className="mx-auto h-12 w-12 text-slate-300 mb-4" />
                <h3 className="text-slate-900 font-bold">Aucun membre d'équipe</h3>
                <p className="text-slate-500 text-sm">Commencez par ajouter votre premier collaborateur.</p>
            </div>
        ) : membres.map((membre) => {
            const config = LEVEL_CONFIG[membre.niveau] || LEVEL_CONFIG['LEVEL_FRONTEND'];
            const RoleIcon = config.icon;

            return (
                <div key={membre.id} className="group relative bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/60 dark:border-slate-800 p-6 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 dark:hover:shadow-none transition-all duration-300">
                    <div className="flex items-start justify-between mb-4">
                        <div className="relative">
                            <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xl font-black shadow-lg shadow-indigo-100">
                                {membre.prenom.charAt(0)}{membre.nom.charAt(0)}
                            </div>
                            <div className={`absolute -bottom-1 -right-1 h-5 w-5 rounded-full border-2 border-white dark:border-slate-900 ${membre.est_actif ? 'bg-emerald-500' : 'bg-slate-300'}`} />
                        </div>
                        
                        {(canManageTeam) && (
                            <DropdownMenu.Root>
                                <DropdownMenu.Trigger asChild>
                                    <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-colors">
                                        <MoreVertical className="w-5 h-5" />
                                    </button>
                                </DropdownMenu.Trigger>
                                <DropdownMenu.Content className="z-50 min-w-[160px] bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-100 dark:border-slate-700 p-1 animate-in fade-in zoom-in-95 duration-100">
                                    <DropdownMenu.Item 
                                        onClick={() => handleToggleActive(membre)}
                                        className="flex items-center px-3 py-2 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg cursor-pointer outline-none"
                                    >
                                        {membre.est_actif ? <XCircle className="w-4 h-4 mr-2 text-amber-500" /> : <CheckCircle className="w-4 h-4 mr-2 text-emerald-500" />}
                                        {membre.est_actif ? 'Désactiver' : 'Activer'}
                                    </DropdownMenu.Item>
                                    <DropdownMenu.Separator className="h-px bg-slate-100 dark:bg-slate-700 my-1" />
                                    <DropdownMenu.Item 
                                        onClick={() => handleDelete(membre)}
                                        className="flex items-center px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg cursor-pointer outline-none"
                                    >
                                        <Trash2 className="w-4 h-4 mr-2" />
                                        Supprimer
                                    </DropdownMenu.Item>
                                </DropdownMenu.Content>
                            </DropdownMenu.Root>
                        )}
                    </div>

                    <div className="space-y-4">
                        <div>
                            <h3 className="text-lg font-black text-slate-900 dark:text-white leading-tight">
                                {membre.nom_complet}
                            </h3>
                            <div className="flex items-center mt-1 space-x-2">
                                <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-widest ${config.bgColor} ${config.color}`}>
                                    <RoleIcon className="w-3 h-3 mr-1" />
                                    {config.label}
                                </span>
                            </div>
                        </div>

                        <div className="space-y-2 text-sm font-medium text-slate-500 dark:text-slate-400">
                            <div className="flex items-center">
                                <Mail className="w-4 h-4 mr-2 opacity-50" />
                                <span className="truncate">{membre.email}</span>
                            </div>
                            {membre.telephone && (
                                <div className="flex items-center">
                                    <Phone className="w-4 h-4 mr-2 opacity-50" />
                                    {membre.telephone}
                                </div>
                            )}
                            <div className="flex items-center">
                                <Calendar className="w-4 h-4 mr-2 opacity-50" />
                                Rejoint le {new Date(membre.cree_le).toLocaleDateString()}
                            </div>
                        </div>
                    </div>
                </div>
            );
        })}
      </div>

      {/* Modal Création */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300" onClick={() => !creating && setShowCreateModal(false)} />
            
            <div className="relative bg-white dark:bg-slate-900 rounded-[32px] shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-8 duration-300">
                {createdPassword ? (
                    <div className="p-8 text-center space-y-6">
                        <div className="mx-auto w-20 h-20 bg-emerald-100 rounded-3xl flex items-center justify-center">
                            <CheckCircle className="w-10 h-10 text-emerald-600" />
                        </div>
                        <div className="space-y-2">
                            <h2 className="text-2xl font-black text-slate-900">Accès créé !</h2>
                            <p className="text-slate-500 font-medium px-8">
                                Voici le mot de passe temporaire pour <strong>{form.prenom}</strong>. 
                                Ce secret ne sera affiché qu'une seule fois.
                            </p>
                        </div>
                        
                        <div className="relative group bg-slate-50 p-6 rounded-3xl border-2 border-dashed border-slate-200">
                            <div className="flex items-center justify-center gap-4">
                                <code className="text-2xl font-black tracking-widest text-slate-800">
                                    {showPassword ? createdPassword : '●●●●●●●●'}
                                </code>
                                <div className="flex gap-2">
                                    <button onClick={() => setShowPassword(!showPassword)} className="p-2 hover:bg-slate-200 rounded-xl transition-colors">
                                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                    </button>
                                    <button onClick={() => copyToClipboard(createdPassword)} className="p-2 hover:bg-slate-200 rounded-xl transition-colors">
                                        <Copy className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        </div>

                        <SuperAdminButton variant="primary" onClick={() => setShowCreateModal(false)} className="w-full">
                            Terminer
                        </SuperAdminButton>
                    </div>
                ) : (
                    <div className="p-8">
                        <div className="flex justify-between items-center mb-8">
                            <h2 className="text-2xl font-black text-slate-900 flex items-center">
                                <div className="p-2 bg-purple-100 rounded-xl mr-3">
                                    <UserPlus className="w-6 h-6 text-purple-600" />
                                </div>
                                Nouveau Membre
                            </h2>
                            <button onClick={() => setShowCreateModal(false)} className="text-slate-400 hover:text-slate-600">
                                <XCircle className="w-6 h-6" />
                            </button>
                        </div>

                        <div className="space-y-5">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-slate-500 uppercase ml-1">Prénom</label>
                                    <input 
                                        type="text"
                                        className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-4 py-3 text-sm focus:ring-2 focus:ring-purple-500 outline-none transition-all"
                                        value={form.prenom}
                                        onChange={(e) => setForm({...form, prenom: e.target.value})}
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-slate-500 uppercase ml-1">Nom</label>
                                    <input 
                                        type="text"
                                        className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-4 py-3 text-sm focus:ring-2 focus:ring-purple-500 outline-none transition-all"
                                        value={form.nom}
                                        onChange={(e) => setForm({...form, nom: e.target.value})}
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-slate-500 uppercase ml-1">Email professionnel</label>
                                <input 
                                    type="email"
                                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-4 py-3 text-sm focus:ring-2 focus:ring-purple-500 outline-none transition-all"
                                    value={form.email}
                                    onChange={(e) => setForm({...form, email: e.target.value})}
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-slate-500 uppercase ml-1">Niveau d'accréditation</label>
                                <select 
                                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-4 py-3 text-sm focus:ring-2 focus:ring-purple-500 outline-none transition-all"
                                    value={form.niveau}
                                    onChange={(e) => setForm({...form, niveau: e.target.value as SuperAdminLevel})}
                                >
                                    <option value="LEVEL_FRONTEND">Frontend / Support</option>
                                    <option value="LEVEL_BACKEND">Backend Developer</option>
                                    <option value="LEVEL_DEVOPS">DevOps Engineer</option>
                                    <option value="LEVEL_CTO">Technical Officer (CTO)</option>
                                    <option value="LEVEL_MASTER">Administrator (MASTER)</option>
                                </select>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-slate-500 uppercase ml-1">Notes internes</label>
                                <textarea 
                                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-4 py-3 text-sm focus:ring-2 focus:ring-purple-500 outline-none transition-all resize-none"
                                    rows={2}
                                    value={form.note_interne}
                                    onChange={(e) => setForm({...form, note_interne: e.target.value})}
                                    placeholder="Spécifiez son rôle ou projet..."
                                />
                            </div>

                            <div className="pt-4 flex gap-3">
                                <SuperAdminButton variant="outline" onClick={() => setShowCreateModal(false)} className="flex-1">Annuler</SuperAdminButton>
                                <SuperAdminButton 
                                    variant="primary" 
                                    onClick={handleCreate} 
                                    disabled={creating || !form.email || !form.prenom || !form.nom}
                                    className="flex-1 !bg-purple-600 hover:!bg-purple-700"
                                >
                                    {creating ? <Loader2 className="animate-spin" /> : 'Créer l\'accès'}
                                </SuperAdminButton>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
      )}
    </div>
  );
};

export default TeamManagement;
