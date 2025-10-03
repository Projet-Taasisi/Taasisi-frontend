import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  Plus, 
  Edit, 
  Trash2, 
  Save,
  X,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  User,
  MapPin
} from 'lucide-react';

interface Cours {
  id: string;
  matiere: string;
  enseignant: string;
  salle: string;
  heureDebut: string;
  heureFin: string;
  couleur: string;
}

interface EmploiTemps {
  [jour: string]: {
    [heure: string]: Cours | null;
  };
}

interface EmploisTempsProps {
  classeId?: string;
  className?: string;
}

const EmploisTemps: React.FC<EmploisTempsProps> = ({ classeId, className = "5ème Primaire A" }) => {
  const [selectedWeek, setSelectedWeek] = useState(new Date());
  const [isEditing, setIsEditing] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<{ jour: string; heure: string } | null>(null);

  // Heures de cours
  const heures = [
    '07:30-08:15',
    '08:15-09:00',
    '09:00-09:45',
    '09:45-10:00', // Récréation
    '10:00-10:45',
    '10:45-11:30',
    '11:30-12:15',
    '12:15-13:30', // Pause déjeuner
    '13:30-14:15',
    '14:15-15:00',
    '15:00-15:45'
  ];

  // Jours de la semaine
  const jours = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];

  // Données fictives de l'emploi du temps
  const [emploiTemps, setEmploiTemps] = useState<EmploiTemps>({
    'Lundi': {
      '07:30-08:15': {
        id: '1',
        matiere: 'Mathématiques',
        enseignant: 'M. Mukendi',
        salle: 'Salle 101',
        heureDebut: '07:30',
        heureFin: '08:15',
        couleur: 'bg-blue-500'
      },
      '08:15-09:00': {
        id: '2',
        matiere: 'Français',
        enseignant: 'Mme Kabila',
        salle: 'Salle 102',
        heureDebut: '08:15',
        heureFin: '09:00',
        couleur: 'bg-green-500'
      },
      '09:00-09:45': {
        id: '3',
        matiere: 'Sciences',
        enseignant: 'M. Kasongo',
        salle: 'Labo 1',
        heureDebut: '09:00',
        heureFin: '09:45',
        couleur: 'bg-purple-500'
      },
      '10:00-10:45': {
        id: '4',
        matiere: 'Histoire',
        enseignant: 'M. Tshisekedi',
        salle: 'Salle 103',
        heureDebut: '10:00',
        heureFin: '10:45',
        couleur: 'bg-orange-500'
      },
      '10:45-11:30': {
        id: '5',
        matiere: 'Anglais',
        enseignant: 'Mme Mbuyi',
        salle: 'Salle 104',
        heureDebut: '10:45',
        heureFin: '11:30',
        couleur: 'bg-red-500'
      },
      '13:30-14:15': {
        id: '6',
        matiere: 'Éducation Physique',
        enseignant: 'M. Ngozi',
        salle: 'Gymnase',
        heureDebut: '13:30',
        heureFin: '14:15',
        couleur: 'bg-yellow-500'
      }
    },
    'Mardi': {
      '07:30-08:15': {
        id: '7',
        matiere: 'Français',
        enseignant: 'Mme Kabila',
        salle: 'Salle 102',
        heureDebut: '07:30',
        heureFin: '08:15',
        couleur: 'bg-green-500'
      },
      '08:15-09:00': {
        id: '8',
        matiere: 'Mathématiques',
        enseignant: 'M. Mukendi',
        salle: 'Salle 101',
        heureDebut: '08:15',
        heureFin: '09:00',
        couleur: 'bg-blue-500'
      },
      '10:00-10:45': {
        id: '9',
        matiere: 'Géographie',
        enseignant: 'M. Tshisekedi',
        salle: 'Salle 103',
        heureDebut: '10:00',
        heureFin: '10:45',
        couleur: 'bg-indigo-500'
      },
      '13:30-14:15': {
        id: '10',
        matiere: 'Arts Plastiques',
        enseignant: 'Mme Lumumba',
        salle: 'Atelier',
        heureDebut: '13:30',
        heureFin: '14:15',
        couleur: 'bg-pink-500'
      }
    },
    'Mercredi': {
      '07:30-08:15': {
        id: '11',
        matiere: 'Mathématiques',
        enseignant: 'M. Mukendi',
        salle: 'Salle 101',
        heureDebut: '07:30',
        heureFin: '08:15',
        couleur: 'bg-blue-500'
      },
      '08:15-09:00': {
        id: '12',
        matiere: 'Sciences',
        enseignant: 'M. Kasongo',
        salle: 'Labo 1',
        heureDebut: '08:15',
        heureFin: '09:00',
        couleur: 'bg-purple-500'
      },
      '10:00-10:45': {
        id: '13',
        matiere: 'Anglais',
        enseignant: 'Mme Mbuyi',
        salle: 'Salle 104',
        heureDebut: '10:00',
        heureFin: '10:45',
        couleur: 'bg-red-500'
      }
    },
    'Jeudi': {
      '07:30-08:15': {
        id: '14',
        matiere: 'Français',
        enseignant: 'Mme Kabila',
        salle: 'Salle 102',
        heureDebut: '07:30',
        heureFin: '08:15',
        couleur: 'bg-green-500'
      },
      '08:15-09:00': {
        id: '15',
        matiere: 'Histoire',
        enseignant: 'M. Tshisekedi',
        salle: 'Salle 103',
        heureDebut: '08:15',
        heureFin: '09:00',
        couleur: 'bg-orange-500'
      },
      '10:00-10:45': {
        id: '16',
        matiere: 'Mathématiques',
        enseignant: 'M. Mukendi',
        salle: 'Salle 101',
        heureDebut: '10:00',
        heureFin: '10:45',
        couleur: 'bg-blue-500'
      },
      '13:30-14:15': {
        id: '17',
        matiere: 'Musique',
        enseignant: 'Mme Kalonji',
        salle: 'Salle de Musique',
        heureDebut: '13:30',
        heureFin: '14:15',
        couleur: 'bg-teal-500'
      }
    },
    'Vendredi': {
      '07:30-08:15': {
        id: '18',
        matiere: 'Sciences',
        enseignant: 'M. Kasongo',
        salle: 'Labo 1',
        heureDebut: '07:30',
        heureFin: '08:15',
        couleur: 'bg-purple-500'
      },
      '08:15-09:00': {
        id: '19',
        matiere: 'Anglais',
        enseignant: 'Mme Mbuyi',
        salle: 'Salle 104',
        heureDebut: '08:15',
        heureFin: '09:00',
        couleur: 'bg-red-500'
      },
      '10:00-10:45': {
        id: '20',
        matiere: 'Français',
        enseignant: 'Mme Kabila',
        salle: 'Salle 102',
        heureDebut: '10:00',
        heureFin: '10:45',
        couleur: 'bg-green-500'
      },
      '13:30-14:15': {
        id: '21',
        matiere: 'Éducation Physique',
        enseignant: 'M. Ngozi',
        salle: 'Gymnase',
        heureDebut: '13:30',
        heureFin: '14:15',
        couleur: 'bg-yellow-500'
      }
    },
    'Samedi': {
      '07:30-08:15': {
        id: '22',
        matiere: 'Révisions',
        enseignant: 'Mme Kabila',
        salle: 'Salle 102',
        heureDebut: '07:30',
        heureFin: '08:15',
        couleur: 'bg-gray-500'
      },
      '08:15-09:00': {
        id: '23',
        matiere: 'Évaluation',
        enseignant: 'M. Mukendi',
        salle: 'Salle 101',
        heureDebut: '08:15',
        heureFin: '09:00',
        couleur: 'bg-gray-600'
      }
    }
  });

  const isRecreation = (heure: string) => {
    return heure === '09:45-10:00' || heure === '12:15-13:30';
  };

  const getWeekDates = (date: Date) => {
    const start = new Date(date);
    start.setDate(date.getDate() - date.getDay() + 1); // Lundi
    
    const dates = [];
    for (let i = 0; i < 6; i++) {
      const day = new Date(start);
      day.setDate(start.getDate() + i);
      dates.push(day);
    }
    return dates;
  };

  const weekDates = getWeekDates(selectedWeek);

  const handleAddCours = (jour: string, heure: string) => {
    setSelectedSlot({ jour, heure });
    setShowAddModal(true);
  };

  const handleEditCours = (cours: Cours) => {
    // Logique pour éditer un cours
    console.log('Éditer cours:', cours);
  };

  const handleDeleteCours = (jour: string, heure: string) => {
    setEmploiTemps(prev => ({
      ...prev,
      [jour]: {
        ...prev[jour],
        [heure]: null
      }
    }));
  };

  const navigateWeek = (direction: 'prev' | 'next') => {
    const newDate = new Date(selectedWeek);
    newDate.setDate(selectedWeek.getDate() + (direction === 'next' ? 7 : -7));
    setSelectedWeek(newDate);
  };

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Emploi du Temps</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            {className} - Semaine du {weekDates[0].toLocaleDateString('fr-FR')} au {weekDates[5].toLocaleDateString('fr-FR')}
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setIsEditing(!isEditing)}
            className={`px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors ${
              isEditing 
                ? 'bg-green-600 hover:bg-green-700 text-white' 
                : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}
          >
            {isEditing ? <Save className="h-4 w-4" /> : <Edit className="h-4 w-4" />}
            <span>{isEditing ? 'Sauvegarder' : 'Modifier'}</span>
          </button>
        </div>
      </div>

      {/* Navigation semaine */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-4 shadow-sm border border-gray-200 dark:border-slate-700">
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigateWeek('prev')}
            className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
          >
            <ChevronLeft className="h-5 w-5 text-gray-600 dark:text-gray-400" />
          </button>
          
          <div className="flex items-center space-x-2">
            <Calendar className="h-5 w-5 text-gray-600 dark:text-gray-400" />
            <span className="text-lg font-semibold text-gray-900 dark:text-white">
              Semaine du {weekDates[0].toLocaleDateString('fr-FR')}
            </span>
          </div>
          
          <button
            onClick={() => navigateWeek('next')}
            className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
          >
            <ChevronRight className="h-5 w-5 text-gray-600 dark:text-gray-400" />
          </button>
        </div>
      </div>

      {/* Grille emploi du temps */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-slate-700">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider w-32">
                  Horaires
                </th>
                {jours.map((jour, index) => (
                  <th key={jour} className="px-4 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider min-w-40">
                    <div>
                      <div>{jour}</div>
                      <div className="text-xs font-normal text-gray-400 dark:text-gray-500 mt-1">
                        {weekDates[index]?.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' })}
                      </div>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-slate-800 divide-y divide-gray-200 dark:divide-slate-700">
              {heures.map((heure) => (
                <tr key={heure} className={isRecreation(heure) ? 'bg-gray-50 dark:bg-slate-700/50' : ''}>
                  <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white border-r border-gray-200 dark:border-slate-700">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-gray-400" />
                      <span>{heure}</span>
                    </div>
                  </td>
                  {jours.map((jour) => (
                    <td key={`${jour}-${heure}`} className="px-2 py-1 text-center relative">
                      {isRecreation(heure) ? (
                        <div className="text-sm text-gray-500 dark:text-gray-400 italic">
                          {heure === '09:45-10:00' ? 'Récréation' : 'Pause Déjeuner'}
                        </div>
                      ) : emploiTemps[jour]?.[heure] ? (
                        <div className={`${emploiTemps[jour][heure]!.couleur} text-white p-2 rounded-lg text-xs relative group`}>
                          <div className="font-medium">{emploiTemps[jour][heure]!.matiere}</div>
                          <div className="flex items-center justify-center space-x-1 mt-1">
                            <User className="h-3 w-3" />
                            <span className="truncate">{emploiTemps[jour][heure]!.enseignant}</span>
                          </div>
                          <div className="flex items-center justify-center space-x-1">
                            <MapPin className="h-3 w-3" />
                            <span className="truncate">{emploiTemps[jour][heure]!.salle}</span>
                          </div>
                          
                          {isEditing && (
                            <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity">
                              <div className="flex space-x-1">
                                <button
                                  onClick={() => handleEditCours(emploiTemps[jour][heure]!)}
                                  className="p-1 bg-white/20 hover:bg-white/30 rounded"
                                >
                                  <Edit className="h-3 w-3" />
                                </button>
                                <button
                                  onClick={() => handleDeleteCours(jour, heure)}
                                  className="p-1 bg-white/20 hover:bg-white/30 rounded"
                                >
                                  <Trash2 className="h-3 w-3" />
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      ) : isEditing ? (
                        <button
                          onClick={() => handleAddCours(jour, heure)}
                          className="w-full h-16 border-2 border-dashed border-gray-300 dark:border-slate-600 rounded-lg hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors flex items-center justify-center"
                        >
                          <Plus className="h-5 w-5 text-gray-400" />
                        </button>
                      ) : (
                        <div className="h-16 flex items-center justify-center text-gray-400 dark:text-gray-600">
                          <span className="text-xs">Libre</span>
                        </div>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Légende */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Légende des Matières</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-blue-500 rounded"></div>
            <span className="text-sm text-gray-700 dark:text-gray-300">Mathématiques</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-green-500 rounded"></div>
            <span className="text-sm text-gray-700 dark:text-gray-300">Français</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-purple-500 rounded"></div>
            <span className="text-sm text-gray-700 dark:text-gray-300">Sciences</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-orange-500 rounded"></div>
            <span className="text-sm text-gray-700 dark:text-gray-300">Histoire</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-red-500 rounded"></div>
            <span className="text-sm text-gray-700 dark:text-gray-300">Anglais</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-yellow-500 rounded"></div>
            <span className="text-sm text-gray-700 dark:text-gray-300">Éducation Physique</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-indigo-500 rounded"></div>
            <span className="text-sm text-gray-700 dark:text-gray-300">Géographie</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-pink-500 rounded"></div>
            <span className="text-sm text-gray-700 dark:text-gray-300">Arts Plastiques</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-teal-500 rounded"></div>
            <span className="text-sm text-gray-700 dark:text-gray-300">Musique</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-gray-500 rounded"></div>
            <span className="text-sm text-gray-700 dark:text-gray-300">Révisions/Évaluation</span>
          </div>
        </div>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Heures de Cours</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">28h/semaine</p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900/50 rounded-xl">
              <Clock className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Matières</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">9 matières</p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900/50 rounded-xl">
              <BookOpen className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Enseignants</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">7 enseignants</p>
            </div>
            <div className="p-3 bg-purple-100 dark:bg-purple-900/50 rounded-xl">
              <User className="h-6 w-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmploisTemps;
