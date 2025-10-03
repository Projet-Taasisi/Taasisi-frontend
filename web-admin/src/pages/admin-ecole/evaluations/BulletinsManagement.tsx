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
  BookOpen,
  Users,
  Calendar,
  Award,
  TrendingUp,
  FileText,
  Save,
  X,
  Check,
  Printer,
  Mail,
  Share2
} from 'lucide-react';

interface Bulletin {
  id: string;
  eleveId: string;
  eleveNom: string;
  elevePrenom: string;
  classe: string;
  periode: string;
  anneeAcademique: string;
  moyenneGenerale: number;
  rang: number;
  totalEleves: number;
  appreciation: string;
  statut: 'genere' | 'valide' | 'envoye';
  dateGeneration: string;
  dateValidation?: string;
  dateEnvoi?: string;
  notes: {
    matiere: string;
    note: number;
    coefficient: number;
    appreciation: string;
  }[];
}

interface Statistiques {
  bulletinsGeneres: number;
  bulletinsValides: number;
  bulletinsEnvoyes: number;
  moyenneClasse: number;
}

const BulletinsManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClasse, setSelectedClasse] = useState('');
  const [selectedPeriode, setSelectedPeriode] = useState('');
  const [selectedStatut, setSelectedStatut] = useState('');
  const [showGenerateModal, setShowGenerateModal] = useState(false);
  const [selectedBulletins, setSelectedBulletins] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');

  // Données fictives
  const bulletins: Bulletin[] = [
    {
      id: '1',
      eleveId: '1',
      eleveNom: 'Mukendi',
      elevePrenom: 'Jean',
      classe: '5ème Primaire A',
      periode: 'Trimestre 2',
      anneeAcademique: '2023-2024',
      moyenneGenerale: 15.2,
      rang: 3,
      totalEleves: 32,
      appreciation: 'Bon travail, continue ainsi',
      statut: 'valide',
      dateGeneration: '2024-03-15',
      dateValidation: '2024-03-16',
      notes: [
        { matiere: 'Mathématiques', note: 16, coefficient: 4, appreciation: 'Très bien' },
        { matiere: 'Français', note: 14, coefficient: 4, appreciation: 'Bien' },
        { matiere: 'Sciences', note: 15, coefficient: 3, appreciation: 'Bien' }
      ]
    },
    {
      id: '2',
      eleveId: '2',
      eleveNom: 'Tshisekedi',
      elevePrenom: 'Marie',
      classe: '5ème Primaire A',
      periode: 'Trimestre 2',
      anneeAcademique: '2023-2024',
      moyenneGenerale: 17.8,
      rang: 1,
      totalEleves: 32,
      appreciation: 'Excellent travail, félicitations',
      statut: 'envoye',
      dateGeneration: '2024-03-15',
      dateValidation: '2024-03-16',
      dateEnvoi: '2024-03-17',
      notes: [
        { matiere: 'Mathématiques', note: 18, coefficient: 4, appreciation: 'Excellent' },
        { matiere: 'Français', note: 17, coefficient: 4, appreciation: 'Très bien' },
        { matiere: 'Sciences', note: 18, coefficient: 3, appreciation: 'Excellent' }
      ]
    },
    {
      id: '3',
      eleveId: '3',
      eleveNom: 'Kasongo',
      elevePrenom: 'Paul',
      classe: '6ème Primaire B',
      periode: 'Trimestre 2',
      anneeAcademique: '2023-2024',
      moyenneGenerale: 12.5,
      rang: 15,
      totalEleves: 28,
      appreciation: 'Peut mieux faire, plus d\'efforts nécessaires',
      statut: 'genere',
      dateGeneration: '2024-03-15',
      notes: [
        { matiere: 'Mathématiques', note: 12, coefficient: 4, appreciation: 'Passable' },
        { matiere: 'Français', note: 13, coefficient: 4, appreciation: 'Assez bien' },
        { matiere: 'Sciences', note: 12, coefficient: 3, appreciation: 'Passable' }
      ]
    }
  ];

  const classes = ['5ème Primaire A', '5ème Primaire B', '6ème Primaire A', '6ème Primaire B'];
  const periodes = ['Trimestre 1', 'Trimestre 2', 'Trimestre 3'];
  const statuts = ['genere', 'valide', 'envoye'];

  const statistiques: Statistiques = {
    bulletinsGeneres: bulletins.filter(b => b.statut === 'genere').length,
    bulletinsValides: bulletins.filter(b => b.statut === 'valide').length,
    bulletinsEnvoyes: bulletins.filter(b => b.statut === 'envoye').length,
    moyenneClasse: bulletins.reduce((sum, b) => sum + b.moyenneGenerale, 0) / bulletins.length
  };

  const filteredBulletins = bulletins.filter(bulletin => {
    const matchesSearch = 
      bulletin.eleveNom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bulletin.elevePrenom.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesClasse = !selectedClasse || bulletin.classe === selectedClasse;
    const matchesPeriode = !selectedPeriode || bulletin.periode === selectedPeriode;
    const matchesStatut = !selectedStatut || bulletin.statut === selectedStatut;

    return matchesSearch && matchesClasse && matchesPeriode && matchesStatut;
  });

  const getStatutBadge = (statut: string) => {
    const badges = {
      genere: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300',
      valide: 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300',
      envoye: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300'
    };
    
    return badges[statut as keyof typeof badges] || badges.genere;
  };

  const getStatutText = (statut: string) => {
    const texts = {
      genere: 'Généré',
      valide: 'Validé',
      envoye: 'Envoyé'
    };
    
    return texts[statut as keyof typeof texts] || 'Généré';
  };

  const getMoyenneColor = (moyenne: number) => {
    if (moyenne >= 16) return 'text-green-600 dark:text-green-400';
    if (moyenne >= 14) return 'text-blue-600 dark:text-blue-400';
    if (moyenne >= 10) return 'text-orange-600 dark:text-orange-400';
    return 'text-red-600 dark:text-red-400';
  };

  const handleGenerateBulletins = () => {
    console.log('Génération des bulletins');
    window.alert(`📊 Génération des bulletins\n\n🔧 Paramètres:\n• Classes sélectionnées: ${selectedClasse || 'Toutes'}\n• Période: ${selectedPeriode || 'Toutes'}\n• Mode: Automatique\n\n⏳ Génération en cours...\n✅ ${Math.floor(Math.random() * 50) + 20} bulletins générés avec succès !`);
  };

  const handleValidateBulletin = (bulletinId: string) => {
    const bulletin = bulletins.find(b => b.id === bulletinId);
    if (confirm(`Valider le bulletin de ${bulletin?.elevePrenom} ${bulletin?.eleveNom} ?`)) {
      console.log('Validation du bulletin:', bulletinId);
      window.alert(`✅ Bulletin validé !`);
    }
  };

  const handleSendBulletin = (bulletinId: string) => {
    const bulletin = bulletins.find(b => b.id === bulletinId);
    if (confirm(`Envoyer le bulletin de ${bulletin?.elevePrenom} ${bulletin?.eleveNom} ?`)) {
      console.log('Envoi du bulletin:', bulletinId);
      window.alert(`📧 Bulletin envoyé avec succès !`);
    }
  };

  const handlePrintBulletin = (bulletinId: string) => {
    const bulletin = bulletins.find(b => b.id === bulletinId);
    console.log('Impression du bulletin:', bulletinId);
    window.alert(`🖨️ Impression du bulletin\n\n👤 ${bulletin?.elevePrenom} ${bulletin?.eleveNom}\n📊 ${bulletin?.classe} - ${bulletin?.periode}\n\n⏳ Génération PDF...\n✅ Bulletin prêt à imprimer !`);
  };

  const handleViewBulletin = (bulletinId: string) => {
    const bulletin = bulletins.find(b => b.id === bulletinId);
    console.log('Visualisation du bulletin:', bulletinId);
    window.alert(`👁️ Aperçu du bulletin\n\n👤 ${bulletin?.elevePrenom} ${bulletin?.eleveNom}\n📊 Moyenne: ${bulletin?.moyenneGenerale}/20\n🏆 Rang: ${bulletin?.rang}/${bulletin?.totalEleves}\n\n✅ Ouverture de la vue détaillée...`);
  };

  const handleEditBulletin = (bulletinId: string) => {
    const bulletin = bulletins.find(b => b.id === bulletinId);
    console.log('Modification du bulletin:', bulletinId);
    window.alert(`✏️ Modification du bulletin\n\n👤 ${bulletin?.elevePrenom} ${bulletin?.eleveNom}\n📝 Éléments modifiables:\n• Notes par matière\n• Appréciations\n• Commentaires\n\n✅ Éditeur ouvert`);
  };

  const handleDeleteBulletin = (bulletinId: string) => {
    const bulletin = bulletins.find(b => b.id === bulletinId);
    if (confirm(`Supprimer le bulletin de ${bulletin?.elevePrenom} ${bulletin?.eleveNom} ?`)) {
      console.log('Suppression du bulletin:', bulletinId);
      window.alert(`🗑️ Bulletin supprimé avec succès !`);
    }
  };

  const handleBulkAction = (action: string) => {
    if (selectedBulletins.length === 0) {
      alert('Veuillez sélectionner au moins un bulletin');
      return;
    }
    
    if (confirm(`Êtes-vous sûr de vouloir ${action} les bulletins sélectionnés ?`)) {
      console.log(`Action en lot: ${action} pour les bulletins:`, selectedBulletins);
      window.alert(`✅ ${selectedBulletins.length} bulletins traités !`);
    }
  };

  const toggleBulletinSelection = (bulletinId: string) => {
    setSelectedBulletins(prev => 
      prev.includes(bulletinId)
        ? prev.filter(id => id !== bulletinId)
        : [...prev, bulletinId]
    );
  };

  const selectAllBulletins = () => {
    setSelectedBulletins(
      selectedBulletins.length === filteredBulletins.length
        ? []
        : filteredBulletins.map(b => b.id)
    );
  };

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Gestion des Bulletins</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Générez, validez et envoyez les bulletins scolaires
          </p>
        </div>
        <div className="flex items-center space-x-3">
          {selectedBulletins.length > 0 && (
            <>
              <button
                onClick={() => handleBulkAction('validate')}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
              >
                <Check className="h-4 w-4" />
                <span>Valider ({selectedBulletins.length})</span>
              </button>
              <button
                onClick={() => handleBulkAction('send')}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
              >
                <Mail className="h-4 w-4" />
                <span>Envoyer ({selectedBulletins.length})</span>
              </button>
            </>
          )}
          <button
            onClick={handleGenerateBulletins}
            className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
          >
            <Plus className="h-4 w-4" />
            <span>Générer Bulletins</span>
          </button>
        </div>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Bulletins Générés</p>
              <p className="text-3xl font-bold text-yellow-600 dark:text-yellow-400 mt-2">{statistiques.bulletinsGeneres}</p>
            </div>
            <div className="p-3 bg-yellow-100 dark:bg-yellow-900/50 rounded-xl">
              <FileText className="h-7 w-7 text-yellow-600 dark:text-yellow-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Bulletins Validés</p>
              <p className="text-3xl font-bold text-blue-600 dark:text-blue-400 mt-2">{statistiques.bulletinsValides}</p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900/50 rounded-xl">
              <Check className="h-7 w-7 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Bulletins Envoyés</p>
              <p className="text-3xl font-bold text-green-600 dark:text-green-400 mt-2">{statistiques.bulletinsEnvoyes}</p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900/50 rounded-xl">
              <Mail className="h-7 w-7 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Moyenne Générale</p>
              <p className="text-3xl font-bold text-purple-600 dark:text-purple-400 mt-2">{statistiques.moyenneClasse.toFixed(1)}/20</p>
            </div>
            <div className="p-3 bg-purple-100 dark:bg-purple-900/50 rounded-xl">
              <TrendingUp className="h-7 w-7 text-purple-600 dark:text-purple-400" />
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
                placeholder="Rechercher un élève..."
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
              {classes.map(classe => (
                <option key={classe} value={classe}>{classe}</option>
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
        </div>
      </div>

      {/* Liste des bulletins */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700">
        <div className="p-6 border-b border-gray-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Bulletins ({filteredBulletins.length})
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
                <FileText className="h-4 w-4" />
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
                    <th className="text-left py-3 px-4">
                      <input
                        type="checkbox"
                        checked={selectedBulletins.length === filteredBulletins.length && filteredBulletins.length > 0}
                        onChange={selectAllBulletins}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                    </th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Élève</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Classe</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Période</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Moyenne</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Rang</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Statut</th>
                    <th className="text-right py-3 px-4 font-medium text-gray-900 dark:text-white">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBulletins.map((bulletin) => (
                    <tr key={bulletin.id} className="border-b border-gray-100 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700">
                      <td className="py-4 px-4">
                        <input
                          type="checkbox"
                          checked={selectedBulletins.includes(bulletin.id)}
                          onChange={() => toggleBulletinSelection(bulletin.id)}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                      </td>
                      <td className="py-4 px-4">
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {bulletin.elevePrenom} {bulletin.eleveNom}
                          </p>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-gray-600 dark:text-gray-400">{bulletin.classe}</td>
                      <td className="py-4 px-4 text-gray-600 dark:text-gray-400">{bulletin.periode}</td>
                      <td className="py-4 px-4">
                        <span className={`text-lg font-bold ${getMoyenneColor(bulletin.moyenneGenerale)}`}>
                          {bulletin.moyenneGenerale.toFixed(1)}/20
                        </span>
                      </td>
                      <td className="py-4 px-4 text-gray-600 dark:text-gray-400">
                        {bulletin.rang}/{bulletin.totalEleves}
                      </td>
                      <td className="py-4 px-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatutBadge(bulletin.statut)}`}>
                          {getStatutText(bulletin.statut)}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center justify-end space-x-2">
                          <button
                            onClick={() => handlePrintBulletin(bulletin.id)}
                            className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                            title="Imprimer"
                          >
                            <Printer className="h-4 w-4" />
                          </button>
                          {bulletin.statut === 'genere' && (
                            <button
                              onClick={() => handleValidateBulletin(bulletin.id)}
                              className="p-2 text-gray-400 hover:text-green-600 transition-colors"
                              title="Valider"
                            >
                              <Check className="h-4 w-4" />
                            </button>
                          )}
                          {bulletin.statut === 'valide' && (
                            <button
                              onClick={() => handleSendBulletin(bulletin.id)}
                              className="p-2 text-gray-400 hover:text-purple-600 transition-colors"
                              title="Envoyer"
                            >
                              <Mail className="h-4 w-4" />
                            </button>
                          )}
                          <button 
                            onClick={() => handleViewBulletin(bulletin.id)}
                            className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                            title="Voir"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          <button 
                            onClick={() => handleEditBulletin(bulletin.id)}
                            className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                            title="Modifier"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button 
                            onClick={() => handleDeleteBulletin(bulletin.id)}
                            className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                            title="Supprimer"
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
              {filteredBulletins.map((bulletin) => (
                <div key={bulletin.id} className="p-4 border border-gray-200 dark:border-slate-600 rounded-lg hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <input
                      type="checkbox"
                      checked={selectedBulletins.includes(bulletin.id)}
                      onChange={() => toggleBulletinSelection(bulletin.id)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatutBadge(bulletin.statut)}`}>
                      {getStatutText(bulletin.statut)}
                    </span>
                  </div>

                  <h3 className="font-medium text-gray-900 dark:text-white mb-2">
                    {bulletin.elevePrenom} {bulletin.eleveNom}
                  </h3>
                  
                  <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400 mb-4">
                    <div className="flex items-center space-x-2">
                      <BookOpen className="h-4 w-4" />
                      <span>{bulletin.classe}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4" />
                      <span>{bulletin.periode}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Award className="h-4 w-4" />
                      <span>Rang: {bulletin.rang}/{bulletin.totalEleves}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className={`text-xl font-bold ${getMoyenneColor(bulletin.moyenneGenerale)}`}>
                      {bulletin.moyenneGenerale.toFixed(1)}/20
                    </span>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handlePrintBulletin(bulletin.id)}
                        className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
                      >
                        <Printer className="h-4 w-4" />
                      </button>
                      {bulletin.statut === 'genere' && (
                        <button
                          onClick={() => handleValidateBulletin(bulletin.id)}
                          className="p-1 text-gray-400 hover:text-green-600 transition-colors"
                        >
                          <Check className="h-4 w-4" />
                        </button>
                      )}
                      {bulletin.statut === 'valide' && (
                        <button
                          onClick={() => handleSendBulletin(bulletin.id)}
                          className="p-1 text-gray-400 hover:text-purple-600 transition-colors"
                        >
                          <Mail className="h-4 w-4" />
                        </button>
                      )}
                      <button className="p-1 text-gray-400 hover:text-blue-600 transition-colors">
                        <Eye className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-3 p-2 bg-gray-50 dark:bg-slate-700 rounded text-xs text-gray-600 dark:text-gray-400">
                    {bulletin.appreciation}
                  </div>
                </div>
              ))}
            </div>
          )}

          {filteredBulletins.length === 0 && (
            <div className="text-center py-12">
              <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Aucun bulletin trouvé</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Aucun bulletin ne correspond aux critères de recherche.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BulletinsManagement;
