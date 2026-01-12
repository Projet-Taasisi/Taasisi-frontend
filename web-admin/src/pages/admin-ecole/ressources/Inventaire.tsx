import React, { useState } from 'react';
import { Package, Plus, Edit, Trash2, Search, QrCode, AlertTriangle, CheckCircle } from 'lucide-react';
import { AdminEcoleBadge } from '../../../components/ui/AdminEcole/AdminEcoleBadge';

interface Equipement {
  id: string;
  nom: string;
  categorie: 'informatique' | 'mobilier' | 'pedagogique' | 'sport' | 'maintenance' | 'autre';
  marque?: string;
  modele?: string;
  numeroSerie?: string;
  codeInventaire: string;
  dateAcquisition: string;
  valeur: number;
  etat: 'excellent' | 'bon' | 'moyen' | 'mauvais' | 'hors_service';
  localisation: string;
  responsable?: string;
  dateMaintenancePrevue?: string;
  garantie?: {
    dateExpiration: string;
    fournisseur: string;
  };
  description?: string;
}

interface InventaireProps {
  onAdd?: () => void;
  onEdit?: (equipement: Equipement) => void;
  onDelete?: (equipement: Equipement) => void;
}

const Inventaire: React.FC<InventaireProps> = ({
  onAdd,
  onEdit,
  onDelete
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categorieFilter, setCategorieFilter] = useState('');
  const [etatFilter, setEtatFilter] = useState('');
  const [localisationFilter, setLocalisationFilter] = useState('');

  // Données fictives
  const mockEquipements: Equipement[] = [
    {
      id: '1',
      nom: 'Ordinateur portable Dell',
      categorie: 'informatique',
      marque: 'Dell',
      modele: 'Latitude 5520',
      numeroSerie: 'DL2024001',
      codeInventaire: 'INF-001',
      dateAcquisition: '2024-01-15',
      valeur: 85000,
      etat: 'excellent',
      localisation: 'Salle informatique',
      responsable: 'Marie Tshiala',
      dateMaintenancePrevue: '2024-12-15',
      garantie: {
        dateExpiration: '2027-01-15',
        fournisseur: 'Dell Technologies'
      },
      description: 'Ordinateur portable pour enseignement informatique'
    },
    {
      id: '2',
      nom: 'Tableau interactif',
      categorie: 'pedagogique',
      marque: 'Smart Board',
      modele: 'SB-6000',
      numeroSerie: 'SB2024002',
      codeInventaire: 'PED-001',
      dateAcquisition: '2023-09-10',
      valeur: 120000,
      etat: 'bon',
      localisation: 'Classe 6ème A',
      responsable: 'Jean Mukendi',
      dateMaintenancePrevue: '2024-09-10',
      description: 'Tableau interactif pour cours multimédia'
    },
    {
      id: '3',
      nom: 'Bureau enseignant',
      categorie: 'mobilier',
      marque: 'Mobilier Scolaire',
      modele: 'BE-150',
      codeInventaire: 'MOB-001',
      dateAcquisition: '2022-08-20',
      valeur: 25000,
      etat: 'moyen',
      localisation: 'Classe Terminale A',
      responsable: 'Paul Kabongo',
      description: 'Bureau en bois avec tiroirs'
    },
    {
      id: '4',
      nom: 'Projecteur Epson',
      categorie: 'pedagogique',
      marque: 'Epson',
      modele: 'EB-X41',
      numeroSerie: 'EP2023001',
      codeInventaire: 'PED-002',
      dateAcquisition: '2023-03-12',
      valeur: 45000,
      etat: 'mauvais',
      localisation: 'Salle de conférence',
      dateMaintenancePrevue: '2024-09-15',
      description: 'Projecteur pour présentations - nécessite réparation'
    },
    {
      id: '5',
      nom: 'Ballon de basketball',
      categorie: 'sport',
      marque: 'Spalding',
      modele: 'NBA Official',
      codeInventaire: 'SPT-001',
      dateAcquisition: '2024-02-01',
      valeur: 3500,
      etat: 'excellent',
      localisation: 'Gymnase',
      responsable: 'David Mbuyi',
      description: 'Ballon officiel pour cours d\'EPS'
    },
    {
      id: '6',
      nom: 'Imprimante laser',
      categorie: 'informatique',
      marque: 'HP',
      modele: 'LaserJet Pro 400',
      numeroSerie: 'HP2024001',
      codeInventaire: 'INF-002',
      dateAcquisition: '2023-11-05',
      valeur: 35000,
      etat: 'hors_service',
      localisation: 'Bureau administration',
      dateMaintenancePrevue: '2024-09-20',
      description: 'Imprimante en panne - bourrage papier récurrent'
    }
  ];

  // Filtrage des équipements
  const filteredEquipements = mockEquipements.filter(equipement => {
    const matchesSearch = equipement.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         equipement.codeInventaire.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         equipement.marque?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         equipement.localisation.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategorie = !categorieFilter || equipement.categorie === categorieFilter;
    const matchesEtat = !etatFilter || equipement.etat === etatFilter;
    const matchesLocalisation = !localisationFilter || equipement.localisation.toLowerCase().includes(localisationFilter.toLowerCase());
    
    return matchesSearch && matchesCategorie && matchesEtat && matchesLocalisation;
  });

  const getCategorieBadge = (categorie: Equipement['categorie']) => {
    switch (categorie) {
      case 'informatique':
        return <AdminEcoleBadge variant="primary">Informatique</AdminEcoleBadge>;
      case 'mobilier':
        return <AdminEcoleBadge variant="neutral">Mobilier</AdminEcoleBadge>;
      case 'pedagogique':
        return <AdminEcoleBadge variant="success">Pédagogique</AdminEcoleBadge>;
      case 'sport':
        return <AdminEcoleBadge variant="warning">Sport</AdminEcoleBadge>;
      case 'maintenance':
        return <AdminEcoleBadge variant="info">Maintenance</AdminEcoleBadge>;
      case 'autre':
        return <AdminEcoleBadge variant="neutral">Autre</AdminEcoleBadge>;
      default:
        return <AdminEcoleBadge variant="neutral">Inconnu</AdminEcoleBadge>;
    }
  };

  const getEtatBadge = (etat: Equipement['etat']) => {
    switch (etat) {
      case 'excellent':
        return <AdminEcoleBadge variant="success">Excellent</AdminEcoleBadge>;
      case 'bon':
        return <AdminEcoleBadge variant="info">Bon</AdminEcoleBadge>;
      case 'moyen':
        return <AdminEcoleBadge variant="warning">Moyen</AdminEcoleBadge>;
      case 'mauvais':
        return <AdminEcoleBadge variant="error">Mauvais</AdminEcoleBadge>;
      case 'hors_service':
        return <AdminEcoleBadge variant="error">Hors service</AdminEcoleBadge>;
      default:
        return <AdminEcoleBadge variant="neutral">Inconnu</AdminEcoleBadge>;
    }
  };

  const getEtatIcon = (etat: Equipement['etat']) => {
    switch (etat) {
      case 'excellent':
      case 'bon':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'moyen':
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
      case 'mauvais':
      case 'hors_service':
        return <AlertTriangle className="h-5 w-5 text-red-500" />;
      default:
        return null;
    }
  };

  const formatMontant = (montant: number) => {
    return new Intl.NumberFormat('fr-CD', {
      style: 'currency',
      currency: 'CDF',
      minimumFractionDigits: 0
    }).format(montant);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR');
  };

  const isMaintenanceDue = (dateString?: string) => {
    if (!dateString) return false;
    const maintenanceDate = new Date(dateString);
    const today = new Date();
    const diffTime = maintenanceDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 7 && diffDays >= 0;
  };

  const isGarantieExpiring = (garantie?: Equipement['garantie']) => {
    if (!garantie) return false;
    const expirationDate = new Date(garantie.dateExpiration);
    const today = new Date();
    const diffTime = expirationDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 30 && diffDays >= 0;
  };

  // Statistiques rapides
  const stats = {
    total: mockEquipements.length,
    excellent: mockEquipements.filter(e => e.etat === 'excellent').length,
    enPanne: mockEquipements.filter(e => e.etat === 'mauvais' || e.etat === 'hors_service').length,
    valeurTotale: mockEquipements.reduce((sum, e) => sum + e.valeur, 0)
  };

  return (
    <div className="space-y-6">
      {/* Header avec statistiques */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/50 rounded-lg">
              <Package className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Inventaire</h1>
              <p className="text-gray-600 dark:text-gray-400">Gestion des équipements et matériels</p>
            </div>
          </div>
          
          {onAdd && (
            <button
              onClick={onAdd}
              className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-medium rounded-lg transition-colors duration-200"
            >
              <Plus className="h-5 w-5 mr-2" />
              Ajouter équipement
            </button>
          )}
        </div>

        {/* Statistiques rapides */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-gray-50 dark:bg-slate-700 rounded-lg p-4">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{stats.total}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Total équipements</div>
          </div>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">{stats.excellent}</div>
            <div className="text-sm text-green-600 dark:text-green-400">Excellent état</div>
          </div>
          <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-4">
            <div className="text-2xl font-bold text-red-600 dark:text-red-400">{stats.enPanne}</div>
            <div className="text-sm text-red-600 dark:text-red-400">En panne</div>
          </div>
          <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
            <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
              {formatMontant(stats.valeurTotale)}
            </div>
            <div className="text-sm text-purple-600 dark:text-purple-400">Valeur totale</div>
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
                placeholder="Rechercher un équipement..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:focus:ring-blue-400 dark:focus:border-blue-400"
              />
            </div>
          </div>
          
          <div className="flex gap-2">
            <select
              value={categorieFilter}
              onChange={(e) => setCategorieFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:focus:ring-blue-400 dark:focus:border-blue-400"
            >
              <option value="">Toutes catégories</option>
              <option value="informatique">Informatique</option>
              <option value="mobilier">Mobilier</option>
              <option value="pedagogique">Pédagogique</option>
              <option value="sport">Sport</option>
              <option value="maintenance">Maintenance</option>
              <option value="autre">Autre</option>
            </select>
            
            <select
              value={etatFilter}
              onChange={(e) => setEtatFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:focus:ring-blue-400 dark:focus:border-blue-400"
            >
              <option value="">Tous les états</option>
              <option value="excellent">Excellent</option>
              <option value="bon">Bon</option>
              <option value="moyen">Moyen</option>
              <option value="mauvais">Mauvais</option>
              <option value="hors_service">Hors service</option>
            </select>

            <input
              type="text"
              placeholder="Localisation..."
              value={localisationFilter}
              onChange={(e) => setLocalisationFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:focus:ring-blue-400 dark:focus:border-blue-400"
            />
          </div>
        </div>
      </div>

      {/* Liste des équipements */}
      <div className="space-y-4">
        {filteredEquipements.map((equipement) => (
          <div key={equipement.id} className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      {getEtatIcon(equipement.etat)}
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {equipement.nom}
                      </h3>
                      <div className="flex items-center space-x-1">
                        <QrCode className="h-4 w-4 text-gray-400" />
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          {equipement.codeInventaire}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      {getCategorieBadge(equipement.categorie)}
                      {getEtatBadge(equipement.etat)}
                      {isMaintenanceDue(equipement.dateMaintenancePrevue) && (
                        <AdminEcoleBadge variant="warning" size="sm">Maintenance due</AdminEcoleBadge>
                      )}
                      {isGarantieExpiring(equipement.garantie) && (
                        <AdminEcoleBadge variant="error" size="sm">Garantie expire</AdminEcoleBadge>
                      )}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                  <div>
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Marque/Modèle</p>
                    <p className="text-sm text-gray-900 dark:text-white">
                      {equipement.marque} {equipement.modele}
                    </p>
                  </div>
                  
                  <div>
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Localisation</p>
                    <p className="text-sm text-gray-900 dark:text-white">{equipement.localisation}</p>
                  </div>
                  
                  <div>
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Valeur</p>
                    <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                      {formatMontant(equipement.valeur)}
                    </p>
                  </div>
                  
                  <div>
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Acquisition</p>
                    <p className="text-sm text-gray-900 dark:text-white">
                      {formatDate(equipement.dateAcquisition)}
                    </p>
                  </div>
                </div>

                {equipement.description && (
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    {equipement.description}
                  </p>
                )}

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                    {equipement.responsable && (
                      <span>Responsable: {equipement.responsable}</span>
                    )}
                    
                    {equipement.numeroSerie && (
                      <span>S/N: {equipement.numeroSerie}</span>
                    )}

                    {equipement.dateMaintenancePrevue && (
                      <span>
                        Maintenance: {formatDate(equipement.dateMaintenancePrevue)}
                      </span>
                    )}
                  </div>

                  <div className="flex space-x-2">
                    {onEdit && (
                      <button
                        onClick={() => onEdit(equipement)}
                        className="inline-flex items-center px-3 py-1.5 text-sm text-yellow-600 dark:text-yellow-400 hover:bg-yellow-50 dark:hover:bg-yellow-900/50 rounded-lg transition-colors duration-200"
                      >
                        <Edit className="h-4 w-4 mr-1" />
                        Modifier
                      </button>
                    )}
                    
                    {onDelete && (
                      <button
                        onClick={() => onDelete(equipement)}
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
        
        {filteredEquipements.length === 0 && (
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-12 border border-gray-200 dark:border-slate-700 shadow-sm">
            <div className="text-center">
              <Package className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500" />
              <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">Aucun équipement trouvé</h3>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                {searchTerm || categorieFilter || etatFilter || localisationFilter
                  ? 'Aucun équipement ne correspond à vos critères de recherche.'
                  : 'Commencez par ajouter votre premier équipement à l\'inventaire.'
                }
              </p>
              {onAdd && !searchTerm && !categorieFilter && !etatFilter && !localisationFilter && (
                <div className="mt-6">
                  <button
                    onClick={onAdd}
                    className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-medium rounded-lg transition-colors duration-200"
                  >
                    <Plus className="h-5 w-5 mr-2" />
                    Ajouter un équipement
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

export default Inventaire;
