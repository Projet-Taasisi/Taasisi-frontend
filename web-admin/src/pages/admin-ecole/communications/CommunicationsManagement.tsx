import React, { useState } from 'react';
import { MessageSquare, Megaphone, Bell, Users, TrendingUp } from 'lucide-react';
import { useAdminEcoleAuth } from '../../../hooks/admin-ecole/useAdminEcoleAuth';
import Messagerie from './Messagerie';
import Annonces from './Annonces';
import Notifications from './Notifications';
import Parents from './Parents';
import { AdminEcoleBadge } from '../../../components/ui/AdminEcole/AdminEcoleBadge';

type CommunicationView = 'dashboard' | 'messagerie' | 'annonces' | 'notifications' | 'parents';

const CommunicationsManagement: React.FC = () => {
  useAdminEcoleAuth();
  const [currentView, setCurrentView] = useState<CommunicationView>('dashboard');

  // Données fictives pour le tableau de bord
  const dashboardStats = {
    messagesNonLus: 8,
    annoncesActives: 12,
    notificationsEnvoyees: 156,
    tauxLecture: 87.3,
    conversationsActives: 15,
    annoncesUrgentes: 2
  };

  const handleNewMessage = () => {
    // TODO: Implémenter la création de message
    alert('Fonctionnalité à implémenter : Nouveau message');
  };


  const handleAddAnnonce = () => {
    // TODO: Implémenter la création d'annonce
    alert('Fonctionnalité à implémenter : Nouvelle annonce');
  };

  const handleEditAnnonce = (annonce: { titre: string }) => {
    // TODO: Implémenter l'édition d'annonce
    alert(`Fonctionnalité à implémenter : Modifier l'annonce ${annonce.titre}`);
  };

  const handleDeleteAnnonce = (annonce: { titre: string }) => {
    // TODO: Implémenter la suppression d'annonce
    if (confirm(`Êtes-vous sûr de vouloir supprimer l'annonce "${annonce.titre}" ?`)) {
      alert('Fonctionnalité à implémenter : Supprimer l\'annonce');
    }
  };

  const handleViewAnnonce = (annonce: { titre: string }) => {
    // TODO: Implémenter la vue détaillée de l'annonce
    alert(`Fonctionnalité à implémenter : Voir les détails de l'annonce ${annonce.titre}`);
  };

  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Statistiques principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Messages non lus</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {dashboardStats.messagesNonLus}
              </p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900/50 rounded-lg">
              <MessageSquare className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Annonces actives</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {dashboardStats.annoncesActives}
              </p>
              {dashboardStats.annoncesUrgentes > 0 && (
                <p className="text-sm text-red-600 dark:text-red-400">
                  {dashboardStats.annoncesUrgentes} urgentes
                </p>
              )}
            </div>
            <div className="p-3 bg-orange-100 dark:bg-orange-900/50 rounded-lg">
              <Megaphone className="h-6 w-6 text-orange-600 dark:text-orange-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Notifications envoyées</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {dashboardStats.notificationsEnvoyees}
              </p>
              <p className="text-sm text-green-600 dark:text-green-400">Ce mois</p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900/50 rounded-lg">
              <Bell className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Taux de lecture</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {dashboardStats.tauxLecture}%
              </p>
              <p className="text-sm text-blue-600 dark:text-blue-400">
                {dashboardStats.conversationsActives} conversations
              </p>
            </div>
            <div className="p-3 bg-purple-100 dark:bg-purple-900/50 rounded-lg">
              <TrendingUp className="h-6 w-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Actions rapides */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Actions rapides</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            onClick={() => setCurrentView('messagerie')}
            className="flex items-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
          >
            <MessageSquare className="h-8 w-8 text-blue-600 dark:text-blue-400 mr-3" />
            <div className="text-left">
              <div className="font-medium text-blue-900 dark:text-blue-100">Messagerie</div>
              <div className="text-sm text-blue-700 dark:text-blue-300">Chat interne</div>
            </div>
          </button>

          <button
            onClick={() => setCurrentView('annonces')}
            className="flex items-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg hover:bg-orange-100 dark:hover:bg-orange-900/30 transition-colors"
          >
            <Megaphone className="h-8 w-8 text-orange-600 dark:text-orange-400 mr-3" />
            <div className="text-left">
              <div className="font-medium text-orange-900 dark:text-orange-100">Annonces</div>
              <div className="text-sm text-orange-700 dark:text-orange-300">Communications officielles</div>
            </div>
          </button>

          <button
            onClick={() => setCurrentView('notifications')}
            className="flex items-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors"
          >
            <Bell className="h-8 w-8 text-green-600 dark:text-green-400 mr-3" />
            <div className="text-left">
              <div className="font-medium text-green-900 dark:text-green-100">Notifications</div>
              <div className="text-sm text-green-700 dark:text-green-300">Alertes système</div>
            </div>
          </button>

          <button
            onClick={() => setCurrentView('parents')}
            className="flex items-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors"
          >
            <Users className="h-8 w-8 text-purple-600 dark:text-purple-400 mr-3" />
            <div className="text-left">
              <div className="font-medium text-purple-900 dark:text-purple-100">Parents</div>
              <div className="text-sm text-purple-700 dark:text-purple-300">Communication parents</div>
            </div>
          </button>
        </div>
      </div>

      {/* Activité récente */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Activité récente</h3>
        <div className="space-y-4">
          <div className="flex items-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <MessageSquare className="h-5 w-5 text-blue-600 dark:text-blue-400 mr-3" />
            <div className="flex-1">
              <p className="text-sm font-medium text-blue-900 dark:text-blue-100">
                Nouveau message de Marie Tshiala
              </p>
              <p className="text-xs text-blue-700 dark:text-blue-300">Il y a 5 minutes</p>
            </div>
            <AdminEcoleBadge variant="info">Nouveau</AdminEcoleBadge>
          </div>
          
          <div className="flex items-center p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
            <Megaphone className="h-5 w-5 text-orange-600 dark:text-orange-400 mr-3" />
            <div className="flex-1">
              <p className="text-sm font-medium text-orange-900 dark:text-orange-100">
                Annonce "Alerte sécurité" publiée
              </p>
              <p className="text-xs text-orange-700 dark:text-orange-300">Il y a 2 heures</p>
            </div>
            <AdminEcoleBadge variant="error">Urgent</AdminEcoleBadge>
          </div>

          <div className="flex items-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <Bell className="h-5 w-5 text-green-600 dark:text-green-400 mr-3" />
            <div className="flex-1">
              <p className="text-sm font-medium text-green-900 dark:text-green-100">
                156 notifications envoyées aux parents
              </p>
              <p className="text-xs text-green-700 dark:text-green-300">Il y a 1 jour</p>
            </div>
            <AdminEcoleBadge variant="success">Envoyé</AdminEcoleBadge>
          </div>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (currentView) {
      case 'messagerie':
        return (
          <Messagerie
            onNewMessage={handleNewMessage}
          />
        );
      case 'annonces':
        return (
          <Annonces
            onAdd={handleAddAnnonce}
            onEdit={handleEditAnnonce}
            onDelete={handleDeleteAnnonce}
            onView={handleViewAnnonce}
          />
        );
      case 'notifications':
        return <Notifications />;
      case 'parents':
        return <Parents />;
      default:
        return renderDashboard();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-800 rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <MessageSquare className="h-8 w-8 mr-3" />
            <div>
              <h1 className="text-3xl font-bold">Communications</h1>
              <p className="text-blue-100 mt-2">
                Gérer les messages, annonces et notifications
              </p>
            </div>
          </div>
          
          {/* Navigation */}
          <div className="hidden md:flex space-x-2">
            <button
              onClick={() => setCurrentView('dashboard')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                currentView === 'dashboard'
                  ? 'bg-white text-blue-600'
                  : 'text-blue-100 hover:bg-blue-700'
              }`}
            >
              Tableau de bord
            </button>
            <button
              onClick={() => setCurrentView('messagerie')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                currentView === 'messagerie'
                  ? 'bg-white text-blue-600'
                  : 'text-blue-100 hover:bg-blue-700'
              }`}
            >
              Messagerie
            </button>
            <button
              onClick={() => setCurrentView('annonces')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                currentView === 'annonces'
                  ? 'bg-white text-blue-600'
                  : 'text-blue-100 hover:bg-blue-700'
              }`}
            >
              Annonces
            </button>
            <button
              onClick={() => setCurrentView('notifications')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                currentView === 'notifications'
                  ? 'bg-white text-blue-600'
                  : 'text-blue-100 hover:bg-blue-700'
              }`}
            >
              Notifications
            </button>
            <button
              onClick={() => setCurrentView('parents')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                currentView === 'parents'
                  ? 'bg-white text-blue-600'
                  : 'text-blue-100 hover:bg-blue-700'
              }`}
            >
              Parents
            </button>
          </div>
        </div>
      </div>

      {/* Navigation mobile */}
      <div className="md:hidden bg-white dark:bg-slate-800 rounded-2xl p-4 border border-gray-200 dark:border-slate-700 shadow-sm">
        <div className="flex space-x-2 overflow-x-auto">
          {[
            { key: 'dashboard', label: 'Tableau de bord' },
            { key: 'messagerie', label: 'Messagerie' },
            { key: 'annonces', label: 'Annonces' },
            { key: 'notifications', label: 'Notifications' },
            { key: 'parents', label: 'Parents' }
          ].map((item) => (
            <button
              key={item.key}
              onClick={() => setCurrentView(item.key as CommunicationView)}
              className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
                currentView === item.key
                  ? 'bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Contenu */}
      {renderContent()}
    </div>
  );
};

export default CommunicationsManagement;
