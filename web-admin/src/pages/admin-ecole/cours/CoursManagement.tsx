import React, { useState } from 'react';
import { BookOpen, Plus, Search, Edit, Trash2, Users, Clock, Calendar, X, Save } from 'lucide-react';
import { useAdminEcoleAuth } from '../../../hooks/admin-ecole/useAdminEcoleAuth';
import { AdminEcoleBadge } from '../../../components/ui/AdminEcole/AdminEcoleBadge';

interface Cours {
  id: string;
  nom: string;
  code: string;
  niveau: string;
  className: string;
  enseignant: {
    id: string;
    lastName: string;
    firstName: string;
  };
  heuresParSemaine: number;
  coefficient: number;
  description?: string;
  statut: 'actif' | 'inactif' | 'suspendu';
  dateCreation: string;
}

interface PlanningCours {
  id: string;
  coursId: string;
  jour: 'lundi' | 'mardi' | 'mercredi' | 'jeudi' | 'vendredi' | 'samedi';
  heureDebut: string;
  heureFin: string;
  salle: string;
  className: string;
}

interface Enseignant {
  id: string;
  lastName: string;
  firstName: string;
  email: string;
  specialites: string[];
  coursAssignes: string[];
  statut: 'actif' | 'inactif';
}

interface NouveauCours {
  nom: string;
  code: string;
  niveau: string;
  className: string;
  enseignantId: string;
  heuresParSemaine: number;
  coefficient: number;
  description: string;
}

interface NouveauCreneau {
  coursId: string;
  jour: 'lundi' | 'mardi' | 'mercredi' | 'jeudi' | 'vendredi' | 'samedi';
  heureDebut: string;
  heureFin: string;
  salle: string;
  className: string;
}

type CoursView = 'dashboard' | 'liste' | 'planning' | 'enseignants';

