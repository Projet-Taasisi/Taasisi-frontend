import React, { useState } from 'react';
import { Calculator, DollarSign, CreditCard, TrendingUp, FileText, Users, AlertTriangle } from 'lucide-react';
import { useAdminEcoleAuth } from '../../../hooks/admin-ecole/useAdminEcoleAuth';
import FraisScolaires from './FraisScolaires';
import Paiements from './Paiements';
import Depenses from './Depenses';
import Rapports from './Rapports';
import { AdminEcoleBadge } from '../../../components/ui/AdminEcole/AdminEcoleBadge';

type ComptabiliteView = 'dashboard' | 'frais' | 'paiements' | 'factures' | 'depenses' | 'rapports';

const ComptabiliteManagement: React.FC = () => {
  useAdminEcoleAuth();
  const [currentView, setCurrentView] = useState<ComptabiliteView>('dashboard');

  // Données fictives pour le tableau de bord
  const dashboardStats = {
    recettesTotales: 2450000,
    recettesMois: 450000,
    paiementsEnAttente: 15,
    montantEnAttente: 375000,
    elevesAJour: 85,
    elevesEnRetard: 12,
    tauxRecouvrement: 87.6
  };

  const formatMontant = (montant: number) => {
    return new Intl.NumberFormat('fr-CD', {
      style: 'currency',
      currency: 'CDF',
      minimumFractionDigits: 0
    }).format(montant);
  };

  const handleAddFrais = () => {
    // TODO: Implémenter la création de frais
    alert('Fonctionnalité à implémenter : Créer un nouveau frais');
  };

  const handleEditFrais = (frais: { id: string; nom: string }) => {
    // TODO: Implémenter l'édition de frais
    alert(`Fonctionnalité à implémenter : Modifier le frais ${frais.nom}`);
  };

  const handleDeleteFrais = (frais: { id: string; nom: string }) => {
    // TODO: Implémenter la suppression de frais
    if (confirm(`Êtes-vous sûr de vouloir supprimer le frais "${frais.nom}" ?`)) {
      alert('Fonctionnalité à implémenter : Supprimer le frais');
    }
  };

  const handleAddPaiement = () => {
    // TODO: Implémenter l'ajout de paiement
    alert('Fonctionnalité à implémenter : Enregistrer un nouveau paiement');
  };

  const handleViewPaiement = (paiement: { id: string; reference?: string }) => {
    // TODO: Implémenter la vue détaillée du paiement
    alert(`Fonctionnalité à implémenter : Voir les détails du paiement ${paiement.reference || paiement.id}`);
  };

  const handleEditPaiement = (paiement: { id: string; reference?: string }) => {
    // TODO: Implémenter l'édition de paiement
    alert(`Fonctionnalité à implémenter : Modifier le paiement ${paiement.reference || paiement.id}`);
  };

  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Statistiques principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Recettes totales</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {formatMontant(dashboardStats.recettesTotales)}
              </p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900/50 rounded-lg">
              <TrendingUp className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Ce mois</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {formatMontant(dashboardStats.recettesMois)}
              </p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900/50 rounded-lg">
              <DollarSign className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">En attente</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {formatMontant(dashboardStats.montantEnAttente)}
              </p>
              <p className="text-sm text-orange-600 dark:text-orange-400">
                {dashboardStats.paiementsEnAttente} paiements
              </p>
            </div>
            <div className="p-3 bg-orange-100 dark:bg-orange-900/50 rounded-lg">
              <AlertTriangle className="h-6 w-6 text-orange-600 dark:text-orange-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Taux de recouvrement</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {dashboardStats.tauxRecouvrement}%
              </p>
              <p className="text-sm text-green-600 dark:text-green-400">
                {dashboardStats.elevesAJour} élèves à jour
              </p>
            </div>
            <div className="p-3 bg-emerald-100 dark:bg-emerald-900/50 rounded-lg">
              <Users className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Actions rapides */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Actions rapides</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            onClick={() => setCurrentView('frais')}
            className="flex items-center p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg hover:bg-emerald-100 dark:hover:bg-emerald-900/30 transition-colors"
          >
            <DollarSign className="h-8 w-8 text-emerald-600 dark:text-emerald-400 mr-3" />
            <div className="text-left">
              <div className="font-medium text-emerald-900 dark:text-emerald-100">Frais scolaires</div>
              <div className="text-sm text-emerald-700 dark:text-emerald-300">Gérer les tarifs</div>
            </div>
          </button>

          <button
            onClick={() => setCurrentView('paiements')}
            className="flex items-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
          >
            <CreditCard className="h-8 w-8 text-blue-600 dark:text-blue-400 mr-3" />
            <div className="text-left">
              <div className="font-medium text-blue-900 dark:text-blue-100">Paiements</div>
              <div className="text-sm text-blue-700 dark:text-blue-300">Suivi des paiements</div>
            </div>
          </button>

          <button
            onClick={() => setCurrentView('factures')}
            className="flex items-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors"
          >
            <FileText className="h-8 w-8 text-purple-600 dark:text-purple-400 mr-3" />
            <div className="text-left">
              <div className="font-medium text-purple-900 dark:text-purple-100">Factures</div>
              <div className="text-sm text-purple-700 dark:text-purple-300">Génération factures</div>
            </div>
          </button>

          <button
            onClick={() => setCurrentView('rapports')}
            className="flex items-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg hover:bg-orange-100 dark:hover:bg-orange-900/30 transition-colors"
          >
            <TrendingUp className="h-8 w-8 text-orange-600 dark:text-orange-400 mr-3" />
            <div className="text-left">
              <div className="font-medium text-orange-900 dark:text-orange-100">Rapports</div>
              <div className="text-sm text-orange-700 dark:text-orange-300">Analytics financiers</div>
            </div>
          </button>
        </div>
      </div>

      {/* Alertes et notifications */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Alertes</h3>
        <div className="space-y-3">
          <div className="flex items-center p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
            <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400 mr-3" />
            <div className="flex-1">
              <p className="text-sm font-medium text-red-900 dark:text-red-100">
                {dashboardStats.elevesEnRetard} élèves ont des paiements en retard
              </p>
            </div>
            <AdminEcoleBadge variant="error">{dashboardStats.elevesEnRetard}</AdminEcoleBadge>
          </div>
          
          <div className="flex items-center p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
            <CreditCard className="h-5 w-5 text-orange-600 dark:text-orange-400 mr-3" />
            <div className="flex-1">
              <p className="text-sm font-medium text-orange-900 dark:text-orange-100">
                {dashboardStats.paiementsEnAttente} paiements en attente de validation
              </p>
            </div>
            <AdminEcoleBadge variant="warning">{dashboardStats.paiementsEnAttente}</AdminEcoleBadge>
          </div>
        </div>
      </div>
    </div>
  );

  const renderPlaceholder = (title: string, description: string) => (
    <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 border border-gray-200 dark:border-slate-700 shadow-sm">
      <div className="text-center">
        <Calculator className="h-16 w-16 mx-auto text-gray-400 dark:text-gray-500 mb-4" />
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
      case 'frais':
        return (
          <FraisScolaires
            onAdd={handleAddFrais}
            onEdit={handleEditFrais}
            onDelete={handleDeleteFrais}
          />
        );
      case 'paiements':
        return (
          <Paiements
            onAdd={handleAddPaiement}
            onView={handleViewPaiement}
            onEdit={handleEditPaiement}
          />
        );
      case 'factures':
        return renderPlaceholder('Factures', 'Génération et gestion des factures');
      case 'depenses':
        return <Depenses />;
      case 'rapports':
        return <Rapports />;
      default:
        return renderDashboard();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-emerald-800 rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Calculator className="h-8 w-8 mr-3" />
            <div>
              <h1 className="text-3xl font-bold">Comptabilité</h1>
              <p className="text-emerald-100 mt-2">
                Gérer les frais, factures et paiements de l'école
              </p>
            </div>
          </div>
          
          {/* Navigation */}
          <div className="hidden md:flex space-x-2">
            <button
              onClick={() => setCurrentView('dashboard')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                currentView === 'dashboard'
                  ? 'bg-white text-emerald-600'
                  : 'text-emerald-100 hover:bg-emerald-700'
              }`}
            >
              Tableau de bord
            </button>
            <button
              onClick={() => setCurrentView('frais')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                currentView === 'frais'
                  ? 'bg-white text-emerald-600'
                  : 'text-emerald-100 hover:bg-emerald-700'
              }`}
            >
              Frais
            </button>
            <button
              onClick={() => setCurrentView('paiements')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                currentView === 'paiements'
                  ? 'bg-white text-emerald-600'
                  : 'text-emerald-100 hover:bg-emerald-700'
              }`}
            >
              Paiements
            </button>
          </div>
        </div>
      </div>

      {/* Navigation mobile */}
      <div className="md:hidden bg-white dark:bg-slate-800 rounded-2xl p-4 border border-gray-200 dark:border-slate-700 shadow-sm">
        <div className="flex space-x-2 overflow-x-auto">
          {[
            { key: 'dashboard', label: 'Tableau de bord' },
            { key: 'frais', label: 'Frais' },
            { key: 'paiements', label: 'Paiements' },
            { key: 'factures', label: 'Factures' },
            { key: 'rapports', label: 'Rapports' }
          ].map((item) => (
            <button
              key={item.key}
              onClick={() => setCurrentView(item.key as ComptabiliteView)}
              className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
                currentView === item.key
                  ? 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400'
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

export default ComptabiliteManagement;
