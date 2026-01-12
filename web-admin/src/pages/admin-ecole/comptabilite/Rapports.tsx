import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Calendar,
  Download,
  PieChart
} from 'lucide-react';
import { useAdminEcoleAuth } from '../../../hooks/admin-ecole/useAdminEcoleAuth';

interface RapportData {
  periode: string;
  recettes: number;
  depenses: number;
  benefice: number;
  fraisScolaires: number;
  salaires: number;
  fournitures: number;
  maintenance: number;
  autres: number;
}

const Rapports: React.FC = () => {
  useAdminEcoleAuth();
  const [periodeFilter, setPeriodeFilter] = useState<string>('this_month');
  const [typeRapport, setTypeRapport] = useState<'synthese' | 'recettes' | 'depenses' | 'comparatif'>('synthese');

  // Données mockées pour les rapports
  const mockRapportData: RapportData[] = [
    {
      periode: '2024-01',
      recettes: 3500000,
      depenses: 2800000,
      benefice: 700000,
      fraisScolaires: 3200000,
      salaires: 2000000,
      fournitures: 300000,
      maintenance: 200000,
      autres: 300000
    },
    {
      periode: '2023-12',
      recettes: 3200000,
      depenses: 2900000,
      benefice: 300000,
      fraisScolaires: 2800000,
      salaires: 2100000,
      fournitures: 250000,
      maintenance: 350000,
      autres: 200000
    },
    {
      periode: '2023-11',
      recettes: 3100000,
      depenses: 2700000,
      benefice: 400000,
      fraisScolaires: 2900000,
      salaires: 1900000,
      fournitures: 280000,
      maintenance: 220000,
      autres: 300000
    }
  ];

  const currentData = mockRapportData[0];
  const previousData = mockRapportData[1];

  const formatMontant = (montant: number) => {
    return new Intl.NumberFormat('fr-CD', {
      style: 'currency',
      currency: 'CDF',
      minimumFractionDigits: 0
    }).format(montant);
  };

  const getVariation = (current: number, previous: number) => {
    const variation = ((current - previous) / previous) * 100;
    return {
      value: Math.abs(variation).toFixed(1),
      isPositive: variation >= 0
    };
  };

  const handleExportRapport = () => {
    alert('Fonctionnalité à implémenter : Exporter le rapport');
  };

  const renderSynthese = () => (
    <div className="space-y-6">
      {/* KPIs principaux */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Recettes totales</p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                {formatMontant(currentData.recettes)}
              </p>
              {(() => {
                const variation = getVariation(currentData.recettes, previousData.recettes);
                return (
                  <div className={`flex items-center text-sm ${variation.isPositive ? 'text-green-600' : 'text-red-600'}`}>
                    {variation.isPositive ? <TrendingUp className="w-4 h-4 mr-1" /> : <TrendingDown className="w-4 h-4 mr-1" />}
                    {variation.value}% vs mois précédent
                  </div>
                );
              })()}
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900/50 rounded-lg">
              <TrendingUp className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Dépenses totales</p>
              <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                {formatMontant(currentData.depenses)}
              </p>
              {(() => {
                const variation = getVariation(currentData.depenses, previousData.depenses);
                return (
                  <div className={`flex items-center text-sm ${!variation.isPositive ? 'text-green-600' : 'text-red-600'}`}>
                    {!variation.isPositive ? <TrendingDown className="w-4 h-4 mr-1" /> : <TrendingUp className="w-4 h-4 mr-1" />}
                    {variation.value}% vs mois précédent
                  </div>
                );
              })()}
            </div>
            <div className="p-3 bg-red-100 dark:bg-red-900/50 rounded-lg">
              <TrendingDown className="h-6 w-6 text-red-600 dark:text-red-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Bénéfice net</p>
              <p className={`text-2xl font-bold ${currentData.benefice >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                {formatMontant(currentData.benefice)}
              </p>
              {(() => {
                const variation = getVariation(currentData.benefice, previousData.benefice);
                return (
                  <div className={`flex items-center text-sm ${variation.isPositive ? 'text-green-600' : 'text-red-600'}`}>
                    {variation.isPositive ? <TrendingUp className="w-4 h-4 mr-1" /> : <TrendingDown className="w-4 h-4 mr-1" />}
                    {variation.value}% vs mois précédent
                  </div>
                );
              })()}
            </div>
            <div className={`p-3 rounded-lg ${currentData.benefice >= 0 ? 'bg-green-100 dark:bg-green-900/50' : 'bg-red-100 dark:bg-red-900/50'}`}>
              <DollarSign className={`h-6 w-6 ${currentData.benefice >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`} />
            </div>
          </div>
        </div>
      </div>

      {/* Graphiques */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Répartition des recettes */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <PieChart className="w-5 h-5 mr-2" />
            Répartition des Recettes
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-4 h-4 bg-blue-500 rounded mr-3"></div>
                <span className="text-sm text-gray-600 dark:text-gray-400">Frais scolaires</span>
              </div>
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                {formatMontant(currentData.fraisScolaires)}
              </span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div 
                className="bg-blue-500 h-2 rounded-full" 
                style={{ width: `${(currentData.fraisScolaires / currentData.recettes) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Répartition des dépenses */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <BarChart3 className="w-5 h-5 mr-2" />
            Répartition des Dépenses
          </h3>
          <div className="space-y-3">
            {[
              { label: 'Salaires', montant: currentData.salaires, color: 'bg-purple-500' },
              { label: 'Fournitures', montant: currentData.fournitures, color: 'bg-blue-500' },
              { label: 'Maintenance', montant: currentData.maintenance, color: 'bg-orange-500' },
              { label: 'Autres', montant: currentData.autres, color: 'bg-gray-500' }
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className={`w-3 h-3 ${item.color} rounded mr-3`}></div>
                  <span className="text-sm text-gray-600 dark:text-gray-400">{item.label}</span>
                </div>
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {formatMontant(item.montant)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tableau de synthèse */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Évolution sur 3 mois
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-900">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Période
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Recettes
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Dépenses
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Bénéfice
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Marge
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {mockRapportData.map((data) => {
                const marge = ((data.benefice / data.recettes) * 100).toFixed(1);
                return (
                  <tr key={data.periode} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                      {new Date(data.periode + '-01').toLocaleDateString('fr-FR', { year: 'numeric', month: 'long' })}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600 dark:text-green-400">
                      {formatMontant(data.recettes)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600 dark:text-red-400">
                      {formatMontant(data.depenses)}
                    </td>
                    <td className={`px-6 py-4 whitespace-nowrap text-sm font-medium ${data.benefice >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                      {formatMontant(data.benefice)}
                    </td>
                    <td className={`px-6 py-4 whitespace-nowrap text-sm ${parseFloat(marge) >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                      {marge}%
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderRapportSpecifique = () => (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
      <div className="text-center py-12">
        <BarChart3 className="mx-auto h-12 w-12 text-gray-400" />
        <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">
          Rapport {typeRapport}
        </h3>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Fonctionnalité en cours de développement pour les rapports détaillés.
        </p>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Rapports Financiers
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Analyses et rapports détaillés de la situation financière
          </p>
        </div>
        
        <button
          onClick={handleExportRapport}
          className="inline-flex items-center px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors"
        >
          <Download className="w-5 h-5 mr-2" />
          Exporter PDF
        </button>
      </div>

      {/* Filtres et navigation */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex space-x-2">
            {[
              { key: 'synthese', label: 'Synthèse' },
              { key: 'recettes', label: 'Recettes' },
              { key: 'depenses', label: 'Dépenses' },
              { key: 'comparatif', label: 'Comparatif' }
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setTypeRapport(tab.key as 'synthese' | 'recettes' | 'depenses' | 'comparatif')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  typeRapport === tab.key
                    ? 'bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Calendar className="w-4 h-4 text-gray-400" />
              <select
                value={periodeFilter}
                onChange={(e) => setPeriodeFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
              >
                <option value="this_month">Ce mois</option>
                <option value="last_month">Mois dernier</option>
                <option value="this_quarter">Ce trimestre</option>
                <option value="this_year">Cette année</option>
                <option value="custom">Période personnalisée</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Contenu du rapport */}
      {typeRapport === 'synthese' ? renderSynthese() : renderRapportSpecifique()}
    </div>
  );
};

export default Rapports;
