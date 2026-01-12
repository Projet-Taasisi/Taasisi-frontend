import React, { useState, useRef } from 'react';
import { 
  Search,
  Plus,
  Download,
  Upload,
  Edit,
  Trash2,
  BookOpen,
  Users,
  Calendar,
  Award,
  TrendingUp,
  FileSpreadsheet,
  X,
  Save,
  FileText
} from 'lucide-react';

interface Note {
  id: string;
  eleveId: string;
  eleveLastName: string;
  eleveFirstName: string;
  matiere: string;
  enseignant: string;
  className: string;
  typeEvaluation: 'interrogation' | 'devoir' | 'examen' | 'composition';
  note: number;
  noteMax: number;
  date: string;
  periode: string;
  commentaire?: string;
}

interface Statistiques {
  moyenneGenerale: number;
  nombreNotes: number;
  tauxReussite: number;
  meilleureNote: number;
  plusFaibleNote: number;
}

interface NouvelleNote {
  eleveId: string;
  matiere: string;
  enseignant: string;
  className: string;
  typeEvaluation: 'interrogation' | 'devoir' | 'examen' | 'composition';
  note: number;
  noteMax: number;
  date: string;
  periode: string;
  commentaire: string;
}

const NotesManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClasse, setSelectedClasse] = useState('');
  const [selectedMatiere, setSelectedMatiere] = useState('');
  const [selectedPeriode, setSelectedPeriode] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [showNouvelleNoteModal, setShowNouvelleNoteModal] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  const [nouvelleNote, setNouvelleNote] = useState<NouvelleNote>({
    eleveId: '',
    matiere: '',
    enseignant: '',
    className: '',
    typeEvaluation: 'interrogation',
    note: 0,
    noteMax: 20,
    date: new Date().toISOString().split('T')[0],
    periode: 'Trimestre 2',
    commentaire: ''
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Données fictives
  const notes: Note[] = [
    {
      id: '1',
      eleveId: '1',
      eleveLastName: 'Mukendi',
      eleveFirstName: 'Jean',
      matiere: 'Mathématiques',
      enseignant: 'Prof. Kabila',
      className: '5ème Primaire A',
      typeEvaluation: 'interrogation',
      note: 16,
      noteMax: 20,
      date: '2024-03-15',
      periode: 'Trimestre 2',
      commentaire: 'Très bon travail'
    },
    {
      id: '2',
      eleveId: '2',
      eleveLastName: 'Tshisekedi',
      eleveFirstName: 'Marie',
      matiere: 'Français',
      enseignant: 'Prof. Lumumba',
      className: '5ème Primaire A',
      typeEvaluation: 'devoir',
      note: 14,
      noteMax: 20,
      date: '2024-03-14',
      periode: 'Trimestre 2',
      commentaire: 'Peut mieux faire'
    },
    {
      id: '3',
      eleveId: '3',
      eleveLastName: 'Kasongo',
      eleveFirstName: 'Paul',
      matiere: 'Sciences',
      enseignant: 'Prof. Mobutu',
      className: '6ème Primaire B',
      typeEvaluation: 'examen',
      note: 18,
      noteMax: 20,
      date: '2024-03-13',
      periode: 'Trimestre 2',
      commentaire: 'Excellent'
    },
    {
      id: '4',
      eleveId: '1',
      eleveLastName: 'Mukendi',
      eleveFirstName: 'Jean',
      matiere: 'Histoire',
      enseignant: 'Prof. Kasa-Vubu',
      className: '5ème Primaire A',
      typeEvaluation: 'composition',
      note: 12,
      noteMax: 20,
      date: '2024-03-12',
      periode: 'Trimestre 2',
      commentaire: 'Travail satisfaisant'
    }
  ];

  const classes = ['5ème Primaire A', '5ème Primaire B', '6ème Primaire A', '6ème Primaire B'];
  const matieres = ['Mathématiques', 'Français', 'Sciences', 'Histoire', 'Géographie'];
  const periodes = ['Trimestre 1', 'Trimestre 2', 'Trimestre 3'];
  const typesEvaluation = ['interrogation', 'devoir', 'examen', 'composition'];
  const enseignants = ['Prof. Kabila', 'Prof. Lumumba', 'Prof. Mobutu', 'Prof. Kasa-Vubu'];
  
  // Données fictives d'élèves
  const eleves = [
    { id: '1', lastName: 'Mukendi', firstName: 'Jean', className: '5ème Primaire A' },
    { id: '2', lastName: 'Tshisekedi', firstName: 'Marie', className: '5ème Primaire A' },
    { id: '3', lastName: 'Kasongo', firstName: 'Paul', className: '6ème Primaire B' },
    { id: '4', lastName: 'Kabila', firstName: 'Sarah', className: '5ème Primaire B' },
    { id: '5', lastName: 'Lumumba', firstName: 'David', className: '6ème Primaire A' }
  ];

  const statistiques: Statistiques = {
    moyenneGenerale: 15.2,
    nombreNotes: notes.length,
    tauxReussite: 85.5,
    meilleureNote: Math.max(...notes.map(n => n.note)),
    plusFaibleNote: Math.min(...notes.map(n => n.note))
  };

  const filteredNotes = notes.filter(note => {
    const matchesSearch = 
      note.eleveLastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.eleveFirstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.matiere.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesClasse = !selectedClasse || note.className === selectedClasse;
    const matchesMatiere = !selectedMatiere || note.matiere === selectedMatiere;
    const matchesPeriode = !selectedPeriode || note.periode === selectedPeriode;
    const matchesType = !selectedType || note.typeEvaluation === selectedType;

    return matchesSearch && matchesClasse && matchesMatiere && matchesPeriode && matchesType;
  });

  const getTypeEvaluationBadge = (type: string) => {
    const badges = {
      interrogation: 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300',
      devoir: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
      examen: 'bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-300',
      composition: 'bg-orange-100 text-orange-800 dark:bg-orange-900/50 dark:text-orange-300'
    };
    
    return badges[type as keyof typeof badges] || badges.interrogation;
  };

  const getTypeEvaluationText = (type: string) => {
    const texts = {
      interrogation: 'Interrogation',
      devoir: 'Devoir',
      examen: 'Examen',
      composition: 'Composition'
    };
    
    return texts[type as keyof typeof texts] || 'Interrogation';
  };

  const getNoteColor = (note: number, noteMax: number) => {
    const pourcentage = (note / noteMax) * 100;
    if (pourcentage >= 80) return 'text-green-600 dark:text-green-400';
    if (pourcentage >= 60) return 'text-blue-600 dark:text-blue-400';
    if (pourcentage >= 40) return 'text-orange-600 dark:text-orange-400';
    return 'text-red-600 dark:text-red-400';
  };

  const handleNouvelleNoteChange = (field: keyof NouvelleNote, value: string | number) => {
    setNouvelleNote(prev => ({ ...prev, [field]: value }));
  };

  const handleSaveNouvelleNote = () => {
    // Validation des champs obligatoires
    const champsManquants = [];
    
    if (!nouvelleNote.eleveId) champsManquants.push('Élève');
    if (!nouvelleNote.matiere) champsManquants.push('Matière');
    if (!nouvelleNote.enseignant) champsManquants.push('Enseignant');
    if (!nouvelleNote.className) champsManquants.push('Classe');
    if (!nouvelleNote.date) champsManquants.push('Date');
    
    if (champsManquants.length > 0) {
      alert(`Veuillez remplir les champs obligatoires suivants :\n• ${champsManquants.join('\n• ')}`);
      return;
    }
    
    // Validation de la note
    if (nouvelleNote.note < 0 || nouvelleNote.note > nouvelleNote.noteMax) {
      alert(`La note doit être comprise entre 0 et ${nouvelleNote.noteMax}`);
      return;
    }
    
    // Validation de la note max
    if (nouvelleNote.noteMax <= 0) {
      alert('La note maximale doit être supérieure à 0');
      return;
    }
    
    // Validation de la date
    const dateNote = new Date(nouvelleNote.date);
    const aujourdhui = new Date();
    if (dateNote > aujourdhui) {
      alert('La date de la note ne peut pas être dans le futur');
      return;
    }
    
    console.log('Note à enregistrer:', nouvelleNote);
    alert('Note ajoutée avec succès !');
    setShowNouvelleNoteModal(false);
    setNouvelleNote({
      eleveId: '',
      matiere: '',
      enseignant: '',
      className: '',
      typeEvaluation: 'interrogation',
      note: 0,
      noteMax: 20,
      date: new Date().toISOString().split('T')[0],
      periode: 'Trimestre 2',
      commentaire: ''
    });
  };

  const handleAddNote = () => {
    setShowNouvelleNoteModal(true);
  };

  const handleEditNote = (note: Note) => {
    console.log('Modification de la note:', note);
    // Ici vous pouvez ajouter la logique pour ouvrir le formulaire d'édition
  };

  const handleDeleteNote = (noteId: string) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette note ?')) {
      console.log('Suppression de la note:', noteId);
      // Ici vous pouvez ajouter la logique de suppression
    }
  };

  const handleImportNotes = () => {
    setShowImportModal(true);
  };

  const handleFileImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        if (file.name.endsWith('.csv')) {
          // Traitement CSV
          const lines = content.split('\n');
          const headers = lines[0].split(',');
          console.log('Import CSV - Headers:', headers);
          console.log('Import CSV - Lignes:', lines.length - 1);
          alert(`Import réussi ! ${lines.length - 1} lignes traitées.`);
        } else if (file.name.endsWith('.json')) {
          // Traitement JSON
          const data = JSON.parse(content);
          console.log('Import JSON - Données:', data);
          alert(`Import réussi ! ${Array.isArray(data) ? data.length : 1} enregistrement(s) traité(s).`);
        } else {
          alert('Format de fichier non supporté. Utilisez CSV ou JSON.');
        }
      } catch (error) {
        console.error('Erreur lors de l\'import:', error);
        alert('Erreur lors de l\'import du fichier. Vérifiez le format.');
      }
    };
    reader.readAsText(file);
    setShowImportModal(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleExportNotes = () => {
    const csvContent = [
      'Élève,Classe,Matière,Type,Note,Note Max,Date,Période,Commentaire',
      ...filteredNotes.map(note => 
        `"${note.eleveFirstName} ${note.eleveLastName}","${note.className}","${note.matiere}","${getTypeEvaluationText(note.typeEvaluation)}","${note.note}","${note.noteMax}","${note.date}","${note.periode}","${note.commentaire || ''}"`
      )
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `notes_export_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    alert('Export terminé ! Le fichier a été téléchargé.');
  };

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Gestion des Notes</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Gérez les notes et évaluations des élèves
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={handleImportNotes}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
          >
            <Upload className="h-4 w-4" />
            <span>Importer</span>
          </button>
          <button
            onClick={handleExportNotes}
            className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
          >
            <Download className="h-4 w-4" />
            <span>Exporter</span>
          </button>
          <button
            onClick={handleAddNote}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
          >
            <Plus className="h-4 w-4" />
            <span>Nouvelle Note</span>
          </button>
        </div>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Moyenne Générale</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{statistiques.moyenneGenerale}/20</p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900/50 rounded-xl">
              <TrendingUp className="h-7 w-7 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Nombre de Notes</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{statistiques.nombreNotes}</p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900/50 rounded-xl">
              <FileSpreadsheet className="h-7 w-7 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Taux de Réussite</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{statistiques.tauxReussite}%</p>
            </div>
            <div className="p-3 bg-purple-100 dark:bg-purple-900/50 rounded-xl">
              <Award className="h-7 w-7 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Meilleure Note</p>
              <p className="text-3xl font-bold text-green-600 dark:text-green-400 mt-2">{statistiques.meilleureNote}/20</p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900/50 rounded-xl">
              <TrendingUp className="h-7 w-7 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Plus Faible Note</p>
              <p className="text-3xl font-bold text-red-600 dark:text-red-400 mt-2">{statistiques.plusFaibleNote}/20</p>
            </div>
            <div className="p-3 bg-red-100 dark:bg-red-900/50 rounded-xl">
              <TrendingUp className="h-7 w-7 text-red-600 dark:text-red-400 transform rotate-180" />
            </div>
          </div>
        </div>
      </div>

      {/* Filtres et recherche */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700">
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
          <div className="md:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher un élève ou une matière..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:text-white"
              />
            </div>
          </div>

          <div>
            <select
              value={selectedClasse}
              onChange={(e) => setSelectedClasse(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:text-white"
            >
              <option value="">Toutes les classes</option>
              {classes.map(className => (
                <option key={className} value={className}>{className}</option>
              ))}
            </select>
          </div>

          <div>
            <select
              value={selectedMatiere}
              onChange={(e) => setSelectedMatiere(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:text-white"
            >
              <option value="">Toutes les matières</option>
              {matieres.map(matiere => (
                <option key={matiere} value={matiere}>{matiere}</option>
              ))}
            </select>
          </div>

          <div>
            <select
              value={selectedPeriode}
              onChange={(e) => setSelectedPeriode(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:text-white"
            >
              <option value="">Toutes les périodes</option>
              {periodes.map(periode => (
                <option key={periode} value={periode}>{periode}</option>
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
              {typesEvaluation.map(type => (
                <option key={type} value={type}>{getTypeEvaluationText(type)}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Liste des notes */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700">
        <div className="p-6 border-b border-gray-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Notes ({filteredNotes.length})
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
                <FileSpreadsheet className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-400'
                    : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
                }`}
              >
                <BookOpen className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="p-6">
          {viewMode === 'list' ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-slate-700">
                    <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Élève</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Classe</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Matière</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Type</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Note</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Date</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Période</th>
                    <th className="text-right py-3 px-4 font-medium text-gray-900 dark:text-white">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredNotes.map((note) => (
                    <tr key={note.id} className="border-b border-gray-100 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700">
                      <td className="py-4 px-4">
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {note.eleveFirstName} {note.eleveLastName}
                          </p>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-gray-600 dark:text-gray-400">{note.className}</td>
                      <td className="py-4 px-4 text-gray-600 dark:text-gray-400">{note.matiere}</td>
                      <td className="py-4 px-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getTypeEvaluationBadge(note.typeEvaluation)}`}>
                          {getTypeEvaluationText(note.typeEvaluation)}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <span className={`text-lg font-bold ${getNoteColor(note.note, note.noteMax)}`}>
                          {note.note}/{note.noteMax}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-gray-600 dark:text-gray-400">
                        {new Date(note.date).toLocaleDateString('fr-FR')}
                      </td>
                      <td className="py-4 px-4 text-gray-600 dark:text-gray-400">{note.periode}</td>
                      <td className="py-4 px-4">
                        <div className="flex items-center justify-end space-x-2">
                          <button
                            onClick={() => handleEditNote(note)}
                            className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteNote(note.id)}
                            className="p-2 text-gray-400 hover:text-red-600 transition-colors"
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
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredNotes.map((note) => (
                <div key={note.id} className="p-4 border border-gray-200 dark:border-slate-600 rounded-lg hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-medium text-gray-900 dark:text-white">
                      {note.eleveFirstName} {note.eleveLastName}
                    </h3>
                    <span className={`text-xl font-bold ${getNoteColor(note.note, note.noteMax)}`}>
                      {note.note}/{note.noteMax}
                    </span>
                  </div>
                  
                  <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                    <div className="flex items-center space-x-2">
                      <BookOpen className="h-4 w-4" />
                      <span>{note.matiere}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="h-4 w-4" />
                      <span>{note.className}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4" />
                      <span>{new Date(note.date).toLocaleDateString('fr-FR')}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getTypeEvaluationBadge(note.typeEvaluation)}`}>
                      {getTypeEvaluationText(note.typeEvaluation)}
                    </span>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleEditNote(note)}
                        className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteNote(note.id)}
                        className="p-1 text-gray-400 hover:text-red-600 transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {note.commentaire && (
                    <div className="mt-3 p-2 bg-gray-50 dark:bg-slate-700 rounded text-xs text-gray-600 dark:text-gray-400">
                      {note.commentaire}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {filteredNotes.length === 0 && (
            <div className="text-center py-12">
              <FileSpreadsheet className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Aucune note trouvée</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Aucune note ne correspond aux critères de recherche.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Modal Nouvelle Note */}
      {showNouvelleNoteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Nouvelle Note</h2>
                <button
                  onClick={() => setShowNouvelleNoteModal(false)}
                  className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Élève *
                    </label>
                    <select
                      value={nouvelleNote.eleveId}
                      onChange={(e) => {
                        const selectedEleve = eleves.find(eleve => eleve.id === e.target.value);
                        handleNouvelleNoteChange('eleveId', e.target.value);
                        if (selectedEleve) {
                          handleNouvelleNoteChange('className', selectedEleve.className);
                        }
                      }}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                    >
                      <option value="">Sélectionner un élève</option>
                      {eleves.map(eleve => (
                        <option key={eleve.id} value={eleve.id}>
                          {eleve.firstName} {eleve.lastName} - {eleve.className}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Classe *
                    </label>
                    <select
                      value={nouvelleNote.className}
                      onChange={(e) => handleNouvelleNoteChange('className', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                    >
                      <option value="">Sélectionner une classe</option>
                      {classes.map(className => (
                        <option key={className} value={className}>{className}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Matière *
                    </label>
                    <select
                      value={nouvelleNote.matiere}
                      onChange={(e) => handleNouvelleNoteChange('matiere', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                    >
                      <option value="">Sélectionner une matière</option>
                      {matieres.map(matiere => (
                        <option key={matiere} value={matiere}>{matiere}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Enseignant *
                    </label>
                    <select
                      value={nouvelleNote.enseignant}
                      onChange={(e) => handleNouvelleNoteChange('enseignant', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                    >
                      <option value="">Sélectionner un enseignant</option>
                      {enseignants.map(enseignant => (
                        <option key={enseignant} value={enseignant}>{enseignant}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Type d'évaluation *
                    </label>
                    <select
                      value={nouvelleNote.typeEvaluation}
                      onChange={(e) => handleNouvelleNoteChange('typeEvaluation', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                    >
                      {typesEvaluation.map(type => (
                        <option key={type} value={type}>{getTypeEvaluationText(type)}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Période *
                    </label>
                    <select
                      value={nouvelleNote.periode}
                      onChange={(e) => handleNouvelleNoteChange('periode', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                    >
                      {periodes.map(periode => (
                        <option key={periode} value={periode}>{periode}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Note *
                    </label>
                    <input
                      type="number"
                      min="0"
                      max={nouvelleNote.noteMax}
                      step="0.5"
                      value={nouvelleNote.note}
                      onChange={(e) => handleNouvelleNoteChange('note', parseFloat(e.target.value) || 0)}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Note Max *
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="100"
                      value={nouvelleNote.noteMax}
                      onChange={(e) => handleNouvelleNoteChange('noteMax', parseInt(e.target.value) || 20)}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Date *
                    </label>
                    <input
                      type="date"
                      value={nouvelleNote.date}
                      onChange={(e) => handleNouvelleNoteChange('date', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Commentaire
                  </label>
                  <textarea
                    value={nouvelleNote.commentaire}
                    onChange={(e) => handleNouvelleNoteChange('commentaire', e.target.value)}
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                    placeholder="Commentaire optionnel sur la note..."
                  />
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowNouvelleNoteModal(false)}
                    className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
                  >
                    Annuler
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveNouvelleNote}
                    className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Save className="h-4 w-4" />
                    <span>Enregistrer la note</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Modal Import */}
      {showImportModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-xl w-full max-w-md">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Importer des Notes</h2>
                <button
                  onClick={() => setShowImportModal(false)}
                  className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div className="text-center">
                  <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                    Sélectionner un fichier
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    Formats supportés : CSV, JSON
                  </p>
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".csv,.json"
                  onChange={handleFileImport}
                  className="hidden"
                />

                <div className="space-y-3">
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    <Upload className="h-4 w-4" />
                    <span>Choisir un fichier</span>
                  </button>

                  <button
                    onClick={() => setShowImportModal(false)}
                    className="w-full px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
                  >
                    Annuler
                  </button>
                </div>

                <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <h4 className="text-sm font-medium text-blue-900 dark:text-blue-100 mb-2">
                    Format CSV attendu :
                  </h4>
                  <p className="text-xs text-blue-700 dark:text-blue-300">
                    Élève,Classe,Matière,Type,Note,Note Max,Date,Période,Commentaire
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NotesManagement;
