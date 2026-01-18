import React, { useState } from 'react';
import { X, User, Mail, Phone, Save, Camera } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { SuperAdminButton, SuperAdminInput } from '../ui/SuperAdmin';
import { clsx } from 'clsx';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({ isOpen, onClose }) => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    phone: user?.phone || '',
    bio: ''
  });

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfileImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    setLoading(true);
    // TODO: Implement save logic
    setTimeout(() => {
      setLoading(false);
      setIsEditing(false);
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
              <h2 className="text-lg font-bold">Mon Profil</h2>
              <p className="text-xs text-white/90">Gérer vos informations personnelles</p>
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
          {/* Avatar Section */}
          <div className="flex items-center gap-4">
            <div className="relative group">
              <div className="w-20 h-20 rounded bg-gradient-to-br from-primary to-accent p-1 shadow-lg">
                <div className="w-full h-full rounded bg-white flex items-center justify-center overflow-hidden">
                  {profileImage ? (
                    <img src={profileImage} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-br from-primary to-accent">
                      {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
                    </span>
                  )}
                </div>
              </div>
              <label
                htmlFor="avatar-upload"
                className="absolute -bottom-1 -right-1 w-7 h-7 bg-primary text-white rounded flex items-center justify-center shadow-lg hover:scale-110 transition-transform cursor-pointer"
              >
                <Camera className="w-4 h-4" />
                <input
                  id="avatar-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
            </div>
            <div>
              <h3 className="text-base font-bold text-text">{user?.firstName} {user?.lastName}</h3>
              <p className="text-sm text-text-muted">{user?.email}</p>
              <div className="flex items-center gap-2 mt-2">
                <div className="w-2 h-2 rounded-full bg-success animate-pulse"></div>
                <span className="text-sm text-success font-medium">En ligne</span>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <SuperAdminInput
                label="Prénom"
                value={formData.firstName}
                onChange={(e) => setFormData(prev => ({ ...prev, firstName: e.target.value }))}
                disabled={!isEditing}
              />
              <SuperAdminInput
                label="Nom de famille"
                value={formData.lastName}
                onChange={(e) => setFormData(prev => ({ ...prev, lastName: e.target.value }))}
                disabled={!isEditing}
              />
              <SuperAdminInput
                label="Email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                disabled={!isEditing}
                icon={Mail}
              />
              <SuperAdminInput
                label="Téléphone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                disabled={!isEditing}
                placeholder="+243 XXX XXX XXX"
                icon={Phone}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-text-muted mb-2">Bio</label>
              <textarea
                value={formData.bio}
                onChange={(e) => setFormData(prev => ({ ...prev, bio: e.target.value }))}
                disabled={!isEditing}
                rows={4}
                className="w-full px-3 py-2 bg-surface-variant border border-border rounded text-text text-sm transition-all outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary disabled:opacity-50 disabled:cursor-not-allowed resize-none"
                placeholder="Quelques mots sur vous..."
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-surface-variant border-t border-border p-3 flex justify-end gap-2">
          {isEditing ? (
            <>
              <SuperAdminButton variant="outline" onClick={() => setIsEditing(false)}>
                Annuler
              </SuperAdminButton>
              <SuperAdminButton variant="primary" onClick={handleSave} loading={loading}>
                <Save className="w-4 h-4 mr-2" />
                Enregistrer
              </SuperAdminButton>
            </>
          ) : (
            <SuperAdminButton variant="primary" onClick={() => setIsEditing(true)}>
              <User className="w-4 h-4 mr-2" />
              Modifier
            </SuperAdminButton>
          )}
        </div>
      </div>
    </div>
  );
};
