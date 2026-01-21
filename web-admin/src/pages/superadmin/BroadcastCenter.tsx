/**
 * 📢 BROADCAST CENTER - Centre d'annonces système
 * 
 * Page de gestion des broadcasts avec :
 * - Envoi d'annonces à toutes les écoles
 * - Filtrage par province, pack
 * - Historique des broadcasts envoyés
 * - Statistiques de délivrance
 * 
 * @author Taasisi Team
 * @version 1.0.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Megaphone, 
  Send, 
  CheckCircle, 
  AlertTriangle,
  School,
  Mail,
  MessageCircle,
  Loader2,
  Plus,
  X,
} from 'lucide-react';
import {
  SuperAdminCard,
  SuperAdminButton,
  SuperAdminStats
} from '../../components/ui/SuperAdmin';

import type { Broadcast, BroadcastType, ProvinceRDC, PackAbonnement, CanalBroadcast } from '../../types/superadmin';
import { BroadcastService } from '../../services/EcoleService';

// =============================================================================
// TYPES LOCAUX
// =============================================================================

interface BroadcastFormData {
  titre: string;
  message: string;
  type: BroadcastType;
  canaux: CanalBroadcast[];
  cible: {
    toutes_ecoles: boolean;
    provinces?: ProvinceRDC[];
    packs?: PackAbonnement[];
  };
}

// Types locaux déjà définis ci-dessus

// =============================================================================
// COMPOSANT
// =============================================================================

const BroadcastCenter: React.FC = () => {
  // États
  const [broadcasts, setBroadcasts] = useState<(Broadcast & { stats?: { envoyes: number; echecs: number } })[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Formulaire
  const [form, setForm] = useState<BroadcastFormData>({
    titre: '',
    message: '',
    type: 'info',
    canaux: ['email', 'in_app'],
    cible: { toutes_ecoles: true },
  });

  // =============================================================================
  // CHARGEMENT
  // =============================================================================

  // Fonction de chargement des broadcasts depuis l'API
  const fetchBroadcasts = async () => {
    setLoading(true);
    try {
      const data = await BroadcastService.getHistory();
      setBroadcasts(data);
    } catch (error) {
      console.error('Erreur chargement broadcasts:', error);
      setBroadcasts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBroadcasts();
  }, []);

  // =============================================================================
  // HELPERS
  // =============================================================================

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getTypeColor = (type: BroadcastType) => {
    switch (type) {
      case 'info': return 'bg-blue-100 text-blue-800';
      case 'urgent': return 'bg-red-100 text-red-800';
      case 'maintenance': return 'bg-amber-100 text-amber-800';
      case 'promo': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeLabel = (type: BroadcastType) => {
    const labels = {
      'info': 'Information',
      'urgent': 'Urgent',
      'maintenance': 'Maintenance',
      'promo': 'Promotion',
    };
    return labels[type] || type;
  };

  // =============================================================================
  // HANDLERS
  // =============================================================================

  const handleFormChange = <K extends keyof BroadcastFormData>(key: K, value: BroadcastFormData[K]) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async () => {
    // Validation de base
    if (!form.titre.trim() || !form.message.trim()) {
      setError('Le titre et le message sont obligatoires.');
      return;
    }

    // Validation des canaux
    if (form.canaux.length === 0) {
      setError('Veuillez sélectionner au moins un canal de diffusion.');
      return;
    }

    // Validation de la cible si non globale
    if (!form.cible.toutes_ecoles) {
      const hasProvinces = (form.cible.provinces?.length || 0) > 0;
      const hasPacks = (form.cible.packs?.length || 0) > 0;
      
      if (!hasProvinces && !hasPacks) {
        setError('Veuillez sélectionner au moins une province ou un pack pour un envoi ciblé.');
        return;
      }
    }

    setSending(true);
    setError(null);

    try {
      // Appel API
      await BroadcastService.send({
        titre: form.titre,
        message: form.message,
        type: form.type,
        canaux: form.canaux,
        cible: form.cible,
      });

      // Recharger la liste depuis l'API
      fetchBroadcasts();
      setShowCreateModal(false);
      
      // Reset formulaire
      setForm({
        titre: '',
        message: '',
        type: 'info',
        canaux: ['email', 'in_app'],
        cible: { toutes_ecoles: true },
      });
    } catch (err: unknown) {
      console.error('Erreur envoi broadcast:', err);
      const detail = (err as { response?: { data?: { detail?: string } } }).response?.data?.detail;
      setError(typeof detail === 'string' ? detail : 'Erreur lors de l\'envoi du broadcast.');
    } finally {
      setSending(false);
    }
  };

  const toggleCanal = (canal: CanalBroadcast) => {
    setForm(prev => ({
      ...prev,
      canaux: prev.canaux.includes(canal)
        ? prev.canaux.filter(c => c !== canal)
        : [...prev.canaux, canal],
    }));
  };

  // =============================================================================
  // STATISTIQUES
  // =============================================================================

  const stats = {
    total: broadcasts.length,
    envoyes: broadcasts.reduce((sum, b) => sum + (b.stats?.envoyes || 0), 0),
    echecs: broadcasts.reduce((sum, b) => sum + (b.stats?.echecs || 0), 0),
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
            <Megaphone className="w-8 h-8 mr-3 text-orange-600" />
            Centre de Broadcast
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Envoyez des annonces à toutes les écoles
          </p>
        </div>
        <SuperAdminButton 
          variant="primary" 
          icon={Plus}
          onClick={() => setShowCreateModal(true)}
        >
          Nouvelle Annonce
        </SuperAdminButton>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SuperAdminStats
          title="Total Broadcasts"
          value={stats.total}
          icon={Megaphone}
          variant="default"
        />
        <SuperAdminStats
          title="Messages Envoyés"
          value={stats.envoyes}
          icon={CheckCircle}
          variant="success"
        />
        <SuperAdminStats
          title="Échecs de Livraison"
          value={stats.echecs}
          icon={AlertTriangle}
          variant="error"
        />
      </div>

      {/* Liste des broadcasts */}
      <SuperAdminCard>
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold">Historique des annonces</h2>
        </div>
        
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-orange-600" />
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {broadcasts.map((broadcast) => (
              <div key={broadcast.id} className="p-6 hover:bg-gray-50">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium ${getTypeColor(broadcast.type)}`}>
                        {getTypeLabel(broadcast.type)}
                      </span>
                      <span className="text-sm text-gray-500">
                        {broadcast.date_envoi ? formatDate(broadcast.date_envoi) : 'Non envoyé'}
                      </span>
                    </div>
                    
                    <h3 className="text-lg font-medium text-gray-900">{broadcast.titre}</h3>
                    <p className="text-gray-600 mt-1 line-clamp-2">{broadcast.message}</p>
                    
                    {/* Canaux */}
                    <div className="flex items-center gap-2 mt-3">
                      {broadcast.canaux.includes('email') && (
                        <span className="inline-flex items-center text-xs text-gray-500">
                          <Mail className="w-3 h-3 mr-1" /> Email
                        </span>
                      )}
                      {broadcast.canaux.includes('sms') && (
                        <span className="inline-flex items-center text-xs text-gray-500">
                          <MessageCircle className="w-3 h-3 mr-1" /> SMS
                        </span>
                      )}
                      {broadcast.canaux.includes('in_app') && (
                        <span className="inline-flex items-center text-xs text-gray-500">
                          <School className="w-3 h-3 mr-1" /> In-App
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Stats */}
                  {broadcast.stats && (
                    <div className="text-right">
                      <div className="text-2xl font-bold text-gray-900">
                        {broadcast.stats.envoyes}
                      </div>
                      <div className="text-xs text-gray-500">envoyés</div>
                      {broadcast.stats.echecs > 0 && (
                        <div className="text-xs text-red-500 mt-1">
                          {broadcast.stats.echecs} échecs
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && broadcasts.length === 0 && (
          <div className="text-center py-12">
            <Megaphone className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">Aucun broadcast</h3>
            <p className="mt-1 text-sm text-gray-500">
              Créez votre première annonce pour communiquer avec les écoles.
            </p>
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
              onClick={() => setShowCreateModal(false)}
            />

            {/* Modal */}
            <div className="relative bg-white rounded-xl shadow-xl max-w-2xl w-full p-6 z-10">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold flex items-center">
                  <Megaphone className="w-5 h-5 mr-2 text-orange-600" />
                  Nouvelle Annonce
                </h2>
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Erreur visuelle */}
              {error && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg flex items-center text-sm">
                  <AlertTriangle className="w-4 h-4 mr-2 shrink-0" />
                  {error}
                </div>
              )}

              {/* Formulaire */}
              <div className="space-y-4">
                {/* Titre */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Titre de l'annonce <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.titre}
                    onChange={(e) => handleFormChange('titre', e.target.value)}
                    placeholder="Ex: Maintenance prévue ce week-end"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                {/* Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                  <div className="flex gap-2">
                    {(['info', 'urgent', 'maintenance', 'promo'] as BroadcastType[]).map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => handleFormChange('type', type)}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                          form.type === type
                            ? getTypeColor(type)
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        {getTypeLabel(type)}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={form.message}
                    onChange={(e) => handleFormChange('message', e.target.value)}
                    rows={4}
                    placeholder="Contenu de votre message..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                {/* Canaux */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Canaux de diffusion
                  </label>
                  <div className="flex gap-3">
                    {[
                      { id: 'email' as CanalBroadcast, icon: Mail, label: 'Email' },
                      { id: 'sms' as CanalBroadcast, icon: MessageCircle, label: 'SMS' },
                      { id: 'in_app' as CanalBroadcast, icon: School, label: 'In-App' },
                    ].map(({ id, icon: Icon, label }) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => toggleCanal(id)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition-colors ${
                          form.canaux.includes(id)
                            ? 'border-orange-500 bg-orange-50 text-orange-700'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Cible */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Destinataires
                  </label>
                  <div className="flex items-center gap-4">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={form.cible.toutes_ecoles}
                        onChange={(e) => setForm(prev => ({
                          ...prev,
                          cible: { ...prev.cible, toutes_ecoles: e.target.checked }
                        }))}
                        className="rounded border-gray-300 text-orange-600 focus:ring-orange-500"
                      />
                      <span className="ml-2 text-sm">Toutes les écoles</span>
                    </label>
                    <span className="text-gray-400">|</span>
                    <span className="text-sm text-gray-500">
                      {form.cible.toutes_ecoles ? 'Envoi global' : 'Sélection personnalisée'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
                <SuperAdminButton
                  variant="outline"
                  onClick={() => setShowCreateModal(false)}
                >
                  Annuler
                </SuperAdminButton>
                <SuperAdminButton
                  variant="primary"
                  icon={sending ? Loader2 : Send}
                  onClick={handleSubmit}
                  disabled={sending || !form.titre.trim() || !form.message.trim()}
                >
                  {sending ? 'Envoi en cours...' : 'Envoyer l\'annonce'}
                </SuperAdminButton>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BroadcastCenter;
