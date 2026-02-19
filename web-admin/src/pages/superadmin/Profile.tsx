import React, { useState, useEffect } from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  Crown, 
  Camera, 
  Save, 
  X,
  Edit3,
  Shield,
  Clock,
  CheckCircle2,
  AlertCircle,
  KeyRound,
  Eye,
  EyeOff,
  Bell,
  Moon,
  Sun,
  Activity,
  FileText,
  Key,
  Webhook,
  LogOut,
  Smartphone,
  Monitor,
  Download,
  Copy,
  Check,
  Building2,
  Users,
  TrendingUp,
  Calendar,
  Settings
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import {
  SuperAdminCard,
  SuperAdminButton,
  SuperAdminInput,
  SuperAdminBadge,
  SuperAdminStats
} from '../../components/ui/superadmin';
import AuthService from '../../services/AuthService';
import { ProfileService } from '../../services/EcoleService';
import { clsx } from 'clsx';

const Profile: React.FC = () => {
  const { user, refreshUser } = useAuth();
  
  // Active tab state
  const [activeTab, setActiveTab] = useState<'info' | 'security' | 'preferences' | 'stats' | 'audit' | 'integrations'>('info');
  
  // States
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showImageUpload, setShowImageUpload] = useState(false);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [notification, setNotification] = useState<{ type: 'success' | 'error', message: string } | null>(null);
  const [copied, setCopied] = useState(false);
  
  // Form data
  const [formData, setFormData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    phone: user?.phone || user?.numero_telephone || '',
    bio: '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  // Preferences
  const [preferences, setPreferences] = useState({
    language: 'fr',
    timezone: 'Africa/Kinshasa',
    theme: 'light',
    notifications: {
      email: true,
      push: true,
      sms: false
    }
  });

  // Mock data for demo
  const [stats] = useState({
    schoolsManaged: 127,
    usersCreated: 1234,
    actionsThisMonth: 456,
    lastLogin: new Date().toISOString()
  });

  const [sessions] = useState([
    { id: 1, device: 'Chrome on Windows', location: 'Kinshasa, RDC', lastActive: '2 minutes ago', current: true },
    { id: 2, device: 'Safari on iPhone', location: 'Lubumbashi, RDC', lastActive: '2 hours ago', current: false },
  ]);

  const [auditLogs] = useState([
    { id: 1, action: 'Création d\'école', details: 'École Primaire Lisanga', timestamp: '2024-01-17 14:30', type: 'create' },
    { id: 2, action: 'Modification utilisateur', details: 'Admin Jean Dupont', timestamp: '2024-01-17 12:15', type: 'update' },
    { id: 3, action: 'Suppression de données', details: 'Ancien rapport 2023', timestamp: '2024-01-16 18:45', type: 'delete' },
    { id: 4, action: 'Export de données', details: 'Liste des élèves', timestamp: '2024-01-16 10:20', type: 'export' },
  ]);

  const [apiKeys] = useState([
    { id: 1, name: 'Production API', key: 'sk_live_*********************abc', created: '2024-01-01', lastUsed: '2 hours ago' },
  ]);

  useEffect(() => {
    if (!isEditing) {
      setFormData({
        firstName: user?.firstName || '',
        lastName: user?.lastName || '',
        email: user?.email || '',
        phone: user?.phone || user?.numero_telephone || '',
        bio: '',
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      });
    }
  }, [user, isEditing]);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        setNotification({ type: 'error', message: 'Fichier trop volumineux (max 2MB)' });
        return;
      }
      
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfileImage(e.target?.result as string);
        setNotification({ type: 'success', message: 'Photo mise à jour avec succès!' });
        setTimeout(() => setNotification(null), 3000);
      };
      reader.readAsDataURL(file);
      setShowImageUpload(false);
    }
  };

  const handleSave = async () => {
    if (!user?.id) return;
    
    setLoading(true);
    setNotification(null);
    
    try {
      await AuthService.updateProfile(user.id, formData);
      await refreshUser();
      
      setNotification({ type: 'success', message: 'Profil enregistré avec succès!' });
      setIsEditing(false);
      setTimeout(() => setNotification(null), 3500);
    } catch (err) {
      setNotification({ 
        type: 'error', 
        message: err instanceof Error ? err.message : 'Erreur de mise à jour' 
      });
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleCopyApiKey = (key: string) => {
    navigator.clipboard.writeText(key);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // ====== Password strength calculation ======
  const getPasswordStrength = (password: string): { level: number; label: string; color: string } => {
    if (!password) return { level: 0, label: '', color: '' };
    let score = 0;
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[!@#$%&*?]/.test(password)) score++;

    if (score <= 2) return { level: 1, label: 'Faible', color: 'bg-error' };
    if (score <= 4) return { level: 2, label: 'Moyen', color: 'bg-warning' };
    return { level: 3, label: 'Fort', color: 'bg-success' };
  };

  const passwordStrength = getPasswordStrength(formData.newPassword);

  // ====== Password change handler ======
  const handlePasswordChange = async () => {
    // Validations
    if (!formData.currentPassword || !formData.newPassword || !formData.confirmPassword) {
      setNotification({ type: 'error', message: 'Veuillez remplir tous les champs.' });
      setTimeout(() => setNotification(null), 4000);
      return;
    }

    if (formData.newPassword !== formData.confirmPassword) {
      setNotification({ type: 'error', message: 'Les mots de passe ne correspondent pas.' });
      setTimeout(() => setNotification(null), 4000);
      return;
    }

    if (formData.newPassword.length < 8) {
      setNotification({ type: 'error', message: 'Le mot de passe doit contenir au moins 8 caractères.' });
      setTimeout(() => setNotification(null), 4000);
      return;
    }

    if (formData.newPassword === formData.currentPassword) {
      setNotification({ type: 'error', message: 'Le nouveau mot de passe doit être différent de l\'ancien.' });
      setTimeout(() => setNotification(null), 4000);
      return;
    }

    setPasswordLoading(true);
    setNotification(null);

    try {
      await ProfileService.changePassword({
        mot_de_passe_actuel: formData.currentPassword,
        nouveau_mot_de_passe: formData.newPassword,
        confirmation_mot_de_passe: formData.confirmPassword,
      });

      setNotification({ type: 'success', message: 'Mot de passe mis à jour avec succès !' });
      setFormData(prev => ({ ...prev, currentPassword: '', newPassword: '', confirmPassword: '' }));
      setTimeout(() => setNotification(null), 4000);
    } catch (err: unknown) {
      const axiosErr = err as { response?: { status?: number; headers?: Record<string, string>; data?: { detail?: string } } };
      if (axiosErr?.response?.status === 429) {
        const retryAfter = axiosErr.response.headers?.['retry-after'];
        const minutes = retryAfter ? Math.ceil(Number(retryAfter) / 60) : 5;
        setNotification({ type: 'error', message: `Trop de tentatives. Réessayez dans ${minutes} minute(s).` });
      } else if (axiosErr?.response?.status === 401) {
        setNotification({ type: 'error', message: 'Mot de passe actuel incorrect.' });
      } else {
        setNotification({
          type: 'error',
          message: axiosErr?.response?.data?.detail || 'Erreur lors du changement de mot de passe.'
        });
      }
      setTimeout(() => setNotification(null), 5000);
    } finally {
      setPasswordLoading(false);
    }
  };

  const tabs = [
    { id: 'info', label: 'Informations', icon: User },
    { id: 'security', label: 'Sécurité', icon: Shield },
    { id: 'preferences', label: 'Préférences', icon: Settings },
    { id: 'stats', label: 'Statistiques', icon: Activity },
    { id: 'audit', label: 'Audit', icon: FileText },
    { id: 'integrations', label: 'Intégrations', icon: Key },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Floating Notification */}
      {notification && (
        <div className={clsx(
          "fixed top-6 right-6 z-[100] flex items-center gap-3 px-5 py-4 rounded-xl shadow-2xl border backdrop-blur-md animate-slide-in-right",
          notification.type === 'success' 
            ? "bg-success-50 border-success-200 text-success-700" 
            : "bg-error-50 border-error-200 text-error-700"
        )}>
          <div className={clsx(
            "w-10 h-10 rounded-xl flex items-center justify-center",
            notification.type === 'success' ? "bg-success-100" : "bg-error-100"
          )}>
            {notification.type === 'success' ? <CheckCircle2 className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
          </div>
          <div>
            <p className="font-bold text-sm">{notification.type === 'success' ? 'Succès' : 'Erreur'}</p>
            <p className="text-xs opacity-80">{notification.message}</p>
          </div>
          <button onClick={() => setNotification(null)} className="ml-2 opacity-40 hover:opacity-100 transition-opacity">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl shadow-lg">
            <User className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-display font-bold text-text">Mon Profil</h1>
            <p className="text-text-muted mt-1">Gérer vos informations et paramètres</p>
          </div>
        </div>
      </div>

      {/* Profile Header Card */}
      <SuperAdminCard variant="elevated" className="overflow-hidden">
        {/* Gradient Banner */}
        <div className="h-32 bg-gradient-to-r from-primary via-accent to-primary relative overflow-hidden -m-6 mb-0">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.1%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] opacity-30"></div>
        </div>

        {/* Profile Info */}
        <div className="relative px-6 pb-6 pt-0">
          {/* Avatar */}
          <div className="absolute -top-16 left-6">
            <div className="relative group">
              <div className="w-28 h-28 rounded-2xl bg-gradient-to-br from-primary to-accent p-1 shadow-xl">
                <div className="w-full h-full rounded-xl bg-white flex items-center justify-center overflow-hidden">
                  {profileImage ? (
                    <img src={profileImage} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-br from-primary to-accent">
                      {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
                    </span>
                  )}
                </div>
              </div>
              <button
                onClick={() => setShowImageUpload(true)}
                className="absolute -bottom-2 -right-2 w-9 h-9 bg-primary text-white rounded-xl flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
              >
                <Camera className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* User Details */}
          <div className="pt-16 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-2xl font-display font-bold text-text">
                  {user?.firstName} {user?.lastName}
                </h2>
                <SuperAdminBadge variant="primary">
                  <Crown className="w-3 h-3 mr-1" />
                  Super Admin
                </SuperAdminBadge>
              </div>
              <p className="text-text-muted flex items-center gap-2">
                <Mail className="w-4 h-4" />
                {user?.email}
              </p>
              <div className="flex items-center gap-4 mt-3">
                <div className="flex items-center gap-1.5 text-sm text-success font-medium">
                  <div className="w-2 h-2 rounded-full bg-success animate-pulse"></div>
                  En ligne
                </div>
                <div className="flex items-center gap-1.5 text-sm text-text-muted">
                  <Clock className="w-3.5 h-3.5" />
                  Dernière connexion: Aujourd'hui
                </div>
              </div>
            </div>
          </div>
        </div>
      </SuperAdminCard>

      {/* Tabs Navigation */}
      <div className="bg-white rounded-xl shadow-sm border border-border p-2 flex gap-2 overflow-x-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as 'info' | 'security' | 'preferences' | 'stats' | 'audit' | 'integrations')}
              className={clsx(
                "flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-all whitespace-nowrap",
                activeTab === tab.id
                  ? "bg-primary text-white shadow-md"
                  : "text-text-muted hover:bg-surface-variant hover:text-text"
              )}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          {/* Personal Information Tab */}
          {activeTab === 'info' && (
            <SuperAdminCard title="Informations Personnelles" icon={User}>
              <div className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <SuperAdminInput
                    label="Prénom"
                    value={formData.firstName}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
                    disabled={!isEditing}
                  />
                  <SuperAdminInput
                    label="Nom de famille"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    disabled={!isEditing}
                  />
                  <SuperAdminInput
                    label="Email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    disabled={!isEditing}
                    icon={Mail}
                  />
                  <SuperAdminInput
                    label="Téléphone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    disabled={!isEditing}
                    placeholder="+243 XXX XXX XXX"
                    icon={Phone}
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-text-muted mb-2">Bio</label>
                  <textarea
                    value={formData.bio}
                    onChange={(e) => handleInputChange('bio', e.target.value)}
                    disabled={!isEditing}
                    rows={4}
                    className="w-full px-4 py-3 bg-surface border border-border rounded-xl text-text font-medium transition-all outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary disabled:opacity-50 disabled:cursor-not-allowed resize-none"
                    placeholder="Quelques mots sur vous..."
                  />
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-border">
                  <div className="text-sm text-text-muted">
                    <span className="font-semibold">Compte créé le:</span> {new Date().toLocaleDateString('fr-FR')}
                  </div>
                  <div className="flex gap-3">
                    {isEditing ? (
                      <>
                        <SuperAdminButton variant="outline" onClick={() => setIsEditing(false)}>
                          <X className="w-4 h-4 mr-2" />
                          Annuler
                        </SuperAdminButton>
                        <SuperAdminButton variant="primary" onClick={handleSave} loading={loading}>
                          <Save className="w-4 h-4 mr-2" />
                          Enregistrer
                        </SuperAdminButton>
                      </>
                    ) : (
                      <SuperAdminButton variant="primary" onClick={() => setIsEditing(true)}>
                        <Edit3 className="w-4 h-4 mr-2" />
                        Modifier
                      </SuperAdminButton>
                    )}
                  </div>
                </div>
              </div>
            </SuperAdminCard>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <div className="space-y-6">
              <SuperAdminCard title="Changer le mot de passe" icon={KeyRound}>
                <div className="space-y-5">
                  <div className="relative">
                    <label className="block text-sm font-semibold text-text-muted mb-2">Mot de passe actuel</label>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        value={formData.currentPassword}
                        onChange={(e) => handleInputChange('currentPassword', e.target.value)}
                        className="w-full pl-4 pr-12 py-3 bg-surface border border-border rounded-xl text-text font-medium transition-all outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                        placeholder="••••••••"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-primary transition-colors"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="relative">
                    <label className="block text-sm font-semibold text-text-muted mb-2">Nouveau mot de passe</label>
                    <div className="relative">
                      <input
                        type={showNewPassword ? "text" : "password"}
                        value={formData.newPassword}
                        onChange={(e) => handleInputChange('newPassword', e.target.value)}
                        className="w-full pl-4 pr-12 py-3 bg-surface border border-border rounded-xl text-text font-medium transition-all outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                        placeholder="••••••••"
                      />
                      <button
                        type="button"
                        onClick={() => setShowNewPassword(!showNewPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-primary transition-colors"
                      >
                        {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    {/* Password Strength Indicator */}
                    {formData.newPassword && (
                      <div className="mt-2">
                        <div className="flex gap-1 mb-1">
                          {[1, 2, 3].map((i) => (
                            <div
                              key={i}
                              className={clsx(
                                "h-1.5 flex-1 rounded-full transition-all",
                                i <= passwordStrength.level ? passwordStrength.color : "bg-border"
                              )}
                            />
                          ))}
                        </div>
                        <p className={clsx(
                          "text-xs font-medium",
                          passwordStrength.level === 1 && "text-error",
                          passwordStrength.level === 2 && "text-warning",
                          passwordStrength.level === 3 && "text-success"
                        )}>
                          Force : {passwordStrength.label}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="relative">
                    <label className="block text-sm font-semibold text-text-muted mb-2">Confirmer le nouveau mot de passe</label>
                    <div className="relative">
                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        value={formData.confirmPassword}
                        onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                        className={clsx(
                          "w-full pl-4 pr-12 py-3 bg-surface border rounded-xl text-text font-medium transition-all outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary",
                          formData.confirmPassword && formData.newPassword !== formData.confirmPassword
                            ? "border-error"
                            : "border-border"
                        )}
                        placeholder="••••••••"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-primary transition-colors"
                      >
                        {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    {formData.confirmPassword && formData.newPassword !== formData.confirmPassword && (
                      <p className="text-xs text-error mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        Les mots de passe ne correspondent pas
                      </p>
                    )}
                  </div>

                  <SuperAdminButton
                    variant="primary"
                    className="w-full"
                    onClick={handlePasswordChange}
                    loading={passwordLoading}
                    disabled={passwordLoading || !formData.currentPassword || !formData.newPassword || !formData.confirmPassword}
                  >
                    <Shield className="w-4 h-4 mr-2" />
                    Mettre à jour le mot de passe
                  </SuperAdminButton>
                </div>
              </SuperAdminCard>

              <SuperAdminCard title="Sessions Actives" icon={Monitor}>
                <div className="space-y-4">
                  {sessions.map((session) => (
                    <div key={session.id} className="flex items-center justify-between p-4 bg-surface rounded-xl border border-border">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                          {session.device.includes('iPhone') ? <Smartphone className="w-5 h-5 text-primary" /> : <Monitor className="w-5 h-5 text-primary" />}
                        </div>
                        <div>
                          <p className="font-semibold text-text">{session.device}</p>
                          <p className="text-sm text-text-muted">{session.location} • {session.lastActive}</p>
                        </div>
                      </div>
                      {session.current ? (
                        <SuperAdminBadge variant="success">Session actuelle</SuperAdminBadge>
                      ) : (
                        <button className="text-error hover:text-error-700 transition-colors">
                          <LogOut className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </SuperAdminCard>
            </div>
          )}

          {/* Preferences Tab */}
          {activeTab === 'preferences' && (
            <SuperAdminCard title="Préférences" icon={Settings}>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-text-muted mb-3">Langue</label>
                  <select
                    value={preferences.language}
                    onChange={(e) => setPreferences(prev => ({ ...prev, language: e.target.value }))}
                    className="w-full px-4 py-3 bg-surface border border-border rounded-xl text-text font-medium transition-all outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  >
                    <option value="fr">Français</option>
                    <option value="en">English</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-text-muted mb-3">Fuseau horaire</label>
                  <select
                    value={preferences.timezone}
                    onChange={(e) => setPreferences(prev => ({ ...prev, timezone: e.target.value }))}
                    className="w-full px-4 py-3 bg-surface border border-border rounded-xl text-text font-medium transition-all outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  >
                    <option value="Africa/Kinshasa">Kinshasa (GMT+1)</option>
                    <option value="Africa/Lubumbashi">Lubumbashi (GMT+2)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-text-muted mb-3">Thème</label>
                  <div className="flex gap-3">
                    <button
                      onClick={() => setPreferences(prev => ({ ...prev, theme: 'light' }))}
                      className={clsx(
                        "flex-1 p-4 rounded-xl border-2 transition-all",
                        preferences.theme === 'light'
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-border-light"
                      )}
                    >
                      <Sun className="w-6 h-6 mx-auto mb-2 text-primary" />
                      <p className="font-semibold text-text">Clair</p>
                    </button>
                    <button
                      onClick={() => setPreferences(prev => ({ ...prev, theme: 'dark' }))}
                      className={clsx(
                        "flex-1 p-4 rounded-xl border-2 transition-all",
                        preferences.theme === 'dark'
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-border-light"
                      )}
                    >
                      <Moon className="w-6 h-6 mx-auto mb-2 text-primary" />
                      <p className="font-semibold text-text">Sombre</p>
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-text-muted mb-3">Notifications</label>
                  <div className="space-y-3">
                    {Object.entries(preferences.notifications).map(([key, value]) => (
                      <label key={key} className="flex items-center justify-between p-4 bg-surface rounded-xl border border-border cursor-pointer hover:bg-surface-variant transition-colors">
                        <div className="flex items-center gap-3">
                          <Bell className="w-5 h-5 text-primary" />
                          <span className="font-semibold text-text capitalize">{key === 'email' ? 'Email' : key === 'push' ? 'Push' : 'SMS'}</span>
                        </div>
                        <input
                          type="checkbox"
                          checked={value}
                          onChange={(e) => setPreferences(prev => ({
                            ...prev,
                            notifications: { ...prev.notifications, [key]: e.target.checked }
                          }))}
                          className="w-5 h-5 text-primary rounded focus:ring-primary"
                        />
                      </label>
                    ))}
                  </div>
                </div>

                <SuperAdminButton variant="primary" className="w-full">
                  <Save className="w-4 h-4 mr-2" />
                  Enregistrer les préférences
                </SuperAdminButton>
              </div>
            </SuperAdminCard>
          )}

          {/* Statistics Tab */}
          {activeTab === 'stats' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <SuperAdminStats
                  title="Écoles Gérées"
                  value={stats.schoolsManaged.toString()}
                  icon={Building2}
                  change={{ value: 12, type: 'increase' }}
                  variant="default"
                />
                <SuperAdminStats
                  title="Utilisateurs Créés"
                  value={stats.usersCreated.toString()}
                  icon={Users}
                  change={{ value: 5, type: 'increase' }}
                  variant="accent"
                />
                <SuperAdminStats
                  title="Actions ce mois"
                  value={stats.actionsThisMonth.toString()}
                  icon={Activity}
                  variant="success"
                />
                <SuperAdminStats
                  title="Taux de croissance"
                  value="+12%"
                  icon={TrendingUp}
                  variant="warning"
                />
              </div>

              <SuperAdminCard title="Activité Récente" icon={Calendar}>
                <div className="text-center py-8 text-text-muted">
                  <Activity className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p>Graphique d'activité à venir</p>
                </div>
              </SuperAdminCard>
            </div>
          )}

          {/* Audit Logs Tab */}
          {activeTab === 'audit' && (
            <SuperAdminCard title="Historique des Actions" icon={FileText}>
              <div className="space-y-3">
                {auditLogs.map((log) => (
                  <div key={log.id} className="flex items-start gap-4 p-4 bg-surface rounded-xl border border-border hover:border-border-light transition-colors">
                    <div className={clsx(
                      "w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0",
                      log.type === 'create' && "bg-success/10 text-success",
                      log.type === 'update' && "bg-accent/10 text-accent",
                      log.type === 'delete' && "bg-error/10 text-error",
                      log.type === 'export' && "bg-warning/10 text-warning"
                    )}>
                      <FileText className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-text">{log.action}</p>
                      <p className="text-sm text-text-muted">{log.details}</p>
                      <p className="text-xs text-text-disabled mt-1">{log.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
              <SuperAdminButton variant="outline" className="w-full mt-4">
                <Download className="w-4 h-4 mr-2" />
                Exporter en CSV
              </SuperAdminButton>
            </SuperAdminCard>
          )}

          {/* Integrations Tab */}
          {activeTab === 'integrations' && (
            <div className="space-y-6">
              <SuperAdminCard title="Clés API" icon={Key}>
                <div className="space-y-4">
                  {apiKeys.map((apiKey) => (
                    <div key={apiKey.id} className="p-4 bg-surface rounded-xl border border-border">
                      <div className="flex items-center justify-between mb-3">
                        <p className="font-semibold text-text">{apiKey.name}</p>
                        <SuperAdminBadge variant="success">Active</SuperAdminBadge>
                      </div>
                      <div className="flex items-center gap-2 mb-2">
                        <code className="flex-1 px-3 py-2 bg-background rounded-lg text-sm font-mono text-text-muted">
                          {apiKey.key}
                        </code>
                        <button
                          onClick={() => handleCopyApiKey(apiKey.key)}
                          className="p-2 hover:bg-background rounded-lg transition-colors"
                        >
                          {copied ? <Check className="w-4 h-4 text-success" /> : <Copy className="w-4 h-4 text-text-muted" />}
                        </button>
                      </div>
                      <div className="flex items-center justify-between text-sm text-text-muted">
                        <span>Créée le {apiKey.created}</span>
                        <span>Dernière utilisation: {apiKey.lastUsed}</span>
                      </div>
                    </div>
                  ))}
                  <SuperAdminButton variant="primary" className="w-full">
                    <Key className="w-4 h-4 mr-2" />
                    Générer une nouvelle clé
                  </SuperAdminButton>
                </div>
              </SuperAdminCard>

              <SuperAdminCard title="Webhooks" icon={Webhook}>
                <div className="text-center py-8 text-text-muted">
                  <Webhook className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p className="mb-4">Aucun webhook configuré</p>
                  <SuperAdminButton variant="outline">
                    Ajouter un webhook
                  </SuperAdminButton>
                </div>
              </SuperAdminCard>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <SuperAdminCard title="Actions Rapides">
            <div className="space-y-2">
              <SuperAdminButton variant="outline" className="w-full justify-start">
                <Download className="w-4 h-4 mr-2" />
                Exporter mes données
              </SuperAdminButton>
              <SuperAdminButton variant="outline" className="w-full justify-start">
                <Shield className="w-4 h-4 mr-2" />
                Audit de sécurité
              </SuperAdminButton>
              <SuperAdminButton variant="outline" className="w-full justify-start text-error hover:bg-error/5">
                <LogOut className="w-4 h-4 mr-2" />
                Déconnexion
              </SuperAdminButton>
            </div>
          </SuperAdminCard>

          {/* Account Info */}
          <SuperAdminCard title="Informations du Compte">
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-text-muted">ID Utilisateur</span>
                <span className="font-mono text-text">{user?.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">Rôle</span>
                <SuperAdminBadge variant="primary">Super Admin</SuperAdminBadge>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">Statut</span>
                <SuperAdminBadge variant="success">Actif</SuperAdminBadge>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">Membre depuis</span>
                <span className="text-text">Jan 2024</span>
              </div>
            </div>
          </SuperAdminCard>
        </div>
      </div>

      {/* Image Upload Modal */}
      {showImageUpload && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[100] p-6 animate-fade-in">
          <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden animate-scale-in border border-border">
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl font-display font-bold text-text">Photo de profil</h3>
                  <p className="text-xs text-text-muted mt-1">Choisissez votre avatar</p>
                </div>
                <button 
                  onClick={() => setShowImageUpload(false)} 
                  className="w-10 h-10 bg-surface hover:bg-surface-variant rounded-xl flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5 text-text-muted" />
                </button>
              </div>

              <label htmlFor="profile-upload" className="block cursor-pointer group">
                <div className="border-2 border-dashed border-border rounded-2xl p-10 text-center transition-all group-hover:border-primary group-hover:bg-primary/5">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-4 text-white shadow-lg group-hover:scale-110 transition-transform">
                    <Camera className="w-7 h-7" />
                  </div>
                  <p className="font-bold text-text mb-1">Choisir une photo</p>
                  <p className="text-sm text-text-muted">PNG, JPG, WebP (max 2MB)</p>
                </div>
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={handleImageUpload} 
                  className="hidden" 
                  id="profile-upload" 
                />
              </label>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
