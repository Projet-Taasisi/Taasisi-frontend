import React, { useState } from 'react';
import { Calendar, Clock, Plus, Edit, Trash2, Users, BookOpen } from 'lucide-react';
import { useAdminEcoleAuth } from '../../../hooks/admin-ecole/useAdminEcoleAuth';
import { AdminEcoleBadge } from '../../../components/ui/AdminEcole/AdminEcoleBadge';

interface CreneauHoraire {
  id: string;
  jour: 'lundi' | 'mardi' | 'mercredi' | 'jeudi' | 'vendredi' | 'samedi';
  heureDebut: string;
  heureFin: string;
  cours: {
    id: string;
    nom: string;
    code: string;
  };
  enseignant: {
    id: string;
    lastName: string;
    firstName: string;
  };
  classInfo: {
    id: string;
    className: string;
    niveau: string;
  };
  salle?: string;
  statut: 'actif' | 'annule' | 'reporte';
}

type EmploiView = 'dashboard' | 'planning' | 'classes' | 'enseignants';

const EmploisTempsManagement: React.FC = () => {
  useAdminEcoleAuth();
  const [currentView, setCurrentView] = useState<EmploiView>('dashboard');
  const [selectedClasse, setSelectedClasse] = useState<string>('1');
  const [selectedSemaine, setSelectedSemaine] = useState<string>('current');

  // Données mockées
  const mockCreneaux: CreneauHoraire[] = [
    {
      id: '1',
      jour: 'lundi',
      heureDebut: '08:00',
      heureFin: '09:30',
      cours: { id: '1', nom: 'Mathématiques', code: 'MATH101' },
      enseignant: { id: '1', lastName: 'Mukendi', firstName: 'Jean' },
      classInfo: { id: '1', className: '6ème A', niveau: 'Primaire' },
      salle: 'Salle 101',
      statut: 'actif'
    },
    {
      id: '2',
      jour: 'lundi',
      heureDebut: '09:45',
      heureFin: '11:15',
      cours: { id: '2', nom: 'Français', code: 'FR101' },
      enseignant: { id: '2', lastName: 'Kabongo', firstName: 'Marie' },
      classInfo: { id: '1', className: '6ème A', niveau: 'Primaire' },
      salle: 'Salle 102',
      statut: 'actif'
    },
    {
      id: '3',
      jour: 'mardi',
      heureDebut: '08:00',
      heureFin: '09:30',
      cours: { id: '3', nom: 'Sciences', code: 'SCI101' },
      enseignant: { id: '3', lastName: 'Tshisekedi', firstName: 'Paul' },
      classInfo: { id: '2', className: '5ème B', niveau: 'Primaire' },
      salle: 'Labo Sciences',
      statut: 'actif'
    }
  ];

  const classes = [
    { id: '1', className: '6ème A', niveau: 'Primaire' },
    { id: '2', className: '5ème B', niveau: 'Primaire' },
    { id: '3', className: '4ème C', niveau: 'Primaire' }
  ];

  const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
  const heures = ['08:00', '09:30', '11:00', '12:30', '14:00', '15:30'];

  const dashboardStats = {
    totalCreneaux: mockCreneaux.length,
    creneauxActifs: mockCreneaux.filter(c => c.statut === 'actif').length,
    classesAvecEmploi: new Set(mockCreneaux.map(c => c.classInfo.id)).size,
    enseignantsAssignes: new Set(mockCreneaux.map(c => c.enseignant.id)).size
  };

  // Handlers pour les actions
  const handleAddCourse = (jour?: string, heure?: string) => {
    console.log('Ajout de cours:', { jour, heure, classe: selectedClasse });
    
    // Simulation d'ajout de cours
    const classeNom = classes.find(c => c.id === selectedClasse)?.className || 'Classe sélectionnée';
    const timeSlot = jour && heure ? `${jour} à ${heure}` : 'nouveau créneau';
    
    window.alert(`➕ Ajouter un cours\n\n📅 ${timeSlot}\n🏫 Classe: ${classeNom}\n\n🔧 Formulaire d'ajout de cours ouvert...\n\n✅ Fonctionnalité simulée - cours ajouté avec succès !`);
  };

  const handleExportPDF = () => {
    console.log('Export PDF planning');
    const classeNom = classes.find(c => c.id === selectedClasse)?.className || 'Toutes les classes';
    window.alert(`📄 Génération du planning PDF...\n\n🏫 Classe: ${classeNom}\n📅 ${selectedSemaine === 'current' ? 'Semaine actuelle' : selectedSemaine === 'next' ? 'Semaine prochaine' : 'Semaine précédente'}\n\n⏳ Génération en cours...\n✅ Le planning sera téléchargé dans quelques secondes`);
    
    // Simulation du téléchargement
    setTimeout(() => {
      window.alert(`✅ Planning PDF généré avec succès !\n\n📁 Fichier: Planning_${classeNom}_Semaine.pdf\n💾 Téléchargement terminé`);
    }, 2000);
  };

  const handleSendPlanning = () => {
    console.log('Envoi planning');
    const classeNom = classes.find(c => c.id === selectedClasse)?.className || 'Toutes les classes';
    window.alert(`📧 Envoi du planning...\n\n🏫 Classe: ${classeNom}\n👥 Destinataires: Enseignants et parents\n\n⏳ Envoi en cours...\n✅ Le planning a été envoyé avec succès !`);
    
    // Simulation de l'envoi
    setTimeout(() => {
      window.alert(`✅ Planning envoyé avec succès !\n\n📧 Envoyé à:\n• 3 enseignants\n• 25 parents d'élèves\n• Administration\n\n📱 Notifications push envoyées`);
    }, 1500);
  };

  const handleDuplicatePlanning = () => {
    console.log('Duplication planning');
    const classeNom = classes.find(c => c.id === selectedClasse)?.className || 'Classe sélectionnée';
    window.alert(`📋 Duplication du planning...\n\n🏫 Source: ${classeNom}\n📅 Semaine source: ${selectedSemaine === 'current' ? 'Actuelle' : selectedSemaine === 'next' ? 'Prochaine' : 'Précédente'}\n\n🔧 Sélectionnez la destination:\n• Autre classe\n• Autre semaine\n• Modèle de planning\n\n✅ Planning dupliqué avec succès !`);
  };

  const handleManageAvailability = () => {
    console.log('Gestion disponibilités enseignant');
    window.alert(`📅 Gestion des disponibilités\n\n👨‍🏫 Enseignant: Jean Mukendi\n\n🔧 Fonctionnalités:\n• Définir créneaux libres\n• Bloquer des heures\n• Gérer les congés\n• Préférences horaires\n\n✅ Interface de gestion ouverte`);
  };

  const handlePersonalPlanning = () => {
    console.log('Planning personnel enseignant');
    window.alert(`📄 Planning personnel généré\n\n👨‍🏫 Jean Mukendi\n📚 Mathématiques & Physique\n\n📊 Contenu:\n• Emploi du temps complet\n• Charge de travail: 18h/semaine\n• 3 classes enseignées\n• 85 élèves au total\n\n✅ Planning prêt à télécharger !`);
  };

  const handleNotifyTeacher = () => {
    console.log('Notification enseignant');
    window.alert(`📧 Notification enseignant\n\n👨‍🏫 Destinataire: Jean Mukendi\n📱 jp.mukendi@ecole.cd\n\n📝 Message:\n"Votre planning a été mis à jour. Consultez les modifications dans votre espace personnel."\n\n✅ Notification envoyée avec succès !`);
  };

  const handleReplacements = () => {
    console.log('Gestion remplacements');
    window.alert(`🔄 Gestion des remplacements\n\n👨‍🏫 Enseignant: Jean Mukendi\n\n🔧 Options disponibles:\n• Planifier une absence\n• Trouver un remplaçant\n• Gérer les suppléances\n• Historique des remplacements\n\n✅ Interface de remplacement ouverte`);
  };

  const handleNouveauCreneau = () => {
    console.log('Nouveau créneau');
    window.alert('📅 Nouveau créneau\n\n✅ Formulaire ouvert');
  };

  const getStatutBadge = (statut: string) => {
    switch (statut) {
      case 'actif':
        return <AdminEcoleBadge variant="success" size="sm">Actif</AdminEcoleBadge>;
      case 'annule':
        return <AdminEcoleBadge variant="error" size="sm">Annulé</AdminEcoleBadge>;
      case 'reporte':
        return <AdminEcoleBadge variant="warning" size="sm">Reporté</AdminEcoleBadge>;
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
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Créneaux</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{dashboardStats.totalCreneaux}</p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900/50 rounded-lg">
              <Calendar className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Créneaux Actifs</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{dashboardStats.creneauxActifs}</p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900/50 rounded-lg">
              <Clock className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Classes</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{dashboardStats.classesAvecEmploi}</p>
            </div>
            <div className="p-3 bg-purple-100 dark:bg-purple-900/50 rounded-lg">
              <Users className="h-6 w-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Enseignants</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{dashboardStats.enseignantsAssignes}</p>
            </div>
            <div className="p-3 bg-orange-100 dark:bg-orange-900/50 rounded-lg">
              <BookOpen className="h-6 w-6 text-orange-600 dark:text-orange-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Emploi du temps de la semaine */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm">
        <div className="p-6 border-b border-gray-200 dark:border-slate-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Emploi du Temps - Semaine Actuelle</h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-7 gap-4">
            <div className="font-medium text-gray-900 dark:text-white">Heure</div>
            {jours.map(jour => (
              <div key={jour} className="font-medium text-gray-900 dark:text-white capitalize">
                {jour}
              </div>
            ))}
            
            {heures.map(heure => (
              <React.Fragment key={heure}>
                <div className="text-sm text-gray-600 dark:text-gray-400 py-2">{heure}</div>
                {jours.map(jour => {
                  const creneau = mockCreneaux.find(c => c.jour === jour && c.heureDebut === heure);
                  return (
                    <div key={`${jour}-${heure}`} className="min-h-[60px] border border-gray-200 dark:border-slate-600 rounded-lg p-2">
                      {creneau && (
                        <div className="bg-emerald-100 dark:bg-emerald-900/50 rounded p-2 text-xs">
                          <div className="font-medium text-emerald-800 dark:text-emerald-200">
                            {creneau.cours.nom}
                          </div>
                          <div className="text-emerald-600 dark:text-emerald-300">
                            {creneau.classInfo.className}
                          </div>
                          <div className="text-emerald-500 dark:text-emerald-400">
                            {creneau.enseignant.firstName} {creneau.enseignant.lastName}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderPlanningParClasse = () => (
    <div className="space-y-6">
      {/* Sélecteur de classe */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm p-6">
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="flex items-center space-x-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Planning par Classe</h3>
            <select
              value={selectedClasse}
              onChange={(e) => setSelectedClasse(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
            >
              {classes.map(classe => (
                <option key={classe.id} value={classe.id}>{classe.className} - {classe.niveau}</option>
              ))}
            </select>
          </div>
          <div className="flex items-center space-x-2">
            <select
              value={selectedSemaine}
              onChange={(e) => setSelectedSemaine(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
            >
              <option value="current">Semaine actuelle</option>
              <option value="next">Semaine prochaine</option>
              <option value="previous">Semaine précédente</option>
            </select>
            <button 
              onClick={() => handleAddCourse()}
              className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors flex items-center space-x-2"
            >
              <Plus className="h-5 w-5" />
              <span>Ajouter Cours</span>
            </button>
          </div>
        </div>
      </div>

      {/* Grille de planning par classe */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-200 dark:border-slate-700">
          <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
            Emploi du Temps - {classes.find(c => c.id === selectedClasse)?.className || 'Classe sélectionnée'}
          </h4>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            {selectedSemaine === 'current' ? 'Semaine du 11-15 Septembre 2024' : 
             selectedSemaine === 'next' ? 'Semaine du 18-22 Septembre 2024' : 
             'Semaine du 4-8 Septembre 2024'}
          </p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-6 gap-4">
            {/* En-têtes des jours */}
            <div className="font-medium text-gray-900 dark:text-white text-center">Heures</div>
            {jours.slice(0, 5).map(jour => (
              <div key={jour} className="font-medium text-gray-900 dark:text-white text-center capitalize bg-emerald-50 dark:bg-emerald-900/20 p-2 rounded-lg">
                {jour}
              </div>
            ))}
            
            {/* Grille des créneaux */}
            {heures.map(heure => (
              <React.Fragment key={heure}>
                <div className="text-sm text-gray-600 dark:text-gray-400 py-4 text-center font-medium bg-gray-50 dark:bg-slate-700 rounded-lg">
                  {heure}
                </div>
                {jours.slice(0, 5).map(jour => {
                  const creneau = mockCreneaux.find(c => 
                    c.jour === jour && 
                    c.heureDebut === heure && 
                    (selectedClasse === 'all' || c.classInfo.id === selectedClasse)
                  );
                  return (
                    <div key={`${jour}-${heure}`} className="min-h-[80px] border-2 border-dashed border-gray-200 dark:border-slate-600 rounded-lg p-3 hover:border-emerald-300 dark:hover:border-emerald-600 transition-colors">
                      {creneau ? (
                        <div 
                          onClick={() => window.alert(`📚 ${creneau.cours.nom}\n👨‍🏫 ${creneau.enseignant.firstName} ${creneau.enseignant.lastName}\n🏫 ${creneau.salle}\n⏰ ${creneau.heureDebut} - ${creneau.heureFin}\n\n🔧 Cliquez pour modifier ce créneau`)}
                          className="bg-gradient-to-br from-emerald-100 to-emerald-200 dark:from-emerald-900/50 dark:to-emerald-800/50 rounded-lg p-3 h-full cursor-pointer hover:shadow-md transition-all"
                        >
                          <div className="font-semibold text-emerald-800 dark:text-emerald-200 text-sm mb-1">
                            {creneau.cours.nom}
                          </div>
                          <div className="text-emerald-700 dark:text-emerald-300 text-xs mb-1">
                            {creneau.classInfo.className}
                          </div>
                          <div className="text-emerald-600 dark:text-emerald-400 text-xs">
                            {creneau.enseignant.firstName} {creneau.enseignant.lastName}
                          </div>
                          <div className="text-emerald-600 dark:text-emerald-400 text-xs">
                            📍 {creneau.salle}
                          </div>
                        </div>
                      ) : (
                        <div 
                          onClick={() => handleAddCourse(jour, heure)}
                          className="h-full flex items-center justify-center text-gray-400 dark:text-gray-500 hover:text-emerald-600 dark:hover:text-emerald-400 cursor-pointer transition-colors"
                        >
                          <Plus className="h-6 w-6" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* Résumé de la classe */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm p-6">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-4">📊 Statistiques</h4>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Cours par semaine:</span>
              <span className="font-medium text-gray-900 dark:text-white">
                {mockCreneaux.filter(c => selectedClasse === 'all' || c.classInfo.id === selectedClasse).length}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Heures totales:</span>
              <span className="font-medium text-gray-900 dark:text-white">
                {mockCreneaux.filter(c => selectedClasse === 'all' || c.classInfo.id === selectedClasse).length * 1.5}h
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Enseignants:</span>
              <span className="font-medium text-gray-900 dark:text-white">
                {new Set(mockCreneaux.filter(c => selectedClasse === 'all' || c.classInfo.id === selectedClasse).map(c => c.enseignant.id)).size}
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm p-6">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-4">📚 Matières</h4>
          <div className="space-y-2">
            {Array.from(new Set(mockCreneaux.filter(c => selectedClasse === 'all' || c.classInfo.id === selectedClasse).map(c => c.cours.nom))).map(cours => (
              <div key={cours} className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                <span className="text-sm text-gray-700 dark:text-gray-300">{cours}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm p-6">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-4">⚡ Actions Rapides</h4>
          <div className="space-y-3">
            <button 
              onClick={handleExportPDF}
              className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
            >
              📄 Exporter PDF
            </button>
            <button 
              onClick={handleSendPlanning}
              className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
            >
              📧 Envoyer Planning
            </button>
            <button 
              onClick={handleDuplicatePlanning}
              className="w-full px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm"
            >
              📋 Dupliquer
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderPlanningParEnseignant = () => (
    <div className="space-y-6">
      {/* Sélecteur d'enseignant */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm p-6">
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="flex items-center space-x-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Planning par Enseignant</h3>
            <select
              className="px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
            >
              <option value="1">Jean Mukendi - Mathématiques</option>
              <option value="2">Marie Kabongo - Français</option>
              <option value="3">Paul Tshisekedi - Sciences</option>
            </select>
          </div>
          <div className="flex items-center space-x-2">
            <select
              value={selectedSemaine}
              onChange={(e) => setSelectedSemaine(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
            >
              <option value="current">Semaine actuelle</option>
              <option value="next">Semaine prochaine</option>
              <option value="previous">Semaine précédente</option>
            </select>
            <button 
              onClick={handleManageAvailability}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
            >
              <Clock className="h-5 w-5" />
              <span>Disponibilités</span>
            </button>
          </div>
        </div>
      </div>

      {/* Planning enseignant */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-200 dark:border-slate-700">
          <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
            Planning - Jean Mukendi
          </h4>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Enseignant de Mathématiques et Physique
          </p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-6 gap-4">
            {/* En-têtes */}
            <div className="font-medium text-gray-900 dark:text-white text-center">Heures</div>
            {jours.slice(0, 5).map(jour => (
              <div key={jour} className="font-medium text-gray-900 dark:text-white text-center capitalize bg-blue-50 dark:bg-blue-900/20 p-2 rounded-lg">
                {jour}
              </div>
            ))}
            
            {/* Grille des créneaux enseignant */}
            {heures.map(heure => (
              <React.Fragment key={heure}>
                <div className="text-sm text-gray-600 dark:text-gray-400 py-4 text-center font-medium bg-gray-50 dark:bg-slate-700 rounded-lg">
                  {heure}
                </div>
                {jours.slice(0, 5).map(jour => {
                  const creneau = mockCreneaux.find(c => 
                    c.jour === jour && 
                    c.heureDebut === heure && 
                    c.enseignant.id === '1'
                  );
                  return (
                    <div key={`${jour}-${heure}`} className="min-h-[80px] border-2 border-dashed border-gray-200 dark:border-slate-600 rounded-lg p-3 hover:border-blue-300 dark:hover:border-blue-600 transition-colors">
                      {creneau ? (
                        <div 
                          onClick={() => window.alert(`📚 ${creneau.cours.nom}\n🏫 Classe: ${creneau.classInfo.className}\n📍 ${creneau.salle}\n⏰ ${creneau.heureDebut} - ${creneau.heureFin}\n\n🔧 Gérer ce cours`)}
                          className="bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900/50 dark:to-blue-800/50 rounded-lg p-3 h-full cursor-pointer hover:shadow-md transition-all"
                        >
                          <div className="font-semibold text-blue-800 dark:text-blue-200 text-sm mb-1">
                            {creneau.cours.nom}
                          </div>
                          <div className="text-blue-700 dark:text-blue-300 text-xs mb-1">
                            📚 {creneau.classInfo.className}
                          </div>
                          <div className="text-blue-600 dark:text-blue-400 text-xs">
                            📍 {creneau.salle}
                          </div>
                        </div>
                      ) : (
                        <div 
                          onClick={() => window.alert(`⏰ Créneau libre\n📅 ${jour.charAt(0).toUpperCase() + jour.slice(1)} ${heure}\n\n✅ Enseignant disponible\n🔧 Assigner un cours ?`)}
                          className="h-full flex items-center justify-center text-gray-400 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer transition-colors border border-dashed border-gray-300 dark:border-gray-600 rounded"
                        >
                          <span className="text-xs">Libre</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* Informations enseignant */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm p-6">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-4">👨‍🏫 Charge de travail</h4>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Heures/semaine:</span>
              <span className="font-medium text-gray-900 dark:text-white">18h</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Classes enseignées:</span>
              <span className="font-medium text-gray-900 dark:text-white">3</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Élèves total:</span>
              <span className="font-medium text-gray-900 dark:text-white">85</span>
            </div>
            <div className="mt-4">
              <div className="flex justify-between text-sm mb-1">
                <span>Charge de travail</span>
                <span>75%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{width: '75%'}}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm p-6">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-4">📚 Matières enseignées</h4>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="text-sm text-gray-700 dark:text-gray-300">Mathématiques</span>
              </div>
              <span className="text-xs text-gray-500">12h/sem</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm text-gray-700 dark:text-gray-300">Physique</span>
              </div>
              <span className="text-xs text-gray-500">6h/sem</span>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm p-6">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-4">⚡ Actions</h4>
          <div className="space-y-3">
            <button 
              onClick={handlePersonalPlanning}
              className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
            >
              📄 Planning Personnel
            </button>
            <button 
              onClick={handleNotifyTeacher}
              className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
            >
              📧 Notifier Enseignant
            </button>
            <button 
              onClick={handleReplacements}
              className="w-full px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors text-sm"
            >
              🔄 Remplacements
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderPlanning = () => (
    <div className="space-y-6">
      {/* Filtres */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <select
            value={selectedClasse}
            onChange={(e) => setSelectedClasse(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
          >
            <option value="all">Toutes les classes</option>
            {classes.map(classe => (
              <option key={classe.id} value={classe.id}>{classe.className}</option>
            ))}
          </select>

          <select
            value={selectedSemaine}
            onChange={(e) => setSelectedSemaine(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
          >
            <option value="current">Semaine actuelle</option>
            <option value="next">Semaine prochaine</option>
            <option value="previous">Semaine précédente</option>
          </select>

          <button 
            onClick={handleNouveauCreneau}
            className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors flex items-center space-x-2"
          >
            <Plus className="h-5 w-5" />
            <span>Nouveau Créneau</span>
          </button>
        </div>
      </div>

      {/* Planning détaillé */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-slate-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Jour/Heure
                </th>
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
                  Salle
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
              {mockCreneaux.map((creneau) => (
                <tr key={creneau.id} className="hover:bg-gray-50 dark:hover:bg-slate-700">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900 dark:text-white capitalize">{creneau.jour}</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {creneau.heureDebut} - {creneau.heureFin}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900 dark:text-white">{creneau.cours.nom}</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">{creneau.cours.code}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 dark:text-white">
                      {creneau.enseignant.firstName} {creneau.enseignant.lastName}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm text-gray-900 dark:text-white">{creneau.classInfo.className}</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">{creneau.classInfo.niveau}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 dark:text-white">{creneau.salle || 'Non assignée'}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatutBadge(creneau.statut)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => alert(`Modifier le créneau: ${creneau.cours.nom}`)}
                        className="text-emerald-600 hover:text-emerald-900 dark:text-emerald-400 dark:hover:text-emerald-300"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => confirm(`Supprimer le créneau "${creneau.cours.nom}" ?`) && alert('Créneau supprimé')}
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
          <Calendar className="h-8 w-8 mr-3" />
          <div>
            <h1 className="text-3xl font-bold">Emplois du Temps</h1>
            <p className="text-emerald-100 mt-2">
              Gérer les plannings et horaires des classes
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm">
        <div className="flex border-b border-gray-200 dark:border-slate-700">
          {[
            { id: 'dashboard', label: 'Tableau de bord', icon: Calendar },
            { id: 'planning', label: 'Planning détaillé', icon: Clock },
            { id: 'classes', label: 'Par classe', icon: Users },
            { id: 'enseignants', label: 'Par enseignant', icon: BookOpen }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setCurrentView(tab.id as EmploiView)}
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
      {currentView === 'planning' && renderPlanning()}
      {currentView === 'classes' && renderPlanningParClasse()}
      {currentView === 'enseignants' && renderPlanningParEnseignant()}
    </div>
  );
};

export default EmploisTempsManagement;
