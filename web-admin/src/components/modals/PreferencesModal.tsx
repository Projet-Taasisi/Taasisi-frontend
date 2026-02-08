import React, { useState } from 'react';
import { X, Settings, Globe, Clock, Moon, Sun, Bell, Save } from 'lucide-react';
import { SuperAdminButton } from '../ui/superadmin';
import { clsx } from 'clsx';

interface PreferencesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PreferencesModal: React.FC<PreferencesModalProps> = ({ isOpen, onClose }) => {
  const [loading, setLoading] = useState(false);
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

  const handleSave = async () => {
    setLoading(true);
    // TODO: Implement save logic
    setTimeout(() => {
      setLoading(false);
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
                <Settings className="w-5 h-5" />
                Préférences
              </h2>
              <p className="text-xs text-white/90">Personnalisez votre expérience</p>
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
          {/* Language Section */}
          <div className="bg-surface-variant rounded-xl p-6 border border-border">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Globe className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="text-base font-bold text-text">Langue</h3>
                <p className="text-sm text-text-muted">Choisissez votre langue préférée</p>
              </div>
            </div>
            <select
              value={preferences.language}
              onChange={(e) => setPreferences(prev => ({ ...prev, language: e.target.value }))}
              className="w-full px-4 py-3 bg-surface border border-border rounded-xl text-text font-medium transition-all outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            >
              <option value="fr">Français</option>
              <option value="en">English</option>
              <option value="ln">Lingala</option>
              <option value="sw">Swahili</option>
            </select>
          </div>

          {/* Timezone Section */}
          <div className="bg-surface-variant rounded-xl p-6 border border-border">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Clock className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="text-base font-bold text-text">Fuseau horaire</h3>
                <p className="text-sm text-text-muted">Définissez votre fuseau horaire local</p>
              </div>
            </div>
            <select
              value={preferences.timezone}
              onChange={(e) => setPreferences(prev => ({ ...prev, timezone: e.target.value }))}
              className="w-full px-4 py-3 bg-surface border border-border rounded-xl text-text font-medium transition-all outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            >
              <option value="Africa/Kinshasa">Kinshasa (GMT+1)</option>
              <option value="Africa/Lubumbashi">Lubumbashi (GMT+2)</option>
              <option value="Africa/Brazzaville">Brazzaville (GMT+1)</option>
            </select>
          </div>

          {/* Theme Section */}
          <div className="bg-surface-variant rounded-xl p-6 border border-border">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                {preferences.theme === 'light' ? 
                  <Sun className="w-5 h-5 text-primary" /> : 
                  <Moon className="w-5 h-5 text-primary" />
                }
              </div>
              <div>
                <h3 className="text-base font-bold text-text">Thème</h3>
                <p className="text-sm text-text-muted">Choisissez l'apparence de l'interface</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => setPreferences(prev => ({ ...prev, theme: 'light' }))}
                className={clsx(
                  "p-4 rounded-xl border-2 transition-all text-left",
                  preferences.theme === 'light'
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-border-light"
                )}
              >
                <Sun className="w-6 h-6 mb-2 text-primary" />
                <p className="font-semibold text-text">Clair</p>
                <p className="text-xs text-text-muted mt-1">Interface lumineuse</p>
              </button>
              <button
                onClick={() => setPreferences(prev => ({ ...prev, theme: 'dark' }))}
                className={clsx(
                  "p-4 rounded-xl border-2 transition-all text-left",
                  preferences.theme === 'dark'
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-border-light"
                )}
              >
                <Moon className="w-6 h-6 mb-2 text-primary" />
                <p className="font-semibold text-text">Sombre</p>
                <p className="text-xs text-text-muted mt-1">Interface sombre</p>
              </button>
            </div>
          </div>

          {/* Notifications Section */}
          <div className="bg-surface-variant rounded-xl p-6 border border-border">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Bell className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="text-base font-bold text-text">Notifications</h3>
                <p className="text-sm text-text-muted">Gérez vos préférences de notification</p>
              </div>
            </div>
            <div className="space-y-3">
              {Object.entries(preferences.notifications).map(([key, value]) => (
                <label
                  key={key}
                  className="flex items-center justify-between p-3 bg-surface rounded border border-border cursor-pointer hover:bg-surface-variant transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Bell className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-semibold text-text capitalize">
                        {key === 'email' ? 'Notifications Email' : key === 'push' ? 'Notifications Push' : 'Notifications SMS'}
                      </p>
                      <p className="text-xs text-text-muted">
                        {key === 'email' ? 'Recevoir des emails' : key === 'push' ? 'Notifications navigateur' : 'Recevoir des SMS'}
                      </p>
                    </div>
                  </div>
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={value}
                      onChange={(e) => setPreferences(prev => ({
                        ...prev,
                        notifications: { ...prev.notifications, [key]: e.target.checked }
                      }))}
                      className="sr-only peer"
                    />
                    <div className={clsx(
                      "w-11 h-6 rounded-full transition-colors",
                      value ? "bg-primary" : "bg-border"
                    )}>
                      <div className={clsx(
                        "w-5 h-5 bg-white rounded-full shadow-md transition-transform mt-0.5",
                        value ? "translate-x-5 ml-0.5" : "translate-x-0.5"
                      )}></div>
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-surface-variant border-t border-border p-3 flex justify-end gap-2">
          <SuperAdminButton variant="outline" onClick={onClose}>
            Annuler
          </SuperAdminButton>
          <SuperAdminButton variant="primary" onClick={handleSave} loading={loading}>
            <Save className="w-4 h-4 mr-2" />
            Enregistrer
          </SuperAdminButton>
        </div>
      </div>
    </div>
  );
};
