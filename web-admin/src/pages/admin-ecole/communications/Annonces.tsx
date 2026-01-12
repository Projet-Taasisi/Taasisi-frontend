import React, { useState } from 'react';
import { Megaphone, Plus, Edit, Trash2, Search, Eye, Calendar, Users, AlertCircle } from 'lucide-react';
import { AdminEcoleBadge } from '../../../components/ui/AdminEcole/AdminEcoleBadge';

interface Annonce {
  id: string;
  titre: string;
  contenu: string;
  auteur: {
    id: string;
    lastName: string;
    firstName: string;
    role: string;
  };
  dateCreation: string;
  datePublication?: string;
  dateExpiration?: string;
  statut: 'brouillon' | 'publiee' | 'expiree' | 'programmee';
  priorite: 'normale' | 'importante' | 'urgente';
  cible: 'tous' | 'enseignants' | 'parents' | 'eleves' | 'administration';
  vues: number;
  pieceJointe?: {
    nom: string;
    taille: string;
    type: string;
  };
}

interface AnnoncesProps {
  onAdd?: () => void;
  onEdit?: (annonce: Annonce) => void;
  onDelete?: (annonce: Annonce) => void;
  onView?: (annonce: Annonce) => void;
}

const Annonces: React.FC<AnnoncesProps> = ({
  onAdd,
  onEdit,
  onDelete,
  onView
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statutFilter, setStatutFilter] = useState('');
  const [prioriteFilter, setPrioriteFilter] = useState('');
  const [cibleFilter, setCibleFilter] = useState('');

  // Données fictives
  const mockAnnonces: Annonce[] = [
    {
      id: '1',
      titre: 'Rentrée scolaire 2024-2025',
      contenu: 'Nous avons le plaisir de vous informer que la rentrée scolaire aura lieu le lundi 2 septembre 2024. Les cours débuteront à 8h00 précises. Nous vous rappelons l\'importance de la ponctualité...',
      auteur: {
        id: '1',
        lastName: 'Mukendi',
        firstName: 'Jean',
        role: 'Directeur'
      },
      dateCreation: '2024-08-15T10:00:00',
      datePublication: '2024-08-20T08:00:00',
      dateExpiration: '2024-09-02T18:00:00',
      statut: 'publiee',
      priorite: 'importante',
      cible: 'tous',
      vues: 245
    },
    {
      id: '2',
      titre: 'Réunion parents-enseignants',
      contenu: 'Une réunion générale avec tous les parents d\'élèves est programmée pour le samedi 14 septembre à 9h00 dans la salle de conférence. Ordre du jour : présentation des nouveaux programmes, règlement intérieur...',
      auteur: {
        id: '2',
        lastName: 'Tshiala',
        firstName: 'Marie',
        role: 'Enseignant'
      },
      dateCreation: '2024-09-05T14:30:00',
      datePublication: '2024-09-06T08:00:00',
      statut: 'publiee',
      priorite: 'importante',
      cible: 'parents',
      vues: 89
    },
    {
      id: '3',
      titre: 'Maintenance système informatique',
      contenu: 'Le système informatique de l\'école sera en maintenance le dimanche 15 septembre de 6h00 à 12h00. Pendant cette période, l\'accès aux plateformes en ligne sera temporairement indisponible.',
      auteur: {
        id: '3',
        lastName: 'Kabongo',
        firstName: 'Paul',
        role: 'Administrateur IT'
      },
      dateCreation: '2024-09-10T16:45:00',
      datePublication: '2024-09-12T08:00:00',
      statut: 'programmee',
      priorite: 'normale',
      cible: 'tous',
      vues: 0
    },
    {
      id: '4',
      titre: 'Alerte sécurité - Procédures d\'évacuation',
      contenu: 'URGENT: Suite aux nouvelles consignes de sécurité, un exercice d\'évacuation aura lieu demain à 10h30. Tous les élèves et le personnel doivent participer. Merci de consulter les nouvelles procédures en pièce jointe.',
      auteur: {
        id: '1',
        lastName: 'Mukendi',
        firstName: 'Jean',
        role: 'Directeur'
      },
      dateCreation: '2024-09-11T15:20:00',
      datePublication: '2024-09-11T15:30:00',
      statut: 'publiee',
      priorite: 'urgente',
      cible: 'tous',
      vues: 156,
      pieceJointe: {
        nom: 'procedures_evacuation.pdf',
        taille: '1.2 MB',
        type: 'pdf'
      }
    },
    {
      id: '5',
      titre: 'Formation pédagogique',
      contenu: 'Formation sur les nouvelles méthodes d\'enseignement prévue pour le personnel enseignant le mercredi 18 septembre. Inscription obligatoire avant le 15 septembre.',
      auteur: {
        id: '4',
        lastName: 'Kasongo',
        firstName: 'Grace',
        role: 'Coordinateur pédagogique'
      },
      dateCreation: '2024-09-08T11:15:00',
      statut: 'brouillon',
      priorite: 'normale',
      cible: 'enseignants',
      vues: 0
    }
  ];

  // Filtrage des annonces
  const filteredAnnonces = mockAnnonces.filter(annonce => {
    const matchesSearch = annonce.titre.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         annonce.contenu.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         `${annonce.auteur.firstName} ${annonce.auteur.lastName}`.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatut = !statutFilter || annonce.statut === statutFilter;
    const matchesPriorite = !prioriteFilter || annonce.priorite === prioriteFilter;
    const matchesCible = !cibleFilter || annonce.cible === cibleFilter;
    
    return matchesSearch && matchesStatut && matchesPriorite && matchesCible;
  });

  const getStatutBadge = (statut: Annonce['statut']) => {
    switch (statut) {
      case 'publiee':
        return <AdminEcoleBadge variant="success">Publiée</AdminEcoleBadge>;
      case 'brouillon':
        return <AdminEcoleBadge variant="school">Brouillon</AdminEcoleBadge>;
      case 'programmee':
        return <AdminEcoleBadge variant="info">Programmée</AdminEcoleBadge>;
      case 'expiree':
        return <AdminEcoleBadge variant="error">Expirée</AdminEcoleBadge>;
      default:
        return <AdminEcoleBadge variant="school">Inconnu</AdminEcoleBadge>;
    }
  };

  const getPrioriteBadge = (priorite: Annonce['priorite']) => {
    switch (priorite) {
      case 'urgente':
        return <AdminEcoleBadge variant="error">Urgente</AdminEcoleBadge>;
      case 'importante':
        return <AdminEcoleBadge variant="warning">Importante</AdminEcoleBadge>;
      case 'normale':
        return <AdminEcoleBadge variant="info">Normale</AdminEcoleBadge>;
      default:
        return <AdminEcoleBadge variant="info">Normale</AdminEcoleBadge>;
    }
  };

  const getCibleBadge = (cible: Annonce['cible']) => {
    switch (cible) {
      case 'tous':
        return <AdminEcoleBadge variant="primary">Tous</AdminEcoleBadge>;
      case 'enseignants':
        return <AdminEcoleBadge variant="success">Enseignants</AdminEcoleBadge>;
      case 'parents':
        return <AdminEcoleBadge variant="info">Parents</AdminEcoleBadge>;
      case 'eleves':
        return <AdminEcoleBadge variant="warning">Élèves</AdminEcoleBadge>;
      case 'administration':
        return <AdminEcoleBadge variant="info">Administration</AdminEcoleBadge>;
      default:
        return <AdminEcoleBadge variant="info">Inconnu</AdminEcoleBadge>;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const truncateContent = (content: string, maxLength: number = 150) => {
    return content.length > maxLength ? content.substring(0, maxLength) + '...' : content;
  };

  // Statistiques rapides
  const stats = {
    total: mockAnnonces.length,
    publiees: mockAnnonces.filter(a => a.statut === 'publiee').length,
    brouillons: mockAnnonces.filter(a => a.statut === 'brouillon').length,
    urgentes: mockAnnonces.filter(a => a.priorite === 'urgente').length
  };

  return (
    <div className="space-y-6">
      {/* Header avec statistiques */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-orange-100 dark:bg-orange-900/50 rounded-lg">
              <Megaphone className="h-6 w-6 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Annonces</h1>
              <p className="text-gray-600 dark:text-gray-400">Gérez les communications officielles</p>
            </div>
          </div>
          
          {onAdd && (
            <button
              onClick={onAdd}
              className="inline-flex items-center px-4 py-2 bg-orange-600 hover:bg-orange-700 dark:bg-orange-500 dark:hover:bg-orange-600 text-white font-medium rounded-lg transition-colors duration-200"
            >
              <Plus className="h-5 w-5 mr-2" />
              Nouvelle annonce
            </button>
          )}
        </div>

        {/* Statistiques rapides */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-gray-50 dark:bg-slate-700 rounded-lg p-4">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{stats.total}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Total annonces</div>
          </div>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">{stats.publiees}</div>
            <div className="text-sm text-green-600 dark:text-green-400">Publiées</div>
          </div>
          <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4">
            <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">{stats.brouillons}</div>
            <div className="text-sm text-yellow-600 dark:text-yellow-400">Brouillons</div>
          </div>
          <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-4">
            <div className="text-2xl font-bold text-red-600 dark:text-red-400">{stats.urgentes}</div>
            <div className="text-sm text-red-600 dark:text-red-400">Urgentes</div>
          </div>
        </div>
      </div>

      {/* Filtres et recherche */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 h-5 w-5" />
              <input
                type="text"
                placeholder="Rechercher une annonce..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 dark:focus:ring-orange-400 dark:focus:border-orange-400"
              />
            </div>
          </div>
          
          <div className="flex gap-2">
            <select
              value={statutFilter}
              onChange={(e) => setStatutFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 dark:focus:ring-orange-400 dark:focus:border-orange-400"
            >
              <option value="">Tous les statuts</option>
              <option value="publiee">Publiée</option>
              <option value="brouillon">Brouillon</option>
              <option value="programmee">Programmée</option>
              <option value="expiree">Expirée</option>
            </select>
            
            <select
              value={prioriteFilter}
              onChange={(e) => setPrioriteFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 dark:focus:ring-orange-400 dark:focus:border-orange-400"
            >
              <option value="">Toutes priorités</option>
              <option value="urgente">Urgente</option>
              <option value="importante">Importante</option>
              <option value="normale">Normale</option>
            </select>

            <select
              value={cibleFilter}
              onChange={(e) => setCibleFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 dark:focus:ring-orange-400 dark:focus:border-orange-400"
            >
              <option value="">Toutes cibles</option>
              <option value="tous">Tous</option>
              <option value="enseignants">Enseignants</option>
              <option value="parents">Parents</option>
              <option value="eleves">Élèves</option>
              <option value="administration">Administration</option>
            </select>
          </div>
        </div>
      </div>

      {/* Liste des annonces */}
      <div className="space-y-4">
        {filteredAnnonces.map((annonce) => (
          <div key={annonce.id} className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {annonce.titre}
                      {annonce.priorite === 'urgente' && (
                        <AlertCircle className="inline-block h-5 w-5 text-red-500 ml-2" />
                      )}
                    </h3>
                    
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      {getStatutBadge(annonce.statut)}
                      {getPrioriteBadge(annonce.priorite)}
                      {getCibleBadge(annonce.cible)}
                    </div>
                  </div>
                </div>

                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {truncateContent(annonce.contenu)}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                    <div className="flex items-center space-x-1">
                      <Users className="h-4 w-4" />
                       <span>{annonce.auteur.firstName} {annonce.auteur.lastName}</span>
                    </div>
                    
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>
                        {annonce.datePublication 
                          ? `Publié le ${formatDate(annonce.datePublication)}`
                          : `Créé le ${formatDate(annonce.dateCreation)}`
                        }
                      </span>
                    </div>

                    {annonce.statut === 'publiee' && (
                      <div className="flex items-center space-x-1">
                        <Eye className="h-4 w-4" />
                        <span>{annonce.vues} vues</span>
                      </div>
                    )}

                    {annonce.pieceJointe && (
                      <AdminEcoleBadge variant="info" size="sm">Pièce jointe</AdminEcoleBadge>
                    )}
                  </div>

                  <div className="flex space-x-2">
                    {onView && (
                      <button
                        onClick={() => onView(annonce)}
                        className="inline-flex items-center px-3 py-1.5 text-sm text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/50 rounded-lg transition-colors duration-200"
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        Voir
                      </button>
                    )}
                    
                    {onEdit && (
                      <button
                        onClick={() => onEdit(annonce)}
                        className="inline-flex items-center px-3 py-1.5 text-sm text-yellow-600 dark:text-yellow-400 hover:bg-yellow-50 dark:hover:bg-yellow-900/50 rounded-lg transition-colors duration-200"
                      >
                        <Edit className="h-4 w-4 mr-1" />
                        Modifier
                      </button>
                    )}
                    
                    {onDelete && (
                      <button
                        onClick={() => onDelete(annonce)}
                        className="inline-flex items-center px-3 py-1.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/50 rounded-lg transition-colors duration-200"
                      >
                        <Trash2 className="h-4 w-4 mr-1" />
                        Supprimer
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {filteredAnnonces.length === 0 && (
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-12 border border-gray-200 dark:border-slate-700 shadow-sm">
            <div className="text-center">
              <Megaphone className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500" />
              <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">Aucune annonce trouvée</h3>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                {searchTerm || statutFilter || prioriteFilter || cibleFilter
                  ? 'Aucune annonce ne correspond à vos critères de recherche.'
                  : 'Commencez par créer votre première annonce.'
                }
              </p>
              {onAdd && !searchTerm && !statutFilter && !prioriteFilter && !cibleFilter && (
                <div className="mt-6">
                  <button
                    onClick={onAdd}
                    className="inline-flex items-center px-4 py-2 bg-orange-600 hover:bg-orange-700 dark:bg-orange-500 dark:hover:bg-orange-600 text-white font-medium rounded-lg transition-colors duration-200"
                  >
                    <Plus className="h-5 w-5 mr-2" />
                    Créer une annonce
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Annonces;
