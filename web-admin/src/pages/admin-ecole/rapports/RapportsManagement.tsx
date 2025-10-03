import React, { useState } from 'react';
import { FileText, Download, Calendar, Users, DollarSign, BookOpen, BarChart3, PieChart, TrendingUp } from 'lucide-react';
import { useAdminEcoleAuth } from '../../../hooks/admin-ecole/useAdminEcoleAuth';
import AdminEcoleBadge from '../../../components/ui/admin-ecole/AdminEcoleBadge';

interface Rapport {
  id: string;
  titre: string;
  type: 'academique' | 'financier' | 'presence' | 'general';
  description: string;
  dateGeneration: string;
  statut: 'genere' | 'en_cours' | 'erreur';
  taille?: string;
  format: 'PDF' | 'Excel' | 'CSV';
}

type RapportView = 'dashboard' | 'academique' | 'financier' | 'presence' | 'historique';

const RapportsManagement: React.FC = () => {
  useAdminEcoleAuth();
  const [currentView, setCurrentView] = useState<RapportView>('dashboard');
  const [selectedPeriode, setSelectedPeriode] = useState<string>('this_month');
  const [selectedType, setSelectedType] = useState<string>('all');

  // Données mockées
  const mockRapports: Rapport[] = [
    {
      id: '1',
      titre: 'Rapport de Présences - Janvier 2024',
      type: 'presence',
      description: 'Rapport détaillé des présences et absences pour le mois de janvier',
      dateGeneration: '2024-01-31',
      statut: 'genere',
      taille: '2.3 MB',
      format: 'PDF'
    },
    {
      id: '2',
      titre: 'Bilan Financier - Trimestre 1',
      type: 'financier',
      description: 'Rapport financier complet du premier trimestre 2024',
      dateGeneration: '2024-01-30',
      statut: 'genere',
      taille: '1.8 MB',
      format: 'Excel'
    },
    {
      id: '3',
      titre: 'Résultats Académiques - 6ème Année',
      type: 'academique',
      description: 'Analyse des performances académiques des élèves de 6ème année',
      dateGeneration: '2024-01-29',
      statut: 'genere',
      taille: '3.1 MB',
      format: 'PDF'
    },
    {
      id: '4',
      titre: 'Rapport Général - École',
      type: 'general',
      description: 'Vue d\'ensemble des activités de l\'école',
      dateGeneration: '2024-01-28',
      statut: 'en_cours',
      format: 'PDF'
    }
  ];

  const dashboardStats = {
    totalRapports: mockRapports.length,
    rapportsGeneres: mockRapports.filter(r => r.statut === 'genere').length,
    rapportsEnCours: mockRapports.filter(r => r.statut === 'en_cours').length,
    derniereGeneration: '2024-01-31'
  };

  const getStatutBadge = (statut: string) => {
    switch (statut) {
      case 'genere':
        return <AdminEcoleBadge variant="success" size="sm">Généré</AdminEcoleBadge>;
      case 'en_cours':
        return <AdminEcoleBadge variant="warning" size="sm">En cours</AdminEcoleBadge>;
      case 'erreur':
        return <AdminEcoleBadge variant="error" size="sm">Erreur</AdminEcoleBadge>;
      default:
        return <AdminEcoleBadge variant="info" size="sm">{statut}</AdminEcoleBadge>;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'academique':
        return <BookOpen className="h-5 w-5 text-blue-500" />;
      case 'financier':
        return <DollarSign className="h-5 w-5 text-green-500" />;
      case 'presence':
        return <Users className="h-5 w-5 text-purple-500" />;
      case 'general':
        return <BarChart3 className="h-5 w-5 text-orange-500" />;
      default:
        return <FileText className="h-5 w-5 text-gray-500" />;
    }
  };

  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Rapports</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{dashboardStats.totalRapports}</p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900/50 rounded-lg">
              <FileText className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Générés</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{dashboardStats.rapportsGeneres}</p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900/50 rounded-lg">
              <TrendingUp className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">En Cours</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{dashboardStats.rapportsEnCours}</p>
            </div>
            <div className="p-3 bg-orange-100 dark:bg-orange-900/50 rounded-lg">
              <BarChart3 className="h-6 w-6 text-orange-600 dark:text-orange-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Dernière Génération</p>
              <p className="text-lg font-bold text-gray-900 dark:text-white">31/01/24</p>
            </div>
            <div className="p-3 bg-purple-100 dark:bg-purple-900/50 rounded-lg">
              <Calendar className="h-6 w-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Rapports récents */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm">
        <div className="p-6 border-b border-gray-200 dark:border-slate-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Rapports Récents</h3>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {mockRapports.slice(0, 5).map((rapport) => (
              <div key={rapport.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-700 rounded-lg">
                <div className="flex items-center space-x-4">
                  {getTypeIcon(rapport.type)}
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white">{rapport.titre}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {rapport.description}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      Généré le {new Date(rapport.dateGeneration).toLocaleDateString('fr-FR')}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  {getStatutBadge(rapport.statut)}
                  <span className="text-xs text-gray-500 dark:text-gray-400 bg-gray-200 dark:bg-slate-600 px-2 py-1 rounded">
                    {rapport.format}
                  </span>
                  {rapport.statut === 'genere' && (
                    <button
                      onClick={() => alert(`Télécharger: ${rapport.titre}`)}
                      className="p-2 text-emerald-600 hover:text-emerald-900 dark:text-emerald-400 dark:hover:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 rounded-lg transition-colors"
                    >
                      <Download className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Actions rapides */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <button
          onClick={() => window.alert('📚 Génération Rapport Académique\n\n📊 Contenu:\n• Notes par classe\n• Moyennes générales\n• Classements\n• Évolutions\n\n✅ Rapport généré avec succès !')}
          className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow text-left"
        >
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-blue-100 dark:bg-blue-900/50 rounded-lg">
              <BookOpen className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-white">Rapport Académique</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Performances des élèves</p>
            </div>
          </div>
        </button>

        <button
          onClick={() => window.alert('💰 Génération Rapport Financier\n\n📊 Contenu:\n• Recettes totales\n• Dépenses par catégorie\n• Solde actuel\n• Prévisions\n\n✅ Rapport généré avec succès !')}
          className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow text-left"
        >
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-green-100 dark:bg-green-900/50 rounded-lg">
              <DollarSign className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-white">Rapport Financier</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Recettes et dépenses</p>
            </div>
          </div>
        </button>

        <button
          onClick={() => window.alert('👥 Génération Rapport Présences\n\n📊 Contenu:\n• Taux de présence\n• Absences par classe\n• Tendances mensuelles\n• Alertes\n\n✅ Rapport généré avec succès !')}
          className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow text-left"
        >
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-purple-100 dark:bg-purple-900/50 rounded-lg">
              <Users className="h-6 w-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-white">Rapport Présences</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Assiduité des élèves</p>
            </div>
          </div>
        </button>

        <button
          onClick={() => window.alert('📊 Génération Rapport Général\n\n📊 Contenu:\n• Vue d\'ensemble école\n• Statistiques globales\n• Indicateurs clés\n• Synthèse\n\n✅ Rapport généré avec succès !')}
          className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow text-left"
        >
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-orange-100 dark:bg-orange-900/50 rounded-lg">
              <BarChart3 className="h-6 w-6 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-white">Rapport Général</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Vue d'ensemble</p>
            </div>
          </div>
        </button>
      </div>
    </div>
  );

  const renderHistorique = () => (
    <div className="space-y-6">
      {/* Filtres */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
          >
            <option value="all">Tous les types</option>
            <option value="academique">Académique</option>
            <option value="financier">Financier</option>
            <option value="presence">Présence</option>
            <option value="general">Général</option>
          </select>

          <select
            value={selectedPeriode}
            onChange={(e) => setSelectedPeriode(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
          >
            <option value="this_month">Ce mois</option>
            <option value="last_month">Mois dernier</option>
            <option value="this_quarter">Ce trimestre</option>
            <option value="this_year">Cette année</option>
          </select>
        </div>
      </div>

      {/* Liste des rapports */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-slate-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Rapport
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Taille
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-slate-800 divide-y divide-gray-200 dark:divide-slate-700">
              {mockRapports.map((rapport) => (
                <tr key={rapport.id} className="hover:bg-gray-50 dark:hover:bg-slate-700">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      {getTypeIcon(rapport.type)}
                      <div className="ml-3">
                        <div className="text-sm font-medium text-gray-900 dark:text-white">{rapport.titre}</div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">{rapport.description}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="capitalize text-sm text-gray-900 dark:text-white">{rapport.type}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 dark:text-white">
                      {new Date(rapport.dateGeneration).toLocaleDateString('fr-FR')}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatutBadge(rapport.statut)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 dark:text-white">
                      {rapport.taille || '-'}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      {rapport.statut === 'genere' && (
                        <button
                          onClick={() => alert(`Télécharger: ${rapport.titre}`)}
                          className="text-emerald-600 hover:text-emerald-900 dark:text-emerald-400 dark:hover:text-emerald-300"
                        >
                          <Download className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-emerald-600 to-emerald-800 rounded-lg p-6 text-white">
        <div className="flex items-center">
          <FileText className="h-8 w-8 mr-3" />
          <div>
            <h1 className="text-3xl font-bold">Rapports</h1>
            <p className="text-emerald-100 mt-2">
              Consulter les rapports académiques, financiers et de présence
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm">
        <div className="flex border-b border-gray-200 dark:border-slate-700">
          {[
            { id: 'dashboard', label: 'Tableau de bord', icon: BarChart3 },
            { id: 'academique', label: 'Académique', icon: BookOpen },
            { id: 'financier', label: 'Financier', icon: DollarSign },
            { id: 'presence', label: 'Présence', icon: Users },
            { id: 'historique', label: 'Historique', icon: Calendar }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setCurrentView(tab.id as RapportView)}
              className={`flex items-center space-x-2 px-6 py-4 text-sm font-medium transition-colors ${
                currentView === tab.id
                  ? 'text-emerald-600 border-b-2 border-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 dark:text-emerald-400'
                  : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white'
              }`}
            >
              <tab.icon className="h-5 w-5" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Contenu */}
      {currentView === 'dashboard' && renderDashboard()}
      {currentView === 'historique' && renderHistorique()}
      {currentView === 'academique' && (
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm p-8">
          <div className="text-center">
            <BookOpen className="h-16 w-16 mx-auto text-emerald-600 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Rapports Académiques</h3>
            <button onClick={() => window.alert('📚 Rapports Académiques\n\n📊 Types disponibles:\n• Bulletins de notes\n• Statistiques de classe\n• Performances par matière\n• Évolution des élèves\n\n✅ Génération en cours...')} className="px-4 py-2 bg-emerald-600 text-white rounded-lg">Générer Rapport</button>
          </div>
        </div>
      )}
      {currentView === 'financier' && (
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm p-8">
          <div className="text-center">
            <DollarSign className="h-16 w-16 mx-auto text-emerald-600 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Rapports Financiers</h3>
            <button onClick={() => window.alert('💰 Rapports Financiers\n\n📊 Types disponibles:\n• Recettes et dépenses\n• Frais de scolarité\n• Budget par département\n• Analyse des coûts\n\n✅ Génération en cours...')} className="px-4 py-2 bg-emerald-600 text-white rounded-lg">Générer Rapport</button>
          </div>
        </div>
      )}
      {currentView === 'presence' && (
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm p-8">
          <div className="text-center">
            <Users className="h-16 w-16 mx-auto text-emerald-600 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Rapports de Présence</h3>
            <button onClick={() => window.alert('👥 Rapports de Présence\n\n📊 Types disponibles:\n• Taux de présence par classe\n• Absences récurrentes\n• Statistiques mensuelles\n• Analyse des retards\n\n✅ Génération en cours...')} className="px-4 py-2 bg-emerald-600 text-white rounded-lg">Générer Rapport</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default RapportsManagement;
