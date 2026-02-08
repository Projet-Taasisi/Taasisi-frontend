/**
 * 👥 TEAM MANAGEMENT - Gestion de l'équipe SuperAdmin
 * 
 * Page de gestion de l'équipe avec :
 * - Liste des membres SuperAdmin
 * - Création de nouveaux membres (MASTER only)
 * - Modification des niveaux d'accès
 * - Désactivation de membres
 * 
 * @author Taasisi Team
 * @version 1.0.0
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
  EyeOff
} from 'lucide-react';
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
import type { SuperAdminLevel } from '../../types/superadmin';

// =============================================================================
// CONFIGURATION LOCALE
// =============================================================================

const LEVEL_CONFIG: Record<SuperAdminLevel, { label: string; color: string; bgColor: string }> = {
  'LEVEL_MASTER': { label: 'Master', color: 'text-red-700', bgColor: 'bg-red-100' },
  'LEVEL_CTO': { label: 'CTO', color: 'text-purple-700', bgColor: 'bg-purple-100' },
  'LEVEL_BACKEND': { label: 'Backend', color: 'text-blue-700', bgColor: 'bg-blue-100' },
  'LEVEL_DEVOPS': { label: 'DevOps', color: 'text-green-700', bgColor: 'bg-green-100' },
  'LEVEL_FRONTEND': { label: 'Frontend', color: 'text-amber-700', bgColor: 'bg-amber-100' },
};

const TeamManagement: React.FC = () => {
  // Utilisation des permissions
  const { hasPermission } = useSuperAdminPermissions();
  const canManageTeam = hasPermission('team_management');
  const canCreateMember = hasPermission('team_create');
  const canDeleteMember = hasPermission('team_delete');
  const [membres, setMembres] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [creating, setCreating] = useState(false);
  const [createdPassword, setCreatedPassword] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  
  // Formulaire
  const [form, setForm] = useState<Omit<TeamMemberCreate, 'niveau'> & { niveau: SuperAdminLevel }>({
    email: '',
    prenom: '',
    nom: '',
    niveau: 'LEVEL_FRONTEND',
    telephone: '',
    note_interne: '',
  });

  // Permissions disponibles via hasPermission() - peut être utilisé pour affichage conditionnel dans le futur

  // =============================================================================
  // CHARGEMENT
  // =============================================================================

  const fetchTeam = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response: TeamListResponse = await TeamService.getAll();
      setMembres(response.membres);
    } catch (err: unknown) {
      console.error('Erreur chargement équipe:', err);
      
      let message = 'Erreur lors du chargement de l\'équipe.';
      const axiosError = err as { response?: { data?: { detail?: string } } };
      if (axiosError.response?.data?.detail) {
        const detail = axiosError.response.data.detail;
        message = typeof detail === 'string' ? detail : 'Erreur de validation des données.';
      }
      setError(message);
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

  const handleFormChange = <K extends keyof TeamMemberCreate>(key: K, value: TeamMemberCreate[K]) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const handleCreate = async () => {
    if (!form.email || !form.prenom || !form.nom) {
      return;
    }

    setCreating(true);
    setError(null);

    // Nettoyer les données (enlever le téléphone s'il est vide pour éviter l'erreur de validation regex)
    const payload = { ...form };
    if (!payload.telephone) delete payload.telephone;
    if (!payload.note_interne) delete payload.note_interne;

    try {
      const response: TeamCreateResponse = await TeamService.create(payload as TeamMemberCreate);
      
      // Afficher le mot de passe temporaire
      setCreatedPassword(response.mot_de_passe_temporaire);
      
      // Recharger la liste
      fetchTeam();
      
      // Reset form (mais garder le modal ouvert pour le mot de passe)
      setForm({
        email: '',
        prenom: '',
        nom: '',
        niveau: 'LEVEL_FRONTEND',
        telephone: '',
        note_interne: '',
      });
    } catch (err: unknown) {
      console.error('Erreur création membre:', err);
      let message = 'Erreur lors de la création du membre.';
      
      const axiosError = err as { response?: { data?: { detail?: string | { loc: (string | number)[]; msg: string }[] } } }; 
      if (axiosError.response?.data?.detail) {
        const detail = axiosError.response.data.detail;
        if (typeof detail === 'string') {
          message = detail;
        } else if (Array.isArray(detail)) {
          message = detail.map((d) => `${d.loc.join('.')}: ${d.msg}`).join(', ');
        }
      }
      
      setError(message);
    } finally {
      setCreating(false);
    }
  };

  const handleToggleActive = async (membre: TeamMember) => {
    try {
      await TeamService.update(membre.id, { est_actif: !membre.est_actif });
      fetchTeam();
    } catch (err: unknown) {
      console.error('Erreur modification:', err);
      const axiosError = err as { response?: { data?: { detail?: string } } };
      setError(axiosError.response?.data?.detail || 'Erreur lors de la modification.');
    }
  };

  const handleDelete = async (membre: TeamMember) => {
    if (!confirm(`⚠️ Êtes-vous sûr de vouloir SUPPRIMER DÉFINITIVEMENT ${membre.nom_complet} ? Cette action est irréversible et le membre disparaîtra de la liste.`)) {
      return;
    }

    try {
      await TeamService.delete(membre.id);
      fetchTeam();
    } catch (err: unknown) {
      console.error('Erreur suppression:', err);
      const axiosError = err as { response?: { data?: { detail?: string } } };
      setError(axiosError.response?.data?.detail || 'Erreur lors de la suppression.');
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const closeModal = () => {
    setShowCreateModal(false);
    setCreatedPassword(null);
  };

  // =============================================================================
  // STATISTIQUES
  // =============================================================================

  const stats = {
    total: membres.length,
    actifs: membres.filter(m => m.est_actif).length,
    inactifs: membres.filter(m => !m.est_actif).length,
  };

  // =============================================================================
  // RENDER
  // =============================================================================

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center">
            <Users className="w-8 h-8 mr-3 text-purple-600" />
            Gestion de l'Équipe
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Gérez les membres de l'équipe SuperAdmin
          </p>
        </div>
        {canCreateMember && (
          <SuperAdminButton 
            variant="primary" 
            icon={UserPlus}
            onClick={() => setShowCreateModal(true)}
          >
            Nouveau Membre
          </SuperAdminButton>
        )}
      </div>

      {/* Erreur */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg flex items-center">
          <AlertTriangle className="w-5 h-5 mr-2" />
          {error}
        </div>
      )}

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SuperAdminStats
          title="Total Membres"
          value={stats.total}
          icon={Users}
          variant="default"
        />
        <SuperAdminStats
          title="Membres Actifs"
          value={stats.actifs}
          icon={CheckCircle}
          variant="success"
        />
        <SuperAdminStats
          title="Membres Inactifs"
          value={stats.inactifs}
          icon={XCircle}
          variant="error"
        />
      </div>

      {/* Liste des membres */}
      <SuperAdminCard>
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold flex items-center">
            <Shield className="w-5 h-5 mr-2 text-purple-600" />
            Membres de l'équipe
          </h2>
        </div>
        
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-purple-600" />
          </div>
        ) : membres.length === 0 ? (
          <div className="text-center py-12">
            <Users className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">Aucun membre</h3>
            <p className="mt-1 text-sm text-gray-500">
              Commencez par créer le premier membre de l'équipe.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Membre</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Niveau</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Statut</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Créé le</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {membres.map((membre) => {
                  const levelConfig = LEVEL_CONFIG[membre.niveau] || LEVEL_CONFIG['LEVEL_FRONTEND'];
                  
                  return (
                    <tr key={membre.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center text-white font-semibold">
                            {membre.prenom?.charAt(0) || ''}{membre.nom?.charAt(0) || membre.nom_complet?.charAt(0) || '?'}
                          </div>
                          <div className="ml-4">
                            <div className="font-medium text-gray-900">{membre.nom_complet}</div>
                            <div className="text-sm text-gray-500">{membre.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium ${levelConfig.bgColor} ${levelConfig.color}`}>
                          {levelConfig.label}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          membre.est_actif ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                        }`}>
                          {membre.est_actif ? (
                            <><CheckCircle className="w-3 h-3 mr-1" /> Actif</>
                          ) : (
                            <><XCircle className="w-3 h-3 mr-1" /> Inactif</>
                          )}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {membre.cree_le ? new Date(membre.cree_le).toLocaleDateString('fr-FR') : '-'}
                      </td>
                      <td className="px-6 py-4">
                        {(canManageTeam || canDeleteMember) && (
                          <div className="flex items-center space-x-3">
                            {canManageTeam && (
                              <button 
                                onClick={() => handleToggleActive(membre)}
                                className={`p-1 rounded-full transition-colors ${
                                  membre.est_actif 
                                  ? 'text-amber-600 hover:bg-amber-50' 
                                  : 'text-green-600 hover:bg-green-50'
                                }`}
                                title={membre.est_actif ? 'Désactiver' : 'Réactiver'}
                              >
                                {membre.est_actif ? <XCircle className="w-5 h-5" /> : <CheckCircle className="w-5 h-5" />}
                              </button>
                            )}
                            {canDeleteMember && (
                              <button 
                                onClick={() => handleDelete(membre)}
                                className="p-1 text-red-600 hover:bg-red-50 rounded-full transition-colors"
                                title="Supprimer définitivement"
                              >
                                <Trash2 className="w-5 h-5" />
                              </button>
                            )}
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </SuperAdminCard>

      {/* Modal de création */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4">
            {/* Overlay */}
            <div 
              className="fixed inset-0 bg-black/50 transition-opacity"
              onClick={closeModal}
            />

            {/* Modal */}
            <div className="relative bg-white rounded-xl shadow-xl max-w-lg w-full p-6 z-10">
              {createdPassword ? (
                // Affichage du mot de passe temporaire
                <div className="text-center">
                  <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h2 className="text-xl font-semibold mb-2">Membre créé avec succès !</h2>
                  <p className="text-gray-600 mb-6">
                    Transmettez ces informations de façon sécurisée au nouveau membre.
                  </p>
                  
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
                    <p className="text-sm text-amber-800 font-medium mb-2">Mot de passe temporaire :</p>
                    <div className="flex items-center justify-center gap-2">
                      <code className="text-lg font-mono bg-white px-3 py-1 rounded border">
                        {showPassword ? createdPassword : '••••••••••••'}
                      </code>
                      <button
                        onClick={() => setShowPassword(!showPassword)}
                        className="p-2 hover:bg-amber-100 rounded"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                      <button
                        onClick={() => copyToClipboard(createdPassword)}
                        className="p-2 hover:bg-amber-100 rounded"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-amber-700 mt-2">
                      ⚠️ Ce mot de passe ne sera plus jamais affiché !
                    </p>
                  </div>
                  
                  <SuperAdminButton variant="primary" onClick={closeModal}>
                    Fermer
                  </SuperAdminButton>
                </div>
              ) : (
                // Formulaire de création
                <>
                  <h2 className="text-xl font-semibold flex items-center mb-6">
                    <UserPlus className="w-5 h-5 mr-2 text-purple-600" />
                    Nouveau Membre SuperAdmin
                  </h2>

                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Prénom <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={form.prenom}
                          onChange={(e) => handleFormChange('prenom', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Nom <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={form.nom}
                          onChange={(e) => handleFormChange('nom', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm(prev => ({ ...prev, email: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Niveau d'accès
                      </label>
                      <select
                        value={form.niveau}
                        onChange={(e) => handleFormChange('niveau', e.target.value as SuperAdminLevel)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                      >
                        <option value="LEVEL_FRONTEND">Frontend</option>
                        <option value="LEVEL_DEVOPS">DevOps</option>
                        <option value="LEVEL_BACKEND">Backend</option>
                        <option value="LEVEL_CTO">CTO</option>
                        <option value="LEVEL_MASTER">Master (Accès total)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Téléphone (optionnel)
                      </label>
                      <input
                        type="tel"
                        value={form.telephone}
                        onChange={(e) => setForm(prev => ({ ...prev, telephone: e.target.value }))}
                        placeholder="+243XXXXXXXXX"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Note interne (optionnel)
                      </label>
                      <textarea
                        value={form.note_interne}
                        onChange={(e) => handleFormChange('note_interne', e.target.value)}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                        placeholder="Note optionnelle visible par l'équipe MASTER"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
                    <SuperAdminButton variant="outline" onClick={closeModal}>
                      Annuler
                    </SuperAdminButton>
                    <SuperAdminButton
                      variant="primary"
                      icon={creating ? Loader2 : UserPlus}
                      onClick={handleCreate}
                      disabled={creating || !form.email || !form.prenom || !form.nom}
                    >
                      {creating ? 'Création...' : 'Créer le membre'}
                    </SuperAdminButton>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeamManagement;
