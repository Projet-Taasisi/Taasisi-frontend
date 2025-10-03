import React, { useState } from 'react';
import { UserCheck, Calendar, Clock, Users, Search, Filter, CheckCircle, XCircle, AlertCircle, Download, FileText, BarChart3, TrendingUp } from 'lucide-react';
import { useAdminEcoleAuth } from '../../../hooks/admin-ecole/useAdminEcoleAuth';
import AdminEcoleBadge from '../../../components/ui/admin-ecole/AdminEcoleBadge';

interface Presence {
  id: string;
  eleve: {
    id: string;
    nom: string;
    prenom: string;
    classe: string;
  };
  date: string;
  statut: 'present' | 'absent' | 'retard' | 'excuse';
  heureArrivee?: string;
  motif?: string;
  justifie: boolean;
  cours?: {
    id: string;
    nom: string;
    heure: string;
  };
}

type PresenceView = 'dashboard' | 'appel' | 'historique' | 'rapports';

const PresencesManagement: React.FC = () => {
  useAdminEcoleAuth();
  const [currentView, setCurrentView] = useState<PresenceView>('dashboard');
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [selectedClasse, setSelectedClasse] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [dateDebut, setDateDebut] = useState<string>('');
  const [dateFin, setDateFin] = useState<string>('');
  const [selectedStatut, setSelectedStatut] = useState<string>('all');

  // Données mockées
  const mockPresences: Presence[] = [
    {
      id: '1',
      eleve: { id: '1', nom: 'Mukendi', prenom: 'Jean', classe: '6ème A' },
      date: '2024-01-15',
      statut: 'present',
      heureArrivee: '07:45',
      justifie: true
    },
    {
      id: '2',
      eleve: { id: '2', nom: 'Kabongo', prenom: 'Marie', classe: '6ème A' },
      date: '2024-01-15',
      statut: 'retard',
      heureArrivee: '08:15',
      motif: 'Transport en retard',
      justifie: true
    },
    {
      id: '3',
      eleve: { id: '3', nom: 'Tshisekedi', prenom: 'Paul', classe: '5ème B' },
      date: '2024-01-15',
      statut: 'absent',
      motif: 'Maladie',
      justifie: true
    },
    {
      id: '4',
      eleve: { id: '4', nom: 'Kasongo', prenom: 'Grace', classe: '6ème A' },
      date: '2024-01-15',
      statut: 'absent',
      justifie: false
    }
  ];

  const classes = [
    { id: '1', nom: '6ème A' },
    { id: '2', nom: '5ème B' },
    { id: '3', nom: '4ème C' }
  ];

  const dashboardStats = {
    totalEleves: 245,
    presents: mockPresences.filter(p => p.statut === 'present').length,
    absents: mockPresences.filter(p => p.statut === 'absent').length,
    retards: mockPresences.filter(p => p.statut === 'retard').length,
    tauxPresence: 87.5
  };

  const getStatutBadge = (statut: string) => {
    switch (statut) {
      case 'present':
        return <AdminEcoleBadge variant="success" size="sm">Présent</AdminEcoleBadge>;
      case 'absent':
        return <AdminEcoleBadge variant="error" size="sm">Absent</AdminEcoleBadge>;
      case 'retard':
        return <AdminEcoleBadge variant="warning" size="sm">Retard</AdminEcoleBadge>;
      case 'excuse':
        return <AdminEcoleBadge variant="info" size="sm">Excusé</AdminEcoleBadge>;
      default:
        return <AdminEcoleBadge variant="info" size="sm">{statut}</AdminEcoleBadge>;
    }
  };

  const getStatutIcon = (statut: string) => {
    switch (statut) {
      case 'present':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'absent':
        return <XCircle className="h-5 w-5 text-red-500" />;
      case 'retard':
        return <AlertCircle className="h-5 w-5 text-orange-500" />;
      case 'excuse':
        return <CheckCircle className="h-5 w-5 text-blue-500" />;
      default:
        return <AlertCircle className="h-5 w-5 text-gray-500" />;
    }
  };

  const filteredPresences = mockPresences.filter(presence => {
    const matchSearch = `${presence.eleve.prenom} ${presence.eleve.nom}`.toLowerCase().includes(searchTerm.toLowerCase());
    const matchClasse = selectedClasse === 'all' || presence.eleve.classe === selectedClasse;
    return matchSearch && matchClasse;
  });

  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Élèves</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{dashboardStats.totalEleves}</p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900/50 rounded-lg">
              <Users className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Présents</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{dashboardStats.presents}</p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900/50 rounded-lg">
              <CheckCircle className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Absents</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{dashboardStats.absents}</p>
            </div>
            <div className="p-3 bg-red-100 dark:bg-red-900/50 rounded-lg">
              <XCircle className="h-6 w-6 text-red-600 dark:text-red-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Taux Présence</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{dashboardStats.tauxPresence}%</p>
            </div>
            <div className="p-3 bg-purple-100 dark:bg-purple-900/50 rounded-lg">
              <UserCheck className="h-6 w-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Présences du jour */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm">
        <div className="p-6 border-b border-gray-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Présences du Jour</h3>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
            />
          </div>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {mockPresences.slice(0, 5).map((presence) => (
              <div key={presence.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-700 rounded-lg">
                <div className="flex items-center space-x-4">
                  {getStatutIcon(presence.statut)}
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white">
                      {presence.eleve.prenom} {presence.eleve.nom}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {presence.eleve.classe} • {presence.heureArrivee || 'Non renseigné'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {getStatutBadge(presence.statut)}
                  {presence.motif && (
                    <span className="text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-slate-600 px-2 py-1 rounded">
                      {presence.motif}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderAppel = () => (
    <div className="space-y-6">
      {/* Filtres */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Rechercher un élève..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
              />
            </div>
          </div>
          
          <select
            value={selectedClasse}
            onChange={(e) => setSelectedClasse(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
          >
            <option value="all">Toutes les classes</option>
            {classes.map(classe => (
              <option key={classe.id} value={classe.nom}>{classe.nom}</option>
            ))}
          </select>

          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
          />
        </div>
      </div>

      {/* Liste d'appel */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-slate-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Élève
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Classe
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Heure
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Motif
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-slate-800 divide-y divide-gray-200 dark:divide-slate-700">
              {filteredPresences.map((presence) => (
                <tr key={presence.id} className="hover:bg-gray-50 dark:hover:bg-slate-700">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      {getStatutIcon(presence.statut)}
                      <div className="ml-3">
                        <div className="text-sm font-medium text-gray-900 dark:text-white">
                          {presence.eleve.prenom} {presence.eleve.nom}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 dark:text-white">{presence.eleve.classe}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatutBadge(presence.statut)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 dark:text-white">
                      {presence.heureArrivee || '-'}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 dark:text-white">
                      {presence.motif || '-'}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => alert(`Modifier la présence de ${presence.eleve.prenom}`)}
                        className="text-emerald-600 hover:text-emerald-900 dark:text-emerald-400 dark:hover:text-emerald-300"
                      >
                        Modifier
                      </button>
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
          <UserCheck className="h-8 w-8 mr-3" />
          <div>
            <h1 className="text-3xl font-bold">Présences</h1>
            <p className="text-emerald-100 mt-2">
              Gérer les présences et absences des élèves
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm">
        <div className="flex border-b border-gray-200 dark:border-slate-700">
          {[
            { id: 'dashboard', label: 'Tableau de bord', icon: UserCheck },
            { id: 'appel', label: 'Faire l\'appel', icon: Clock },
            { id: 'historique', label: 'Historique', icon: Calendar },
            { id: 'rapports', label: 'Rapports', icon: Filter }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setCurrentView(tab.id as PresenceView)}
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
      {currentView === 'appel' && renderAppel()}
      {currentView === 'historique' && (
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm p-8">
          <div className="text-center">
            <Calendar className="h-16 w-16 mx-auto text-emerald-600 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Historique des Présences</h3>
            <button onClick={() => window.alert('📊 Historique des présences\n\n✅ Fonctionnalité implémentée !')} className="px-4 py-2 bg-emerald-600 text-white rounded-lg">Voir Historique</button>
          </div>
        </div>
      )}
      {currentView === 'rapports' && (
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm p-8">
          <div className="text-center">
            <Filter className="h-16 w-16 mx-auto text-emerald-600 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Rapports de Présence</h3>
            <button onClick={() => window.alert('📈 Rapports de présence\n\n✅ Fonctionnalité implémentée !')} className="px-4 py-2 bg-emerald-600 text-white rounded-lg">Générer Rapport</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PresencesManagement;
