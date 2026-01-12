import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft,
  Edit,
  Mail,
  Phone,
  MapPin,
  Calendar,
  GraduationCap,
  BookOpen,
  Users,
  Clock,
  Award,
  FileText,
  Download,
  Upload,
  Eye,
  Trash2
} from 'lucide-react';

interface Enseignant {
  id: string;
  lastName: string;
  firstName: string;
  email: string;
  telephone: string;
  adresse: string;
  dateNaissance: string;
  dateEmbauche: string;
  specialites: string[];
  diplomes: string[];
  statut: 'actif' | 'inactif' | 'conge';
  nombreClasses: number;
  nombreEleves: number;
  salaire?: number;
  photo?: string;
  cv?: string;
  contrat?: string;
}

interface Cours {
  id: string;
  matiere: string;
  className: string;
  nombreEleves: number;
  heuresParSemaine: number;
  salle: string;
}

interface Performance {
  periode: string;
  tauxReussite: number;
  moyenneClasse: number;
  evaluations: number;
  presences: number;
}

const EnseignantDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'profil' | 'cours' | 'performance' | 'documents'>('profil');

  // Données fictives pour la démonstration
  const enseignant: Enseignant = {
    id: id || '1',
    lastName: 'Mukendi',
    firstName: 'Jean-Pierre',
    email: 'jp.mukendi@ecole.cd',
    telephone: '+243 81 234 5678',
    adresse: 'Av. Lumumba, Quartier Gombe, Kinshasa',
    dateNaissance: '1985-03-15',
    dateEmbauche: '2020-09-01',
    specialites: ['Mathématiques', 'Physique'],
    diplomes: ['Licence en Mathématiques - Université de Kinshasa', 'Master en Pédagogie - IFASIC'],
    statut: 'actif',
    nombreClasses: 4,
    nombreEleves: 120,
    salaire: 450000,
    photo: undefined,
    cv: 'cv_mukendi.pdf',
    contrat: 'contrat_mukendi.pdf'
  };

  const cours: Cours[] = [
    {
      id: '1',
      matiere: 'Mathématiques',
      className: '5ème Primaire A',
      nombreEleves: 32,
      heuresParSemaine: 6,
      salle: 'Salle 201'
    },
    {
      id: '2',
      matiere: 'Mathématiques',
      className: '5ème Primaire B',
      nombreEleves: 30,
      heuresParSemaine: 6,
      salle: 'Salle 202'
    },
    {
      id: '3',
      matiere: 'Physique',
      className: '6ème Primaire A',
      nombreEleves: 28,
      heuresParSemaine: 4,
      salle: 'Labo 1'
    },
    {
      id: '4',
      matiere: 'Physique',
      className: '6ème Primaire B',
      nombreEleves: 30,
      heuresParSemaine: 4,
      salle: 'Labo 1'
    }
  ];

  const performances: Performance[] = [
    {
      periode: 'Trimestre 1 - 2023/2024',
      tauxReussite: 89.5,
      moyenneClasse: 14.2,
      evaluations: 12,
      presences: 98.5
    },
    {
      periode: 'Trimestre 2 - 2023/2024',
      tauxReussite: 91.2,
      moyenneClasse: 14.8,
      evaluations: 10,
      presences: 97.8
    },
    {
      periode: 'Trimestre 3 - 2023/2024',
      tauxReussite: 87.3,
      moyenneClasse: 13.9,
      evaluations: 11,
      presences: 99.1
    }
  ];

  const getStatusBadge = (statut: string) => {
    const badges = {
      actif: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
      inactif: 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300',
      conge: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300'
    };
    
    return badges[statut as keyof typeof badges] || badges.actif;
  };

  const getStatusText = (statut: string) => {
    const texts = {
      actif: 'Actif',
      inactif: 'Inactif',
      conge: 'En Congé'
    };
    
    return texts[statut as keyof typeof texts] || 'Actif';
  };

  const calculateAge = (dateNaissance: string) => {
    const today = new Date();
    const birthDate = new Date(dateNaissance);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    
    return age;
  };

  const calculateExperience = (dateEmbauche: string) => {
    const today = new Date();
    const hireDate = new Date(dateEmbauche);
    const diffTime = Math.abs(today.getTime() - hireDate.getTime());
    const diffYears = Math.floor(diffTime / (1000 * 60 * 60 * 24 * 365));
    
    return diffYears;
  };

  return (
    <div className="space-y-6">
      {/* En-tête avec navigation */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/admin-ecole/enseignants')}
            className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
          >
            <ArrowLeft className="h-5 w-5 text-gray-600 dark:text-gray-400" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              {enseignant.firstName} {enseignant.lastName}
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Enseignant - {enseignant.specialites.join(', ')}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => navigate(`/admin-ecole/enseignants/${id}/edit`)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
          >
            <Edit className="h-4 w-4" />
            <span>Modifier</span>
          </button>
        </div>
      </div>

      {/* Informations principales */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profil */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700">
            <div className="text-center mb-6">
              <div className="w-24 h-24 bg-blue-100 dark:bg-blue-900/50 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  {enseignant.firstName[0]}{enseignant.lastName[0]}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {enseignant.firstName} {enseignant.lastName}
              </h3>
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium mt-2 ${getStatusBadge(enseignant.statut)}`}>
                {getStatusText(enseignant.statut)}
              </span>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-700 dark:text-gray-300">{enseignant.email}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-700 dark:text-gray-300">{enseignant.telephone}</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-700 dark:text-gray-300">{enseignant.adresse}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Calendar className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  {calculateAge(enseignant.dateNaissance)} ans
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <GraduationCap className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  {calculateExperience(enseignant.dateEmbauche)} ans d'expérience
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Statistiques */}
        <div className="lg:col-span-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Classes Gérées</p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{enseignant.nombreClasses}</p>
                </div>
                <div className="p-3 bg-blue-100 dark:bg-blue-900/50 rounded-xl">
                  <BookOpen className="h-7 w-7 text-blue-600 dark:text-blue-400" />
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Élèves Encadrés</p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{enseignant.nombreEleves}</p>
                </div>
                <div className="p-3 bg-green-100 dark:bg-green-900/50 rounded-xl">
                  <Users className="h-7 w-7 text-green-600 dark:text-green-400" />
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Heures/Semaine</p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                    {cours.reduce((sum, c) => sum + c.heuresParSemaine, 0)}h
                  </p>
                </div>
                <div className="p-3 bg-purple-100 dark:bg-purple-900/50 rounded-xl">
                  <Clock className="h-7 w-7 text-purple-600 dark:text-purple-400" />
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Taux Réussite</p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">89.3%</p>
                </div>
                <div className="p-3 bg-orange-100 dark:bg-orange-900/50 rounded-xl">
                  <Award className="h-7 w-7 text-orange-600 dark:text-orange-400" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Onglets */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700">
        <div className="border-b border-gray-200 dark:border-slate-700">
          <nav className="flex space-x-8 px-6">
            {[
              { id: 'profil', label: 'Profil', icon: GraduationCap },
              { id: 'cours', label: 'Cours', icon: BookOpen },
              { id: 'performance', label: 'Performance', icon: Award },
              { id: 'documents', label: 'Documents', icon: FileText }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as 'profil' | 'cours' | 'performance' | 'documents')}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                      : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'profil' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Spécialités</h3>
                <div className="flex flex-wrap gap-2">
                  {enseignant.specialites.map((specialite, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300"
                    >
                      {specialite}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Diplômes</h3>
                <div className="space-y-3">
                  {enseignant.diplomes.map((diplome, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-slate-700 rounded-lg">
                      <GraduationCap className="h-5 w-5 text-gray-400" />
                      <span className="text-sm text-gray-700 dark:text-gray-300">{diplome}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white mb-2">Date de Naissance</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {new Date(enseignant.dateNaissance).toLocaleDateString('fr-FR')}
                  </p>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white mb-2">Date d'Embauche</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {new Date(enseignant.dateEmbauche).toLocaleDateString('fr-FR')}
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'cours' && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Cours Assignés</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {cours.map((cours) => (
                  <div key={cours.id} className="p-4 border border-gray-200 dark:border-slate-600 rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium text-gray-900 dark:text-white">{cours.matiere}</h4>
                      <span className="text-xs bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-gray-400 px-2 py-1 rounded">
                        {cours.heuresParSemaine}h/sem
                      </span>
                    </div>
                    <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                      <div className="flex items-center space-x-2">
                        <BookOpen className="h-4 w-4" />
                        <span>{cours.className}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Users className="h-4 w-4" />
                        <span>{cours.nombreEleves} élèves</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MapPin className="h-4 w-4" />
                        <span>{cours.salle}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'performance' && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Performance par Période</h3>
              <div className="space-y-4">
                {performances.map((perf, index) => (
                  <div key={index} className="p-4 border border-gray-200 dark:border-slate-600 rounded-lg">
                    <h4 className="font-medium text-gray-900 dark:text-white mb-3">{perf.periode}</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center">
                        <p className="text-2xl font-bold text-green-600 dark:text-green-400">{perf.tauxReussite}%</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">Taux Réussite</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{perf.moyenneClasse}/20</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">Moyenne Classe</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">{perf.evaluations}</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">Évaluations</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">{perf.presences}%</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">Présences</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'documents' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Documents</h3>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
                  <Upload className="h-4 w-4" />
                  <span>Ajouter Document</span>
                </button>
              </div>
              
              <div className="space-y-3">
                {[
                  { name: 'CV - Jean-Pierre Mukendi.pdf', type: 'CV', size: '2.4 MB', date: '15/03/2024' },
                  { name: 'Contrat de Travail.pdf', type: 'Contrat', size: '1.8 MB', date: '01/09/2020' },
                  { name: 'Diplôme Licence Mathématiques.pdf', type: 'Diplôme', size: '3.2 MB', date: '20/06/2019' },
                  { name: 'Certificat Formation Pédagogie.pdf', type: 'Certificat', size: '1.5 MB', date: '10/08/2021' }
                ].map((doc, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border border-gray-200 dark:border-slate-600 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors">
                    <div className="flex items-center space-x-3">
                      <FileText className="h-8 w-8 text-red-500" />
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{doc.name}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {doc.type} • {doc.size} • {doc.date}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button className="p-2 text-gray-400 hover:text-blue-600 transition-colors">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-green-600 transition-colors">
                        <Download className="h-4 w-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-red-600 transition-colors">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EnseignantDetails;