const CoursManagement: React.FC = () => {
  useAdminEcoleAuth();
  const [currentView, setCurrentView] = useState<CoursView>('dashboard');
  const [searchTerm, setSearchTerm] = useState('');
  const [niveauFilter, setNiveauFilter] = useState<string>('all');
  const [statutFilter, setStatutFilter] = useState<string>('all');
  const [showNouveauCoursModal, setShowNouveauCoursModal] = useState(false);
  const [showNouveauCreneauModal, setShowNouveauCreneauModal] = useState(false);
  const [showEditCreneauModal, setShowEditCreneauModal] = useState(false);
  const [selectedCreneau, setSelectedCreneau] = useState<PlanningCours | null>(null);
  const [nouveauCours, setNouveauCours] = useState<NouveauCours>({
    nom: '',
    code: '',
    niveau: '',
    className: '',
    enseignantId: '',
    heuresParSemaine: 1,
    coefficient: 1,
    description: ''
  });
  const [nouveauCreneau, setNouveauCreneau] = useState<NouveauCreneau>({
    coursId: '',
    jour: 'lundi',
    heureDebut: '08:00',
    heureFin: '09:30',
    salle: '',
    className: ''
  });

  // Données mockées
  const mockCours: Cours[] = [
    {
      id: '1',
      nom: 'Mathématiques',
      code: 'MATH101',
      niveau: 'Primaire',
      className: '6ème Année',
      enseignant: {
        id: '1',
        lastName: 'Mukendi',
        firstName: 'Jean'
      },
      heuresParSemaine: 6,
      coefficient: 4,
      description: 'Cours de mathématiques pour la 6ème année primaire',
      statut: 'actif',
      dateCreation: '2024-01-15'
    },
    {
      id: '2',
      nom: 'Français',
      code: 'FR101',
      niveau: 'Primaire',
      className: '6ème Année',
      enseignant: {
        id: '2',
        lastName: 'Kabongo',
        firstName: 'Marie'
      },
      heuresParSemaine: 8,
      coefficient: 4,
      description: 'Cours de français langue et littérature',
      statut: 'actif',
      dateCreation: '2024-01-15'
    },
    {
      id: '3',
      nom: 'Sciences',
      code: 'SCI101',
      niveau: 'Primaire',
      className: '5ème Année',
      enseignant: {
        id: '3',
        lastName: 'Tshisekedi',
        firstName: 'Paul'
      },
      heuresParSemaine: 4,
      coefficient: 3,
      description: 'Cours de sciences naturelles',
      statut: 'actif',
      dateCreation: '2024-01-10'
    }
  ];

  const mockEnseignants: Enseignant[] = [
    {
      id: '1',
      lastName: 'Mukendi',
      firstName: 'Jean',
      email: 'jean.mukendi@ecole.cd',
      specialites: ['Mathématiques', 'Physique'],
      coursAssignes: ['1', '3'],
      statut: 'actif'
    },
    {
      id: '2',
      lastName: 'Kabila',
      firstName: 'Marie',
      email: 'marie.kabila@ecole.cd',
      specialites: ['Français', 'Littérature'],
      coursAssignes: ['2'],
      statut: 'actif'
    },
    {
      id: '3',
      lastName: 'Tshisekedi',
      firstName: 'Paul',
      email: 'paul.tshisekedi@ecole.cd',
      specialites: ['Histoire', 'Géographie'],
      coursAssignes: ['4'],
      statut: 'actif'
    },
    {
      id: '4',
      lastName: 'Lumumba',
      firstName: 'Patrice',
      email: 'patrice.lumumba@ecole.cd',
      specialites: ['Sciences Naturelles', 'Biologie'],
      coursAssignes: [],
      statut: 'actif'
    }
  ];

  const mockPlanning: PlanningCours[] = [
    {
      id: '1',
      coursId: '1',
      jour: 'lundi',
      heureDebut: '08:00',
      heureFin: '09:30',
      salle: 'Salle A1',
      className: '6ème Année'
    },
    {
      id: '2',
      coursId: '2',
      jour: 'lundi',
      heureDebut: '09:45',
      heureFin: '11:15',
      salle: 'Salle B2',
      className: '5ème Année'
    },
    {
      id: '3',
      coursId: '1',
      jour: 'mardi',
      heureDebut: '10:00',
      heureFin: '11:30',
      salle: 'Salle A1',
      className: '6ème Année'
    },
    {
      id: '4',
      coursId: '3',
      jour: 'mercredi',
      heureDebut: '14:00',
      heureFin: '15:30',
      salle: 'Laboratoire',
      className: '6ème Année'
    },
    {
      id: '5',
      coursId: '4',
      jour: 'jeudi',
      heureDebut: '08:00',
      heureFin: '09:30',
      salle: 'Salle C3',
      className: '4ème Année'
    },
    {
      id: '6',
      coursId: '2',
      jour: 'vendredi',
      heureDebut: '13:30',
      heureFin: '15:00',
      salle: 'Salle B2',
      className: '5ème Année'
    }
  ];

  const dashboardStats = {
    totalCours: mockCours.length,
    coursActifs: mockCours.filter(c => c.statut === 'actif').length,
    enseignantsAssignes: new Set(mockCours.map(c => c.enseignant.id)).size,
    heuresTotales: mockCours.reduce((sum, c) => sum + c.heuresParSemaine, 0)
  };

  const filteredCours = mockCours.filter(cours => {
    const matchSearch = cours.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       cours.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       `${cours.enseignant.firstName} ${cours.enseignant.lastName}`.toLowerCase().includes(searchTerm.toLowerCase());
    const matchNiveau = niveauFilter === 'all' || cours.niveau === niveauFilter;
    const matchStatut = statutFilter === 'all' || cours.statut === statutFilter;
    
    return matchSearch && matchNiveau && matchStatut;
  });

  const handleNouveauCoursChange = (field: keyof NouveauCours, value: string | number) => {
    setNouveauCours(prev => ({ ...prev, [field]: value }));
  };

  const handleSaveNouveauCours = () => {
    if (!nouveauCours.nom || !nouveauCours.code || !nouveauCours.niveau || !nouveauCours.className || !nouveauCours.enseignantId) {
      alert('Veuillez remplir tous les champs obligatoires');
      return;
    }
    alert('Nouveau cours créé avec succès !');
    setShowNouveauCoursModal(false);
    setNouveauCours({
      nom: '',
      code: '',
      niveau: '',
      className: '',
      enseignantId: '',
      heuresParSemaine: 1,
      coefficient: 1,
      description: ''
    });
  };

  const handleAssignEnseignant = (coursId: string, enseignantId: string) => {
    alert(`Assigner l'enseignant ${enseignantId} au cours ${coursId}`);
  };

  const handleNouveauCreneauChange = (field: keyof NouveauCreneau, value: string) => {
    setNouveauCreneau(prev => ({ ...prev, [field]: value }));
  };

  const handleSaveNouveauCreneau = () => {
    if (!nouveauCreneau.coursId || !nouveauCreneau.salle || !nouveauCreneau.className) {
      alert('Veuillez remplir tous les champs obligatoires');
      return;
    }
    alert('Nouveau créneau créé avec succès !');
    setShowNouveauCreneauModal(false);
    setNouveauCreneau({
      coursId: '',
      jour: 'lundi',
      heureDebut: '08:00',
      heureFin: '09:30',
      salle: '',
      className: ''
    });
  };

  const handleEditCreneau = (creneau: PlanningCours) => {
    setSelectedCreneau(creneau);
    setNouveauCreneau({
      coursId: creneau.coursId,
      jour: creneau.jour,
      heureDebut: creneau.heureDebut,
      heureFin: creneau.heureFin,
      salle: creneau.salle,
      className: creneau.className
    });
    setShowEditCreneauModal(true);
  };

  const handleSaveEditCreneau = () => {
    if (!nouveauCreneau.coursId || !nouveauCreneau.salle || !nouveauCreneau.className) {
      alert('Veuillez remplir tous les champs obligatoires');
      return;
    }
    alert('Créneau modifié avec succès !');
    setShowEditCreneauModal(false);
    setSelectedCreneau(null);
    setNouveauCreneau({
      coursId: '',
      jour: 'lundi',
      heureDebut: '08:00',
      heureFin: '09:30',
      salle: '',
      className: ''
    });
  };

  const handleDeleteCreneau = (creneauId: string) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce créneau ?')) {
      alert(`Créneau ${creneauId} supprimé avec succès !`);
    }
  };

  const handleAddCreneauToSlot = (jour: string, heure: string) => {
    setNouveauCreneau({
      coursId: '',
      jour: jour as 'lundi' | 'mardi' | 'mercredi' | 'jeudi' | 'vendredi' | 'samedi',
      heureDebut: heure,
      heureFin: getNextHour(heure),
      salle: '',
      className: ''
    });
    setShowNouveauCreneauModal(true);
  };

  const getNextHour = (heure: string): string => {
    const heures = ['08:00', '09:30', '11:00', '13:30', '15:00', '16:30'];
    const currentIndex = heures.indexOf(heure);
    return currentIndex < heures.length - 1 ? heures[currentIndex + 1] : '16:30';
  };

  const handleUnassignEnseignant = (coursId: string) => {
    if (confirm('Êtes-vous sûr de vouloir désassigner cet enseignant ?')) {
      alert(`Désassigner l'enseignant du cours ${coursId}`);
    }
  };

  const getStatutBadge = (statut: string) => {
    switch (statut) {
      case 'actif':
        return <AdminEcoleBadge variant="success" size="sm">Actif</AdminEcoleBadge>;
      case 'inactif':
        return <AdminEcoleBadge variant="warning" size="sm">Inactif</AdminEcoleBadge>;
      case 'suspendu':
        return <AdminEcoleBadge variant="error" size="sm">Suspendu</AdminEcoleBadge>;
      default:
        return <AdminEcoleBadge variant="info" size="sm">{statut}</AdminEcoleBadge>;
    }
  };

  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Cours</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{dashboardStats.totalCours}</p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900/50 rounded-lg">
              <BookOpen className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Cours Actifs</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{dashboardStats.coursActifs}</p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900/50 rounded-lg">
              <Calendar className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Enseignants</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{dashboardStats.enseignantsAssignes}</p>
            </div>
            <div className="p-3 bg-purple-100 dark:bg-purple-900/50 rounded-lg">
              <Users className="h-6 w-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Heures/Semaine</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{dashboardStats.heuresTotales}h</p>
            </div>
            <div className="p-3 bg-orange-100 dark:bg-orange-900/50 rounded-lg">
              <Clock className="h-6 w-6 text-orange-600 dark:text-orange-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Cours récents */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm">
        <div className="p-6 border-b border-gray-200 dark:border-slate-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Cours Récents</h3>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {mockCours.slice(0, 5).map((cours) => (
              <div key={cours.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-700 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="p-2 bg-emerald-100 dark:bg-emerald-900/50 rounded-lg">
                    <BookOpen className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white">{cours.nom}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {cours.className} • {cours.enseignant.firstName} {cours.enseignant.lastName}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {getStatutBadge(cours.statut)}
                  <span className="text-sm text-gray-500 dark:text-gray-400">{cours.heuresParSemaine}h/sem</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderPlanning = () => {
    const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
    const heures = ['08:00', '09:30', '11:00', '13:30', '15:00'];

    return (
      <div className="space-y-6">
        {/* En-tête */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Planning des Cours</h2>
              <p className="text-gray-600 dark:text-gray-400 mt-1">Vue hebdomadaire des cours programmés</p>
            </div>
            <button
              onClick={() => setShowNouveauCreneauModal(true)}
              className="flex items-center space-x-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
            >
              <Plus className="h-4 w-4" />
              <span>Ajouter créneau</span>
            </button>
          </div>
        </div>

        {/* Grille de planning */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px]">
              <thead className="bg-gray-50 dark:bg-slate-700">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 dark:text-gray-300">Heure</th>
                  {jours.map(jour => (
                    <th key={jour} className="px-4 py-3 text-center text-sm font-medium text-gray-700 dark:text-gray-300 capitalize">
                      {jour}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-slate-600">
                {heures.map(heure => (
                  <tr key={heure} className="hover:bg-gray-50 dark:hover:bg-slate-700/50">
                    <td className="px-4 py-4 text-sm font-medium text-gray-900 dark:text-white">
                      {heure}
                    </td>
                    {jours.map(jour => {
                      const cours = mockPlanning.find(p => p.jour === jour && p.heureDebut === heure);
                      const coursInfo = cours ? mockCours.find(c => c.id === cours.coursId) : null;
                      
                      return (
                        <td key={`${jour}-${heure}`} className="px-4 py-4">
                          {cours && coursInfo ? (
                            <div 
                              onClick={() => handleEditCreneau(cours)}
                              className="bg-emerald-100 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-700 rounded-lg p-3 cursor-pointer hover:bg-emerald-200 dark:hover:bg-emerald-900/50 transition-colors group"
                            >
                              <div className="flex items-start justify-between">
                                <div className="flex-1">
                                  <div className="text-sm font-medium text-emerald-900 dark:text-emerald-100">
                                    {coursInfo.nom}
                                  </div>
                                  <div className="text-xs text-emerald-700 dark:text-emerald-300 mt-1">
                                    {cours.className} • {cours.salle}
                                  </div>
                                  <div className="text-xs text-emerald-600 dark:text-emerald-400">
                                    {coursInfo.enseignant.firstName} {coursInfo.enseignant.lastName}
                                  </div>
                                  <div className="text-xs text-emerald-500 dark:text-emerald-500 mt-1">
                                    {cours.heureDebut} - {cours.heureFin}
                                  </div>
                                </div>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleDeleteCreneau(cours.id);
                                  }}
                                  className="opacity-0 group-hover:opacity-100 p-1 text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 transition-all"
                                >
                                  <X className="h-3 w-3" />
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div 
                              onClick={() => handleAddCreneauToSlot(jour, heure)}
                              className="h-16 border-2 border-dashed border-gray-200 dark:border-slate-600 rounded-lg flex items-center justify-center text-gray-400 dark:text-slate-500 text-xs hover:border-emerald-300 dark:hover:border-emerald-600 cursor-pointer transition-colors"
                            >
                              +
                            </div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Légende */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Cours programmés cette semaine</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockPlanning.map(planning => {
              const cours = mockCours.find(c => c.id === planning.coursId);
              if (!cours) return null;
              
              return (
                <div key={planning.id} className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-slate-700 rounded-lg">
                  <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-gray-900 dark:text-white">
                      {cours.nom} - {planning.className}
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">
                      {planning.jour.charAt(0).toUpperCase() + planning.jour.slice(1)} • {planning.heureDebut}-{planning.heureFin} • {planning.salle}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  const renderEnseignants = () => {
    return (
      <div className="space-y-6">
        {/* En-tête */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Attribution Enseignants</h2>
              <p className="text-gray-600 dark:text-gray-400 mt-1">Gérer les attributions cours-enseignants</p>
            </div>
          </div>
        </div>

        {/* Statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                <Users className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Enseignants</p>
                <p className="text-2xl font-semibold text-gray-900 dark:text-white">{mockEnseignants.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-3 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg">
                <BookOpen className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Cours Assignés</p>
                <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                  {mockEnseignants.reduce((sum, e) => sum + e.coursAssignes.length, 0)}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-3 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
                <Clock className="h-6 w-6 text-orange-600 dark:text-orange-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Enseignants Libres</p>
                <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                  {mockEnseignants.filter(e => e.coursAssignes.length === 0).length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                <Users className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Cours Sans Enseignant</p>
                <p className="text-2xl font-semibold text-gray-900 dark:text-white">0</p>
              </div>
            </div>
          </div>
        </div>

        {/* Liste des enseignants et leurs cours */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-200 dark:border-slate-600">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Enseignants et Cours Assignés</h3>
          </div>
          <div className="divide-y divide-gray-200 dark:divide-slate-600">
            {mockEnseignants.map(enseignant => (
              <div key={enseignant.id} className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center">
                      <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                        {enseignant.firstName.charAt(0)}{enseignant.lastName.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h4 className="text-lg font-medium text-gray-900 dark:text-white">
                        {enseignant.firstName} {enseignant.lastName}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{enseignant.email}</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <AdminEcoleBadge variant={enseignant.statut === 'actif' ? 'success' : 'error'}>
                          {enseignant.statut}
                        </AdminEcoleBadge>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          Spécialités: {enseignant.specialites.join(', ')}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Cours assignés */}
                <div className="mt-4">
                  <h5 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Cours assignés ({enseignant.coursAssignes.length})
                  </h5>
                  {enseignant.coursAssignes.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {enseignant.coursAssignes.map(coursId => {
                        const cours = mockCours.find(c => c.id === coursId);
                        if (!cours) return null;
                        
                        return (
                          <div key={coursId} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-slate-700 rounded-lg">
                            <div>
                              <div className="text-sm font-medium text-gray-900 dark:text-white">
                                {cours.nom}
                              </div>
                              <div className="text-xs text-gray-600 dark:text-gray-400">
                                {cours.className} • {cours.heuresParSemaine}h/sem
                              </div>
                            </div>
                            <button
                              onClick={() => handleUnassignEnseignant(coursId)}
                              className="p-1 text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 transition-colors"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="text-sm text-gray-500 dark:text-gray-400 italic">
                      Aucun cours assigné
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="mt-4 flex space-x-2">
                  <select
                    onChange={(e) => {
                      if (e.target.value) {
                        handleAssignEnseignant(e.target.value, enseignant.id);
                        e.target.value = '';
                      }
                    }}
                    className="px-3 py-1 text-sm border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                  >
                    <option value="">Assigner un cours...</option>
                    {mockCours
                      .filter(cours => !enseignant.coursAssignes.includes(cours.id))
                      .map(cours => (
                        <option key={cours.id} value={cours.id}>
                          {cours.nom} - {cours.className}
                        </option>
                      ))}
                  </select>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const renderListe = () => (
    <div className="space-y-6">
      {/* Filtres et recherche */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Rechercher un cours, code ou enseignant..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
              />
            </div>
          </div>
          
          <select
            value={niveauFilter}
            onChange={(e) => setNiveauFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
          >
            <option value="all">Tous les niveaux</option>
            <option value="Primaire">Primaire</option>
            <option value="Secondaire">Secondaire</option>
          </select>

          <select
            value={statutFilter}
            onChange={(e) => setStatutFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
          >
            <option value="all">Tous les statuts</option>
            <option value="actif">Actif</option>
            <option value="inactif">Inactif</option>
            <option value="suspendu">Suspendu</option>
          </select>

          <button
            onClick={() => setShowNouveauCoursModal(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
          >
            <Plus className="h-4 w-4" />
            <span>Nouveau cours</span>
          </button>
        </div>
      </div>

      {/* Liste des cours */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-slate-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Cours
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Enseignant
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Classe
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Heures/Sem
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-slate-800 divide-y divide-gray-200 dark:divide-slate-700">
              {filteredCours.map((cours) => (
                <tr key={cours.id} className="hover:bg-gray-50 dark:hover:bg-slate-700">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900 dark:text-white">{cours.nom}</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">{cours.code}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 dark:text-white">
                      {cours.enseignant.firstName} {cours.enseignant.lastName}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 dark:text-white">{cours.className}</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">{cours.niveau}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 dark:text-white">{cours.heuresParSemaine}h</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatutBadge(cours.statut)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => alert(`Modifier le cours: ${cours.nom}`)}
                        className="text-emerald-600 hover:text-emerald-900 dark:text-emerald-400 dark:hover:text-emerald-300"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => confirm(`Supprimer le cours "${cours.nom}" ?`) && alert('Cours supprimé')}
                        className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
                      >
                        <Trash2 className="h-4 w-4" />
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
          <BookOpen className="h-8 w-8 mr-3" />
          <div>
            <h1 className="text-3xl font-bold">Gestion des Cours</h1>
            <p className="text-emerald-100 mt-2">
              Gérer les matières, programmes et attribution aux enseignants
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm">
        <div className="flex border-b border-gray-200 dark:border-slate-700">
          {[
            { id: 'dashboard', label: 'Tableau de bord', icon: BookOpen },
            { id: 'liste', label: 'Liste des cours', icon: Search },
            { id: 'planning', label: 'Planning', icon: Calendar },
            { id: 'enseignants', label: 'Enseignants', icon: Users }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setCurrentView(tab.id as CoursView)}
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
      {currentView === 'liste' && renderListe()}
      {currentView === 'planning' && renderPlanning()}
      {currentView === 'enseignants' && renderEnseignants()}

      {/* Modal Nouveau Cours */}
      {showNouveauCoursModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Nouveau Cours</h2>
                <button
                  onClick={() => setShowNouveauCoursModal(false)}
                  className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Nom du cours *
                    </label>
                    <input
                      type="text"
                      value={nouveauCours.nom}
                      onChange={(e) => handleNouveauCoursChange('nom', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                      placeholder="Ex: Mathématiques"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Code du cours *
                    </label>
                    <input
                      type="text"
                      value={nouveauCours.code}
                      onChange={(e) => handleNouveauCoursChange('code', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                      placeholder="Ex: MATH101"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Niveau *
                    </label>
                    <select
                      value={nouveauCours.niveau}
                      onChange={(e) => handleNouveauCoursChange('niveau', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                    >
                      <option value="">Sélectionner un niveau</option>
                      <option value="Primaire">Primaire</option>
                      <option value="Secondaire">Secondaire</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Classe *
                    </label>
                    <select
                      value={nouveauCours.className}
                      onChange={(e) => handleNouveauCoursChange('className', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                    >
                      <option value="">Sélectionner une classe</option>
                      <option value="1ère Année">1ère Année</option>
                      <option value="2ème Année">2ème Année</option>
                      <option value="3ème Année">3ème Année</option>
                      <option value="4ème Année">4ème Année</option>
                      <option value="5ème Année">5ème Année</option>
                      <option value="6ème Année">6ème Année</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Enseignant *
                    </label>
                    <select
                      value={nouveauCours.enseignantId}
                      onChange={(e) => handleNouveauCoursChange('enseignantId', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                    >
                      <option value="">Sélectionner un enseignant</option>
                      {mockEnseignants.map(enseignant => (
                        <option key={enseignant.id} value={enseignant.id}>
                          {enseignant.firstName} {enseignant.lastName}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Heures par semaine
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="20"
                      value={nouveauCours.heuresParSemaine}
                      onChange={(e) => handleNouveauCoursChange('heuresParSemaine', parseInt(e.target.value))}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Coefficient
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="10"
                      value={nouveauCours.coefficient}
                      onChange={(e) => handleNouveauCoursChange('coefficient', parseInt(e.target.value))}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Description
                  </label>
                  <textarea
                    value={nouveauCours.description}
                    onChange={(e) => handleNouveauCoursChange('description', e.target.value)}
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                    placeholder="Description du cours..."
                  />
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowNouveauCoursModal(false)}
                    className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
                  >
                    Annuler
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveNouveauCours}
                    className="flex items-center space-x-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
                  >
                    <Save className="h-4 w-4" />
                    <span>Créer le cours</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Modal Nouveau Créneau */}
      {showNouveauCreneauModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-xl w-full max-w-lg">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Nouveau Créneau</h2>
                <button
                  onClick={() => setShowNouveauCreneauModal(false)}
                  className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Cours *
                  </label>
                  <select
                    value={nouveauCreneau.coursId}
                    onChange={(e) => handleNouveauCreneauChange('coursId', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                  >
                    <option value="">Sélectionner un cours</option>
                    {mockCours.map(cours => (
                      <option key={cours.id} value={cours.id}>
                        {cours.nom} - {cours.className}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Jour *
                    </label>
                    <select
                      value={nouveauCreneau.jour}
                      onChange={(e) => handleNouveauCreneauChange('jour', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                    >
                      <option value="lundi">Lundi</option>
                      <option value="mardi">Mardi</option>
                      <option value="mercredi">Mercredi</option>
                      <option value="jeudi">Jeudi</option>
                      <option value="vendredi">Vendredi</option>
                      <option value="samedi">Samedi</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Classe *
                    </label>
                    <select
                      value={nouveauCreneau.className}
                      onChange={(e) => handleNouveauCreneauChange('className', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                    >
                      <option value="">Sélectionner une classe</option>
                      <option value="1ère Année">1ère Année</option>
                      <option value="2ème Année">2ème Année</option>
                      <option value="3ème Année">3ème Année</option>
                      <option value="4ème Année">4ème Année</option>
                      <option value="5ème Année">5ème Année</option>
                      <option value="6ème Année">6ème Année</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Heure début *
                    </label>
                    <select
                      value={nouveauCreneau.heureDebut}
                      onChange={(e) => handleNouveauCreneauChange('heureDebut', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                    >
                      {Array.from({length: 24}, (_, i) => {
                        const hour = String(i).padStart(2, '0');
                        return [
                          <option key={`${hour}:00`} value={`${hour}:00`}>{hour}:00</option>,
                          <option key={`${hour}:30`} value={`${hour}:30`}>{hour}:30</option>
                        ];
                      }).flat()}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Heure fin *
                    </label>
                    <select
                      value={nouveauCreneau.heureFin}
                      onChange={(e) => handleNouveauCreneauChange('heureFin', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                    >
                      {Array.from({length: 24}, (_, i) => {
                        const hour = String(i).padStart(2, '0');
                        return [
                          <option key={`${hour}:00`} value={`${hour}:00`}>{hour}:00</option>,
                          <option key={`${hour}:30`} value={`${hour}:30`}>{hour}:30</option>
                        ];
                      }).flat()}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Salle *
                  </label>
                  <input
                    type="text"
                    value={nouveauCreneau.salle}
                    onChange={(e) => handleNouveauCreneauChange('salle', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                    placeholder="Ex: Salle A1, Laboratoire..."
                  />
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowNouveauCreneauModal(false)}
                    className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
                  >
                    Annuler
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveNouveauCreneau}
                    className="flex items-center space-x-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
                  >
                    <Save className="h-4 w-4" />
                    <span>Créer le créneau</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Modal Modifier Créneau */}
      {showEditCreneauModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-xl w-full max-w-lg">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Modifier Créneau</h2>
                <button
                  onClick={() => {
                    setShowEditCreneauModal(false);
                    setSelectedCreneau(null);
                  }}
                  className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {selectedCreneau && (
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Cours *
                    </label>
                    <select
                      value={nouveauCreneau.coursId}
                      onChange={(e) => handleNouveauCreneauChange('coursId', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                    >
                      <option value="">Sélectionner un cours</option>
                      {mockCours.map(cours => (
                        <option key={cours.id} value={cours.id}>
                          {cours.nom} - {cours.className}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Jour *
                      </label>
                      <select
                        value={nouveauCreneau.jour}
                        onChange={(e) => handleNouveauCreneauChange('jour', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                      >
                        <option value="lundi">Lundi</option>
                        <option value="mardi">Mardi</option>
                        <option value="mercredi">Mercredi</option>
                        <option value="jeudi">Jeudi</option>
                        <option value="vendredi">Vendredi</option>
                        <option value="samedi">Samedi</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Classe *
                      </label>
                      <select
                        value={nouveauCreneau.className}
                        onChange={(e) => handleNouveauCreneauChange('className', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                      >
                        <option value="">Sélectionner une classe</option>
                        <option value="1ère Année">1ère Année</option>
                        <option value="2ème Année">2ème Année</option>
                        <option value="3ème Année">3ème Année</option>
                        <option value="4ème Année">4ème Année</option>
                        <option value="5ème Année">5ème Année</option>
                        <option value="6ème Année">6ème Année</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Heure début *
                      </label>
                      <select
                        value={nouveauCreneau.heureDebut}
                        onChange={(e) => handleNouveauCreneauChange('heureDebut', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                      >
                        <option value="08:00">08:00</option>
                        <option value="09:30">09:30</option>
                        <option value="11:00">11:00</option>
                        <option value="13:30">13:30</option>
                        <option value="15:00">15:00</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Heure fin *
                      </label>
                      <select
                        value={nouveauCreneau.heureFin}
                        onChange={(e) => handleNouveauCreneauChange('heureFin', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                      >
                        <option value="09:30">09:30</option>
                        <option value="11:00">11:00</option>
                        <option value="12:30">12:30</option>
                        <option value="15:00">15:00</option>
                        <option value="16:30">16:30</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Salle *
                    </label>
                    <input
                      type="text"
                      value={nouveauCreneau.salle}
                      onChange={(e) => handleNouveauCreneauChange('salle', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                      placeholder="Ex: Salle A1, Laboratoire..."
                    />
                  </div>

                  <div className="flex justify-end space-x-3 pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        setShowEditCreneauModal(false);
                        setSelectedCreneau(null);
                      }}
                      className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
                    >
                      Annuler
                    </button>
                    <button
                      type="button"
                      onClick={handleSaveEditCreneau}
                      className="flex items-center space-x-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
                    >
                      <Save className="h-4 w-4" />
                      <span>Modifier le créneau</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CoursManagement;
