import React, { useState } from 'react';
import { X, Shield, KeyRound, Eye, EyeOff, Monitor, Smartphone, LogOut, Save } from 'lucide-react';
import { SuperAdminButton, SuperAdminBadge } from '../ui/SuperAdmin';
import { clsx } from 'clsx';

interface SecurityModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SecurityModal: React.FC<SecurityModalProps> = ({ isOpen, onClose }) => {
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const [passwords, setPasswords] = useState({
    current: '',
    new: '',
    confirm: ''
  });

  const [sessions] = useState([
    { id: 1, device: 'Chrome on Windows', location: 'Kinshasa, RDC', lastActive: '2 minutes ago', current: true },
    { id: 2, device: 'Safari on iPhone', location: 'Lubumbashi, RDC', lastActive: '2 hours ago', current: false },
  ]);

  const handleChangePassword = async () => {
    setLoading(true);
    // TODO: Implement password change logic
    setTimeout(() => {
      setLoading(false);
      setPasswords({ current: '', new: '', confirm: '' });
    }, 1000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[100] p-6 animate-fade-in">
      <div className="w-full max-w-lg bg-surface rounded-lg shadow-2xl overflow-hidden animate-scale-in border border-border max-h-[85vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-primary p-4 text-white z-10 border-b border-primary">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Sécurité
              </h2>
              <p className="text-xs text-white/90">Gérer votre mot de passe et vos sessions</p>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 bg-white/10 hover:bg-white/20 rounded flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 space-y-4">
          {/* Change Password Section */}
          <div className="bg-surface-variant rounded-xl p-6 border border-border">
            <h3 className="text-lg font-bold text-text mb-4 flex items-center gap-2">
              <KeyRound className="w-5 h-5 text-primary" />
              Changer le mot de passe
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-text-muted mb-2">Mot de passe actuel</label>
                <div className="relative">
                  <input
                    type={showCurrentPassword ? "text" : "password"}
                    value={passwords.current}
                    onChange={(e) => setPasswords(prev => ({ ...prev, current: e.target.value }))}
                    className="w-full pl-4 pr-12 py-3 bg-surface border border-border rounded-xl text-text font-medium transition-all outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-primary transition-colors"
                  >
                    {showCurrentPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-text-muted mb-2">Nouveau mot de passe</label>
                <div className="relative">
                  <input
                    type={showNewPassword ? "text" : "password"}
                    value={passwords.new}
                    onChange={(e) => setPasswords(prev => ({ ...prev, new: e.target.value }))}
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
              </div>

              <div>
                <label className="block text-sm font-semibold text-text-muted mb-2">Confirmer le mot de passe</label>
                <input
                  type="password"
                  value={passwords.confirm}
                  onChange={(e) => setPasswords(prev => ({ ...prev, confirm: e.target.value }))}
                  className="w-full px-3 py-2 bg-surface border border-border rounded text-text text-sm transition-all outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  placeholder="••••••••"
                />
              </div>

              <SuperAdminButton variant="primary" onClick={handleChangePassword} loading={loading} className="w-full">
                <Save className="w-4 h-4 mr-2" />
                Mettre à jour le mot de passe
              </SuperAdminButton>
            </div>
          </div>

          {/* Active Sessions Section */}
          <div className="bg-surface-variant rounded-xl p-6 border border-border">
            <h3 className="text-lg font-bold text-text mb-4 flex items-center gap-2">
              <Monitor className="w-5 h-5 text-primary" />
              Sessions Actives
            </h3>
            <div className="space-y-3">
              {sessions.map((session) => (
                <div key={session.id} className="flex items-center justify-between p-3 bg-surface rounded border border-border">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded bg-primary/10 flex items-center justify-center">
                      {session.device.includes('iPhone') ? 
                        <Smartphone className="w-5 h-5 text-primary" /> : 
                        <Monitor className="w-5 h-5 text-primary" />
                      }
                    </div>
                    <div>
                      <p className="font-semibold text-text">{session.device}</p>
                      <p className="text-sm text-text-muted">{session.location} • {session.lastActive}</p>
                    </div>
                  </div>
                  {session.current ? (
                    <SuperAdminBadge variant="success">Session actuelle</SuperAdminBadge>
                  ) : (
                    <button className="text-error hover:text-error-700 transition-colors p-2 hover:bg-error-50 rounded-lg">
                      <LogOut className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* 2FA Section */}
          <div className="bg-gradient-to-r from-success/10 to-success/5 rounded p-4 border border-success/20">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-base font-bold text-text mb-2">Authentification à deux facteurs</h3>
                <p className="text-sm text-text-muted">Ajoutez une couche de sécurité supplémentaire à votre compte</p>
              </div>
              <SuperAdminBadge variant="success">Activée</SuperAdminBadge>
            </div>
            <SuperAdminButton variant="outline" className="mt-4">
              Gérer 2FA
            </SuperAdminButton>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-surface-variant border-t border-border p-3 flex justify-end">
          <SuperAdminButton variant="outline" onClick={onClose}>
            Fermer
          </SuperAdminButton>
        </div>
      </div>
    </div>
  );
};
