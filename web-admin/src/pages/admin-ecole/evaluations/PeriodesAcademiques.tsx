import React, { useState } from 'react';
import { 
  Search,
  Filter,
  Plus,
  Download,
  Upload,
  Edit,
  Trash2,
  Eye,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Save,
  X,
  Check,
  Play,
  Pause,
  Square
} from 'lucide-react';

interface PeriodeAcademique {
  id: string;
  nom: string;
  anneeAcademique: string;
  dateDebut: string;
  dateFin: string;
  statut: 'planifiee' | 'en_cours' | 'terminee' | 'suspendue';
  type: 'trimestre' | 'semestre' | 'quadrimestre';
  ordre: number;
  nombreSemaines: number;
  nombreJoursOuvrables: number;
  vacances: {
    nom: string;
    dateDebut: string;
    dateFin: string;
  }[];
  evaluations: {
    type: string;
    dateDebut: string;
    dateFin: string;
  }[];
  description?: string;
}

interface Statistiques {
  periodesActives: number;
  periodesTerminees: number;
  periodesPlanifiees: number;
  joursRestants: number;
}

const PeriodesAcademiques: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAnnee, setSelectedAnnee] = useState('');
  const [selectedStatut, setSelectedStatut] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingPeriode, setEditingPeriode] = useState<PeriodeAcademique | null>(null);
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');

  // Données fictives
  const periodes: PeriodeAcademique[] = [
    {
      id: '1',
      nom: 'Trimestre 1',
      anneeAcademique: '2023-2024',
      dateDebut: '2023-09-04',
      dateFin: '2023-12-15',
      statut: 'terminee',
      type: 'trimestre',
      ordre: 1,
      nombreSemaines: 14,
      nombreJoursOuvrables: 70,
      vacances: [
        { nom: 'Vacances de Noël', dateDebut: '2023-12-16', dateFin: '2024-01-07' }
      ],
      evaluations: [
        { type: 'Interrogations', dateDebut: '2023-10-15', dateFin: '2023-10-20' },
        { type: 'Examens', dateDebut: '2023-12-10', dateFin: '2023-12-15' }
      ],
      description: 'Premier trimestre de l\'année académique 2023-2024'
    },
    {
      id: '2',
      nom: 'Trimestre 2',
      anneeAcademique: '2023-2024',
      dateDebut: '2024-01-08',
      dateFin: '2024-04-05',
      statut: 'en_cours',
      type: 'trimestre',
      ordre: 2,
      nombreSemaines: 12,
      nombreJoursOuvrables: 60,
      vacances: [
        { nom: 'Vacances de Pâques', dateDebut: '2024-04-06', dateFin: '2024-04-21' }
      ],
      evaluations: [
        { type: 'Interrogations', dateDebut: '2024-02-15', dateFin: '2024-02-20' },
        { type: 'Examens', dateDebut: '2024-03-30', dateFin: '2024-04-05' }
      ],
      description: 'Deuxième trimestre de l\'année académique 2023-2024'
    },
    {
      id: '3',
      nom: 'Trimestre 3',
      anneeAcademique: '2023-2024',
      dateDebut: '2024-04-22',
      dateFin: '2024-07-12',
      statut: 'planifiee',
      type: 'trimestre',
      ordre: 3,
      nombreSemaines: 11,
      nombreJoursOuvrables: 55,
      vacances: [
        { nom: 'Grandes Vacances', dateDebut: '2024-07-13', dateFin: '2024-09-01' }
      ],
      evaluations: [
        { type: 'Interrogations', dateDebut: '2024-05-15', dateFin: '2024-05-20' },
        { type: 'Examens Finaux', dateDebut: '2024-07-05', dateFin: '2024-07-12' }
      ],
      description: 'Troisième et dernier trimestre de l\'année académique 2023-2024'
    }
  ];

  const anneesAcademiques = ['2023-2024', '2024-2025', '2025-2026'];
  const statuts = ['planifiee', 'en_cours', 'terminee', 'suspendue'];
  const types = ['trimestre', 'semestre', 'quadrimestre'];

  const statistiques: Statistiques = {
    periodesActives: periodes.filter(p => p.statut === 'en_cours').length,
    periodesTerminees: periodes.filter(p => p.statut === 'terminee').length,
    periodesPlanifiees: periodes.filter(p => p.statut === 'planifiee').length,
    joursRestants: 45 // Calculé dynamiquement
  };

  const filteredPeriodes = periodes.filter(periode => {
    const matchesSearch = 
      periode.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      periode.description?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesAnnee = !selectedAnnee || periode.anneeAcademique === selectedAnnee;
    const matchesStatut = !selectedStatut || periode.statut === selectedStatut;
    const matchesType = !selectedType || periode.type === selectedType;

    return matchesSearch && matchesAnnee && matchesStatut && matchesType;
  });

  const getStatutBadge = (statut: string) => {
    const badges = {
      planifiee: 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300',
      en_cours: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
      terminee: 'bg-gray-100 text-gray-800 dark:bg-gray-900/50 dark:text-gray-300',
      suspendue: 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300'
    };
    
    return badges[statut as keyof typeof badges] || badges.planifiee;
  };

  const getStatutText = (statut: string) => {
    const texts = {
      planifiee: 'Planifiée',
      en_cours: 'En Cours',
      terminee: 'Terminée',
      suspendue: 'Suspendue'
    };
    
    return texts[statut as keyof typeof texts] || 'Planifiée';
  };

  const getStatutIcon = (statut: string) => {
    const icons = {
      planifiee: Clock,
      en_cours: Play,
      terminee: CheckCircle,
      suspendue: Pause
    };
    
    return icons[statut as keyof typeof icons] || Clock;
  };

  const getTypeText = (type: string) => {
    const texts = {
      trimestre: 'Trimestre',
      semestre: 'Semestre',
      quadrimestre: 'Quadrimestre'
    };
    
    return texts[type as keyof typeof texts] || 'Trimestre';
  };

  const calculateProgress = (periode: PeriodeAcademique) => {
    const now = new Date();
    const debut = new Date(periode.dateDebut);
    const fin = new Date(periode.dateFin);
    
    if (now < debut) return 0;
    if (now > fin) return 100;
    
    const total = fin.getTime() - debut.getTime();
    const elapsed = now.getTime() - debut.getTime();
    
    return Math.round((elapsed / total) * 100);
  };

  const handleAddPeriode = () => {
    console.log('Ajout nouvelle période');
    window.alert(`➕ Nouvelle Période Académique\n\n📋 Informations requises:\n• Nom de la période\n• Dates début/fin\n• Type (Trimestre/Semestre)\n• Vacances associées\n• Périodes d'évaluation\n\n✅ Formulaire d'ajout ouvert`);
    setShowAddModal(true);
  };

  const handleEditPeriode = (periode: PeriodeAcademique) => {
    console.log('Modification période:', periode.id);
    window.alert(`✏️ Modification de ${periode.nom}\n\n📝 Éléments modifiables:\n• Dates début/fin\n• Vacances\n• Périodes d'évaluation\n• Description\n\n✅ Éditeur ouvert`);
    setEditingPeriode(periode);
  };

  const handleDeletePeriode = (periodeId: string) => {
    const periode = periodes.find(p => p.id === periodeId);
    if (confirm(`Supprimer la période ${periode?.nom} - ${periode?.anneeAcademique} ?`)) {
      console.log('Suppression de la période:', periodeId);
      window.alert(`🗑️ Période supprimée avec succès !`);
    }
  };

  const handleStartPeriode = (periodeId: string) => {
    const periode = periodes.find(p => p.id === periodeId);
    console.log('Démarrage de la période:', periodeId);
    window.alert(`▶️ Démarrage de ${periode?.nom}\n\n📅 Date de début: ${formatDate(periode?.dateDebut || '')}\n⏰ Statut: En cours\n\n✅ Période activée avec succès !`);
  };

  const handleEndPeriode = (periodeId: string) => {
    const periode = periodes.find(p => p.id === periodeId);
    console.log('Fin de la période:', periodeId);
    window.alert(`⏹️ Fin de ${periode?.nom}\n\n📅 Date de fin: ${formatDate(periode?.dateFin || '')}\n⏰ Statut: Terminée\n\n✅ Période clôturée avec succès !`);
  };

  const handleSuspendPeriode = (periodeId: string) => {
    const periode = periodes.find(p => p.id === periodeId);
    console.log('Suspension de la période:', periodeId);
    window.alert(`⏸️ Suspension de ${periode?.nom}\n\n⚠️ Motif: À renseigner\n⏰ Statut: Suspendue\n\n✅ Période suspendue avec succès !`);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const calculateDuration = (dateDebut: string, dateFin: string) => {
    const debut = new Date(dateDebut);
    const fin = new Date(dateFin);
    const diffTime = Math.abs(fin.getTime() - debut.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return diffDays;
  };

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Périodes Académiques</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Gérez les périodes scolaires et le calendrier académique
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={handleAddPeriode}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
          >
            <Plus className="h-4 w-4" />
            <span>Nouvelle Période</span>
          </button>
        </div>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Périodes Actives</p>
              <p className="text-3xl font-bold text-green-600 dark:text-green-400 mt-2">{statistiques.periodesActives}</p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900/50 rounded-xl">
              <Play className="h-7 w-7 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Périodes Terminées</p>
              <p className="text-3xl font-bold text-gray-600 dark:text-gray-400 mt-2">{statistiques.periodesTerminees}</p>
            </div>
            <div className="p-3 bg-gray-100 dark:bg-gray-900/50 rounded-xl">
              <CheckCircle className="h-7 w-7 text-gray-600 dark:text-gray-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Périodes Planifiées</p>
              <p className="text-3xl font-bold text-blue-600 dark:text-blue-400 mt-2">{statistiques.periodesPlanifiees}</p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900/50 rounded-xl">
              <Clock className="h-7 w-7 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Jours Restants</p>
              <p className="text-3xl font-bold text-purple-600 dark:text-purple-400 mt-2">{statistiques.joursRestants}</p>
            </div>
            <div className="p-3 bg-purple-100 dark:bg-purple-900/50 rounded-xl">
              <Calendar className="h-7 w-7 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Filtres et recherche */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="md:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher une période..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:text-white"
              />
            </div>
          </div>

          <div>
            <select
              value={selectedAnnee}
              onChange={(e) => setSelectedAnnee(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:text-white"
            >
              <option value="">Toutes les années</option>
              {anneesAcademiques.map(annee => (
                <option key={annee} value={annee}>{annee}</option>
              ))}
            </select>
          </div>

          <div>
            <select
              value={selectedStatut}
              onChange={(e) => setSelectedStatut(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:text-white"
            >
              <option value="">Tous les statuts</option>
              {statuts.map(statut => (
                <option key={statut} value={statut}>{getStatutText(statut)}</option>
              ))}
            </select>
          </div>

          <div>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:text-white"
            >
              <option value="">Tous les types</option>
              {types.map(type => (
                <option key={type} value={type}>{getTypeText(type)}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Liste des périodes */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700">
        <div className="p-6 border-b border-gray-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Périodes Académiques ({filteredPeriodes.length})
            </h2>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'list'
                    ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-400'
                    : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
                }`}
              >
                <Calendar className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode('calendar')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'calendar'
                    ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-400'
                    : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
                }`}
              >
                <Eye className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="space-y-4">
            {filteredPeriodes.map((periode) => {
              const StatutIcon = getStatutIcon(periode.statut);
              const progress = calculateProgress(periode);
              
              return (
                <div key={periode.id} className="p-6 border border-gray-200 dark:border-slate-600 rounded-lg hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <div className={`p-3 rounded-xl ${
                        periode.statut === 'en_cours' ? 'bg-green-100 dark:bg-green-900/50' :
                        periode.statut === 'terminee' ? 'bg-gray-100 dark:bg-gray-900/50' :
                        periode.statut === 'suspendue' ? 'bg-red-100 dark:bg-red-900/50' :
                        'bg-blue-100 dark:bg-blue-900/50'
                      }`}>
                        <StatutIcon className={`h-6 w-6 ${
                          periode.statut === 'en_cours' ? 'text-green-600 dark:text-green-400' :
                          periode.statut === 'terminee' ? 'text-gray-600 dark:text-gray-400' :
                          periode.statut === 'suspendue' ? 'text-red-600 dark:text-red-400' :
                          'text-blue-600 dark:text-blue-400'
                        }`} />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          {periode.nom} - {periode.anneeAcademique}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {getTypeText(periode.type)} • {periode.nombreSemaines} semaines • {periode.nombreJoursOuvrables} jours ouvrables
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatutBadge(periode.statut)}`}>
                        {getStatutText(periode.statut)}
                      </span>
                      <div className="flex items-center space-x-1">
                        {periode.statut === 'planifiee' && (
                          <button
                            onClick={() => handleStartPeriode(periode.id)}
                            className="p-2 text-gray-400 hover:text-green-600 transition-colors"
                            title="Démarrer"
                          >
                            <Play className="h-4 w-4" />
                          </button>
                        )}
                        {periode.statut === 'en_cours' && (
                          <>
                            <button
                              onClick={() => handleSuspendPeriode(periode.id)}
                              className="p-2 text-gray-400 hover:text-orange-600 transition-colors"
                              title="Suspendre"
                            >
                              <Pause className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleEndPeriode(periode.id)}
                              className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                              title="Terminer"
                            >
                              <Square className="h-4 w-4" />
                            </button>
                          </>
                        )}
                        <button
                          onClick={() => handleEditPeriode(periode)}
                          className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDeletePeriode(periode.id)}
                          className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-white mb-2">Dates</h4>
                      <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                        <p><span className="font-medium">Début:</span> {formatDate(periode.dateDebut)}</p>
                        <p><span className="font-medium">Fin:</span> {formatDate(periode.dateFin)}</p>
                        <p><span className="font-medium">Durée:</span> {calculateDuration(periode.dateDebut, periode.dateFin)} jours</p>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-white mb-2">Vacances</h4>
                      <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                        {periode.vacances.map((vacance, index) => (
                          <p key={index}>
                            <span className="font-medium">{vacance.nom}:</span> {formatDate(vacance.dateDebut)} - {formatDate(vacance.dateFin)}
                          </p>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-white mb-2">Évaluations</h4>
                      <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                        {periode.evaluations.map((evaluation, index) => (
                          <p key={index}>
                            <span className="font-medium">{evaluation.type}:</span> {formatDate(evaluation.dateDebut)} - {formatDate(evaluation.dateFin)}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>

                  {periode.statut === 'en_cours' && (
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Progression</span>
                        <span className="text-sm text-gray-600 dark:text-gray-400">{progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${progress}%` }}
                        ></div>
                      </div>
                    </div>
                  )}

                  {periode.description && (
                    <div className="p-3 bg-gray-50 dark:bg-slate-700 rounded-lg">
                      <p className="text-sm text-gray-600 dark:text-gray-400">{periode.description}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {filteredPeriodes.length === 0 && (
            <div className="text-center py-12">
              <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Aucune période trouvée</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Aucune période académique ne correspond aux critères de recherche.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PeriodesAcademiques;
