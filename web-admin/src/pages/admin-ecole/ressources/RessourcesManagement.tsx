import React, { useState } from 'react';
import { Package, Archive, MapPin, Wrench, BarChart3, TrendingUp } from 'lucide-react';
import { useAdminEcoleAuth } from '../../../hooks/admin-ecole/useAdminEcoleAuth';
import Inventaire from './Inventaire';
import Salles from './Salles';
import Maintenance from './Maintenance';
import Stocks from './Stocks';
import Rapports from './Rapports';
import AdminEcoleBadge from '../../../components/ui/admin-ecole/AdminEcoleBadge';

type RessourcesView = 'dashboard' | 'inventaire' | 'salles' | 'maintenance' | 'stocks' | 'rapports';

const RessourcesManagement: React.FC = () => {
  const { user } = useAdminEcoleAuth();
  const [currentView, setCurrentView] = useState<RessourcesView>('dashboard');

  // Données fictives pour le tableau de bord
  const dashboardStats = {
    totalEquipements: 245,
    equipementsEnPanne: 8,
    sallesDisponibles: 18,
    sallesOccupees: 12,
    maintenancesPrevues: 5,
    stocksFaibles: 12,
    valeurInventaire: 2850000
  };

  const handleAddEquipement = () => {
    alert('Fonctionnalité à implémenter : Ajouter un équipement');
  };

  const handleEditEquipement = (equipement: any) => {
    alert(`Fonctionnalité à implémenter : Modifier l'équipement ${equipement.nom}`);
  };

  const handleDeleteEquipement = (equipement: any) => {
    if (confirm(`Êtes-vous sûr de vouloir supprimer l'équipement "${equipement.nom}" ?`)) {
      alert('Fonctionnalité à implémenter : Supprimer l\'équipement');
    }
  };

  const handleReserveSalle = (salle: any) => {
    alert(`Fonctionnalité à implémenter : Réserver la salle ${salle.nom}`);
  };

  const handleEditSalle = (salle: any) => {
    alert(`Fonctionnalité à implémenter : Modifier la salle ${salle.nom}`);
  };

  const formatMontant = (montant: number) => {
    return new Intl.NumberFormat('fr-CD', {
      style: 'currency',
      currency: 'CDF',
      minimumFractionDigits: 0
    }).format(montant);
  };

  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Statistiques principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total équipements</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {dashboardStats.totalEquipements}
              </p>
              {dashboardStats.equipementsEnPanne > 0 && (
                <p className="text-sm text-red-600 dark:text-red-400">
                  {dashboardStats.equipementsEnPanne} en panne
                </p>
              )}
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900/50 rounded-lg">
              <Package className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Salles disponibles</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {dashboardStats.sallesDisponibles}
              </p>
              <p className="text-sm text-green-600 dark:text-green-400">
                {dashboardStats.sallesOccupees} occupées
              </p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900/50 rounded-lg">
              <MapPin className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Maintenances prévues</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {dashboardStats.maintenancesPrevues}
              </p>
              <p className="text-sm text-orange-600 dark:text-orange-400">Cette semaine</p>
            </div>
            <div className="p-3 bg-orange-100 dark:bg-orange-900/50 rounded-lg">
              <Wrench className="h-6 w-6 text-orange-600 dark:text-orange-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Valeur inventaire</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {formatMontant(dashboardStats.valeurInventaire)}
              </p>
              <p className="text-sm text-purple-600 dark:text-purple-400">
                {dashboardStats.stocksFaibles} stocks faibles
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
            onClick={() => setCurrentView('inventaire')}
            className="flex items-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
          >
            <Package className="h-8 w-8 text-blue-600 dark:text-blue-400 mr-3" />
            <div className="text-left">
              <div className="font-medium text-blue-900 dark:text-blue-100">Inventaire</div>
              <div className="text-sm text-blue-700 dark:text-blue-300">Gérer les équipements</div>
            </div>
          </button>

          <button
            onClick={() => setCurrentView('salles')}
            className="flex items-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors"
          >
            <MapPin className="h-8 w-8 text-green-600 dark:text-green-400 mr-3" />
            <div className="text-left">
              <div className="font-medium text-green-900 dark:text-green-100">Salles</div>
              <div className="text-sm text-green-700 dark:text-green-300">Gestion des espaces</div>
            </div>
          </button>

          <button
            onClick={() => setCurrentView('maintenance')}
            className="flex items-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg hover:bg-orange-100 dark:hover:bg-orange-900/30 transition-colors"
          >
            <Wrench className="h-8 w-8 text-orange-600 dark:text-orange-400 mr-3" />
            <div className="text-left">
              <div className="font-medium text-orange-900 dark:text-orange-100">Maintenance</div>
              <div className="text-sm text-orange-700 dark:text-orange-300">Suivi réparations</div>
            </div>
          </button>

          <button
            onClick={() => setCurrentView('rapports')}
            className="flex items-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors"
          >
            <BarChart3 className="h-8 w-8 text-purple-600 dark:text-purple-400 mr-3" />
            <div className="text-left">
              <div className="font-medium text-purple-900 dark:text-purple-100">Rapports</div>
              <div className="text-sm text-purple-700 dark:text-purple-300">Analytics ressources</div>
            </div>
          </button>
        </div>
      </div>

      {/* Alertes et notifications */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Alertes</h3>
        <div className="space-y-3">
          <div className="flex items-center p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
            <Package className="h-5 w-5 text-red-600 dark:text-red-400 mr-3" />
            <div className="flex-1">
              <p className="text-sm font-medium text-red-900 dark:text-red-100">
                {dashboardStats.equipementsEnPanne} équipements nécessitent une réparation
              </p>
            </div>
            <AdminEcoleBadge variant="error">{dashboardStats.equipementsEnPanne}</AdminEcoleBadge>
          </div>
          
          <div className="flex items-center p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
            <Archive className="h-5 w-5 text-orange-600 dark:text-orange-400 mr-3" />
            <div className="flex-1">
              <p className="text-sm font-medium text-orange-900 dark:text-orange-100">
                {dashboardStats.stocksFaibles} articles ont un stock faible
              </p>
            </div>
            <AdminEcoleBadge variant="warning">{dashboardStats.stocksFaibles}</AdminEcoleBadge>
          </div>

          <div className="flex items-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <Wrench className="h-5 w-5 text-blue-600 dark:text-blue-400 mr-3" />
            <div className="flex-1">
              <p className="text-sm font-medium text-blue-900 dark:text-blue-100">
                {dashboardStats.maintenancesPrevues} maintenances programmées cette semaine
              </p>
            </div>
            <AdminEcoleBadge variant="info">{dashboardStats.maintenancesPrevues}</AdminEcoleBadge>
          </div>
        </div>
      </div>
    </div>
  );

  const renderPlaceholder = (title: string, description: string) => (
    <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 border border-gray-200 dark:border-slate-700 shadow-sm">
      <div className="text-center">
        <Package className="h-16 w-16 mx-auto text-gray-400 dark:text-gray-500 mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{title}</h3>
        <p className="text-gray-600 dark:text-gray-400">{description}</p>
        <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
          Cette fonctionnalité sera développée prochainement.
        </p>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (currentView) {
      case 'inventaire':
        return (
          <Inventaire
            onAdd={handleAddEquipement}
            onEdit={handleEditEquipement}
            onDelete={handleDeleteEquipement}
          />
        );
      case 'salles':
        return (
          <Salles
            onReserve={handleReserveSalle}
            onEdit={handleEditSalle}
          />
        );
      case 'maintenance':
        return <Maintenance />;
      case 'stocks':
        return <Stocks />;
      case 'rapports':
        return <Rapports />;
      default:
        return renderDashboard();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-800 rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Package className="h-8 w-8 mr-3" />
            <div>
              <h1 className="text-3xl font-bold">Ressources</h1>
              <p className="text-purple-100 mt-2">
                Gérer l'inventaire, les salles et les équipements
              </p>
            </div>
          </div>
          
          {/* Navigation */}
          <div className="hidden md:flex space-x-2">
            <button
              onClick={() => setCurrentView('dashboard')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                currentView === 'dashboard'
                  ? 'bg-white text-purple-600'
                  : 'text-purple-100 hover:bg-purple-700'
              }`}
            >
              Tableau de bord
            </button>
            <button
              onClick={() => setCurrentView('inventaire')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                currentView === 'inventaire'
                  ? 'bg-white text-purple-600'
                  : 'text-purple-100 hover:bg-purple-700'
              }`}
            >
              Inventaire
            </button>
            <button
              onClick={() => setCurrentView('salles')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                currentView === 'salles'
                  ? 'bg-white text-purple-600'
                  : 'text-purple-100 hover:bg-purple-700'
              }`}
            >
              Salles
            </button>
          </div>
        </div>
      </div>

      {/* Navigation mobile */}
      <div className="md:hidden bg-white dark:bg-slate-800 rounded-2xl p-4 border border-gray-200 dark:border-slate-700 shadow-sm">
        <div className="flex space-x-2 overflow-x-auto">
          {[
            { key: 'dashboard', label: 'Tableau de bord' },
            { key: 'inventaire', label: 'Inventaire' },
            { key: 'salles', label: 'Salles' },
            { key: 'maintenance', label: 'Maintenance' },
            { key: 'stocks', label: 'Stocks' },
            { key: 'rapports', label: 'Rapports' }
          ].map((item) => (
            <button
              key={item.key}
              onClick={() => setCurrentView(item.key as RessourcesView)}
              className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
                currentView === item.key
                  ? 'bg-purple-100 dark:bg-purple-900/50 text-purple-600 dark:text-purple-400'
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

export default RessourcesManagement;
