import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Package, 
  Wrench, 
  AlertTriangle,
  CheckCircle,
  Download,
  Eye,
  DollarSign,
  Clock
} from 'lucide-react';
import { useAdminEcoleAuth } from '../../../hooks/admin-ecole/useAdminEcoleAuth';

interface RapportData {
  periode: string;
  inventaire: {
    totalItems: number;
    itemsDisponibles: number;
    itemsEmpruntes: number;
    itemsEndommages: number;
    valeurTotale: number;
  };
  maintenance: {
    interventionsTotal: number;
    interventionsTerminees: number;
    interventionsEnCours: number;
    coutTotal: number;
    tempsReparationMoyen: number;
  };
  utilisation: {
    tauxUtilisation: number;
    sallesPlusUtilisees: string[];
    equipementsPlusUtilises: string[];
  };
}

const Rapports: React.FC = () => {
  useAdminEcoleAuth();
  const [selectedPeriod, setSelectedPeriod] = useState<'semaine' | 'mois' | 'trimestre' | 'annee'>('mois');
  const [selectedType, setSelectedType] = useState<'inventaire' | 'maintenance' | 'utilisation' | 'global'>('global');

  // Données mockées
  const mockRapportData: RapportData = {
    periode: 'Janvier 2024',
    inventaire: {
      totalItems: 1250,
      itemsDisponibles: 980,
      itemsEmpruntes: 180,
      itemsEndommages: 90,
      valeurTotale: 125000
    },
    maintenance: {
      interventionsTotal: 45,
      interventionsTerminees: 38,
      interventionsEnCours: 7,
      coutTotal: 15500,
      tempsReparationMoyen: 3.2
    },
    utilisation: {
      tauxUtilisation: 78.5,
      sallesPlusUtilisees: ['Laboratoire Informatique', 'Bibliothèque', 'Salle Multimédia'],
      equipementsPlusUtilises: ['Projecteurs', 'Ordinateurs portables', 'Microscopes']
    }
  };

  const evolutionData = [
    { mois: 'Sept', inventaire: 1200, maintenance: 12000, utilisation: 75 },
    { mois: 'Oct', inventaire: 1220, maintenance: 14500, utilisation: 78 },
    { mois: 'Nov', inventaire: 1235, maintenance: 13800, utilisation: 82 },
    { mois: 'Déc', inventaire: 1245, maintenance: 16200, utilisation: 79 },
    { mois: 'Jan', inventaire: 1250, maintenance: 15500, utilisation: 78.5 }
  ];

  // Fonctions de gestion
  const handleExportReport = () => {
    alert('Fonctionnalité à implémenter : Exporter le rapport');
  };

  const handleViewDetails = (type: string) => {
    alert(`Fonctionnalité à implémenter : Voir les détails ${type}`);
  };

  const handleGenerateCustomReport = () => {
    alert('Fonctionnalité à implémenter : Générer un rapport personnalisé');
  };

  // Calculs pour les indicateurs
  const tauxDisponibilite = Math.round((mockRapportData.inventaire.itemsDisponibles / mockRapportData.inventaire.totalItems) * 100);
  const tauxMaintenance = Math.round((mockRapportData.maintenance.interventionsTerminees / mockRapportData.maintenance.interventionsTotal) * 100);

  const renderGlobalDashboard = () => (
    <div className="space-y-6">
      {/* KPIs principaux */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
              <Package className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Items</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {mockRapportData.inventaire.totalItems.toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
              <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Disponibilité</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {tauxDisponibilite}%
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center">
            <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
              <Wrench className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Maintenance</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {tauxMaintenance}%
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
              <TrendingUp className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Utilisation</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {mockRapportData.utilisation.tauxUtilisation}%
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Graphiques */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Évolution de l'inventaire
          </h3>
          <div className="h-64 flex items-end justify-between space-x-2">
            {evolutionData.map((data, index) => (
              <div key={index} className="flex flex-col items-center space-y-2">
                <div 
                  className="bg-blue-500 rounded-t"
                  style={{ 
                    height: `${(data.inventaire / 1300) * 200}px`,
                    width: '40px'
                  }}
                ></div>
                <span className="text-xs text-gray-600 dark:text-gray-400">{data.mois}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Répartition des ressources
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">Disponibles</span>
              <div className="flex items-center space-x-2">
                <div className="w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div 
                    className="bg-green-500 h-2 rounded-full"
                    style={{ width: `${(mockRapportData.inventaire.itemsDisponibles / mockRapportData.inventaire.totalItems) * 100}%` }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {mockRapportData.inventaire.itemsDisponibles}
                </span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">Empruntés</span>
              <div className="flex items-center space-x-2">
                <div className="w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div 
                    className="bg-blue-500 h-2 rounded-full"
                    style={{ width: `${(mockRapportData.inventaire.itemsEmpruntes / mockRapportData.inventaire.totalItems) * 100}%` }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {mockRapportData.inventaire.itemsEmpruntes}
                </span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">Endommagés</span>
              <div className="flex items-center space-x-2">
                <div className="w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div 
                    className="bg-red-500 h-2 rounded-full"
                    style={{ width: `${(mockRapportData.inventaire.itemsEndommages / mockRapportData.inventaire.totalItems) * 100}%` }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {mockRapportData.inventaire.itemsEndommages}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tableaux de données */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Salles les plus utilisées
          </h3>
          <div className="space-y-3">
            {mockRapportData.utilisation.sallesPlusUtilisees.map((salle, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="text-sm font-medium text-gray-900 dark:text-white">{salle}</span>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {85 - index * 5}% d'utilisation
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Équipements les plus utilisés
          </h3>
          <div className="space-y-3">
            {mockRapportData.utilisation.equipementsPlusUtilises.map((equipement, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="text-sm font-medium text-gray-900 dark:text-white">{equipement}</span>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {90 - index * 8}% d'utilisation
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderInventaireReport = () => (
    <div className="space-y-6">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Rapport d'Inventaire - {mockRapportData.periode}
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <Package className="w-8 h-8 text-blue-600 dark:text-blue-400 mx-auto mb-2" />
            <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">
              {mockRapportData.inventaire.totalItems}
            </p>
            <p className="text-sm text-blue-700 dark:text-blue-300">Total des items</p>
          </div>
          
          <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <DollarSign className="w-8 h-8 text-green-600 dark:text-green-400 mx-auto mb-2" />
            <p className="text-2xl font-bold text-green-900 dark:text-green-100">
              {mockRapportData.inventaire.valeurTotale.toLocaleString()} FC
            </p>
            <p className="text-sm text-green-700 dark:text-green-300">Valeur totale</p>
          </div>
          
          <div className="text-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
            <AlertTriangle className="w-8 h-8 text-orange-600 dark:text-orange-400 mx-auto mb-2" />
            <p className="text-2xl font-bold text-orange-900 dark:text-orange-100">
              {mockRapportData.inventaire.itemsEndommages}
            </p>
            <p className="text-sm text-orange-700 dark:text-orange-300">Items endommagés</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-900">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
                  Catégorie
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
                  Total
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
                  Disponible
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
                  Emprunté
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
                  Endommagé
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
                  Valeur
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {[
                { categorie: 'Informatique', total: 450, disponible: 380, emprunte: 50, endommage: 20, valeur: 45000 },
                { categorie: 'Mobilier', total: 320, disponible: 280, emprunte: 30, endommage: 10, valeur: 32000 },
                { categorie: 'Électronique', total: 280, disponible: 220, emprunte: 40, endommage: 20, valeur: 28000 },
                { categorie: 'Laboratoire', total: 200, disponible: 100, emprunte: 60, endommage: 40, valeur: 20000 }
              ].map((item, index) => (
                <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                    {item.categorie}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {item.total}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600 dark:text-green-400">
                    {item.disponible}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600 dark:text-blue-400">
                    {item.emprunte}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600 dark:text-red-400">
                    {item.endommage}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {item.valeur.toLocaleString()} FC
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderMaintenanceReport = () => (
    <div className="space-y-6">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Rapport de Maintenance - {mockRapportData.periode}
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <Wrench className="w-8 h-8 text-blue-600 dark:text-blue-400 mx-auto mb-2" />
            <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">
              {mockRapportData.maintenance.interventionsTotal}
            </p>
            <p className="text-sm text-blue-700 dark:text-blue-300">Total interventions</p>
          </div>
          
          <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400 mx-auto mb-2" />
            <p className="text-2xl font-bold text-green-900 dark:text-green-100">
              {mockRapportData.maintenance.interventionsTerminees}
            </p>
            <p className="text-sm text-green-700 dark:text-green-300">Terminées</p>
          </div>
          
          <div className="text-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
            <Clock className="w-8 h-8 text-orange-600 dark:text-orange-400 mx-auto mb-2" />
            <p className="text-2xl font-bold text-orange-900 dark:text-orange-100">
              {mockRapportData.maintenance.tempsReparationMoyen}j
            </p>
            <p className="text-sm text-orange-700 dark:text-orange-300">Temps moyen</p>
          </div>
          
          <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
            <DollarSign className="w-8 h-8 text-red-600 dark:text-red-400 mx-auto mb-2" />
            <p className="text-2xl font-bold text-red-900 dark:text-red-100">
              {mockRapportData.maintenance.coutTotal.toLocaleString()} FC
            </p>
            <p className="text-sm text-red-700 dark:text-red-300">Coût total</p>
          </div>
        </div>

        <div className="h-64 bg-gray-50 dark:bg-gray-700 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-400">
              Graphique des interventions de maintenance par mois
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
              (Fonctionnalité à implémenter)
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (selectedType) {
      case 'inventaire':
        return renderInventaireReport();
      case 'maintenance':
        return renderMaintenanceReport();
      case 'utilisation':
        return (
          <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 text-center">
            <TrendingUp className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Rapport d'Utilisation
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Analyse détaillée de l'utilisation des ressources
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
              (Fonctionnalité à implémenter)
            </p>
          </div>
        );
      default:
        return renderGlobalDashboard();
    }
  };

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Rapports Ressources
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Analyses et statistiques des ressources scolaires
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={handleGenerateCustomReport}
            className="inline-flex items-center px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-lg transition-colors"
          >
            <BarChart3 className="w-5 h-5 mr-2" />
            Rapport personnalisé
          </button>
          <button
            onClick={handleExportReport}
            className="inline-flex items-center px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors"
          >
            <Download className="w-5 h-5 mr-2" />
            Exporter
          </button>
        </div>
      </div>

      {/* Filtres */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Type de rapport
            </label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value as 'inventaire' | 'maintenance' | 'utilisation' | 'global')}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="global">Vue d'ensemble</option>
              <option value="inventaire">Inventaire</option>
              <option value="maintenance">Maintenance</option>
              <option value="utilisation">Utilisation</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Période
            </label>
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value as 'semaine' | 'mois' | 'trimestre' | 'annee')}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="semaine">Cette semaine</option>
              <option value="mois">Ce mois</option>
              <option value="trimestre">Ce trimestre</option>
              <option value="annee">Cette année</option>
            </select>
          </div>

          <div className="flex items-end">
            <button
              onClick={() => handleViewDetails(selectedType)}
              className="w-full inline-flex items-center justify-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
            >
              <Eye className="w-5 h-5 mr-2" />
              Voir détails
            </button>
          </div>
        </div>
      </div>

      {/* Contenu du rapport */}
      {renderContent()}
    </div>
  );
};

export default Rapports;
