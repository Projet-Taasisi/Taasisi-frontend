import React, { useState } from 'react';
import { MapPin, Plus, Edit, Calendar, Users, Clock, CheckCircle, XCircle } from 'lucide-react';
import { AdminEcoleBadge } from '../../../components/ui/AdminEcole/AdminEcoleBadge';

interface Salle {
  id: string;
  nom: string;
  type: 'classe' | 'laboratoire' | 'bibliotheque' | 'gymnase' | 'conference' | 'administration' | 'autre';
  capacite: number;
  superficie?: number;
  equipements: string[];
  statut: 'disponible' | 'occupee' | 'maintenance' | 'reservee';
  batiment?: string;
  etage?: string;
  responsable?: string;
  description?: string;
  reservations?: Array<{
    id: string;
    titre: string;
    debut: string;
    fin: string;
    responsable: string;
    type: 'cours' | 'reunion' | 'examen' | 'evenement';
  }>;
}

interface SallesProps {
  onReserve?: (salle: Salle) => void;
  onEdit?: (salle: Salle) => void;
  onAdd?: () => void;
}

const Salles: React.FC<SallesProps> = ({
  onReserve,
  onEdit,
  onAdd
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [statutFilter, setStatutFilter] = useState('');
  const [batimentFilter, setBatimentFilter] = useState('');

  // Données fictives
  const mockSalles: Salle[] = [
    {
      id: '1',
      nom: 'Classe 6ème A',
      type: 'classe',
      capacite: 35,
      superficie: 45,
      equipements: ['Tableau interactif', 'Projecteur', 'Ordinateur', 'Climatisation'],
      statut: 'occupee',
      batiment: 'Bâtiment Principal',
      etage: 'Rez-de-chaussée',
      responsable: 'Marie Tshiala',
      description: 'Salle de classe équipée pour l\'enseignement moderne',
      reservations: [
        {
          id: 'r1',
          titre: 'Cours de Mathématiques',
          debut: '2024-09-11T08:00:00',
          fin: '2024-09-11T09:30:00',
          responsable: 'Marie Tshiala',
          type: 'cours'
        },
        {
          id: 'r2',
          titre: 'Cours de Français',
          debut: '2024-09-11T10:00:00',
          fin: '2024-09-11T11:30:00',
          responsable: 'Jean Mukendi',
          type: 'cours'
        }
      ]
    },
    {
      id: '2',
      nom: 'Laboratoire de Sciences',
      type: 'laboratoire',
      capacite: 24,
      superficie: 60,
      equipements: ['Microscopes', 'Paillasses', 'Hotte aspirante', 'Matériel chimie'],
      statut: 'disponible',
      batiment: 'Bâtiment Sciences',
      etage: '1er étage',
      responsable: 'Paul Kabongo',
      description: 'Laboratoire équipé pour les expériences de physique-chimie'
    },
    {
      id: '3',
      nom: 'Bibliothèque',
      type: 'bibliotheque',
      capacite: 80,
      superficie: 120,
      equipements: ['Rayonnages', 'Tables de lecture', 'Ordinateurs', 'Wifi'],
      statut: 'disponible',
      batiment: 'Bâtiment Principal',
      etage: '1er étage',
      responsable: 'Grace Kasongo',
      description: 'Espace de lecture et de recherche documentaire'
    },
    {
      id: '4',
      nom: 'Gymnase',
      type: 'gymnase',
      capacite: 200,
      superficie: 400,
      equipements: ['Terrain basket', 'Terrain volley', 'Vestiaires', 'Matériel sport'],
      statut: 'reservee',
      batiment: 'Bâtiment Sport',
      etage: 'Rez-de-chaussée',
      responsable: 'David Mbuyi',
      description: 'Salle de sport polyvalente',
      reservations: [
        {
          id: 'r3',
          titre: 'Tournoi inter-classes',
          debut: '2024-09-11T14:00:00',
          fin: '2024-09-11T17:00:00',
          responsable: 'David Mbuyi',
          type: 'evenement'
        }
      ]
    },
    {
      id: '5',
      nom: 'Salle de conférence',
      type: 'conference',
      capacite: 100,
      superficie: 80,
      equipements: ['Projecteur HD', 'Sonorisation', 'Écran géant', 'Climatisation'],
      statut: 'maintenance',
      batiment: 'Bâtiment Administration',
      etage: 'Rez-de-chaussée',
      responsable: 'Jean Mukendi',
      description: 'Salle pour réunions et présentations - en maintenance'
    },
    {
      id: '6',
      nom: 'Salle informatique',
      type: 'classe',
      capacite: 30,
      superficie: 50,
      equipements: ['30 Ordinateurs', 'Tableau numérique', 'Serveur', 'Réseau'],
      statut: 'disponible',
      batiment: 'Bâtiment Principal',
      etage: '2ème étage',
      responsable: 'Sarah Ngozi',
      description: 'Salle dédiée aux cours d\'informatique'
    }
  ];

  // Filtrage des salles
  const filteredSalles = mockSalles.filter(salle => {
    const matchesSearch = salle.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         salle.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         salle.equipements.some(eq => eq.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesType = !typeFilter || salle.type === typeFilter;
    const matchesStatut = !statutFilter || salle.statut === statutFilter;
    const matchesBatiment = !batimentFilter || salle.batiment?.toLowerCase().includes(batimentFilter.toLowerCase());
    
    return matchesSearch && matchesType && matchesStatut && matchesBatiment;
  });

  const getTypeBadge = (type: Salle['type']) => {
    switch (type) {
      case 'classe':
        return <AdminEcoleBadge variant="primary">Classe</AdminEcoleBadge>;
      case 'laboratoire':
        return <AdminEcoleBadge variant="info">Laboratoire</AdminEcoleBadge>;
      case 'bibliotheque':
        return <AdminEcoleBadge variant="success">Bibliothèque</AdminEcoleBadge>;
      case 'gymnase':
        return <AdminEcoleBadge variant="warning">Gymnase</AdminEcoleBadge>;
      case 'conference':
        return <AdminEcoleBadge variant="neutral">Conférence</AdminEcoleBadge>;
      case 'administration':
        return <AdminEcoleBadge variant="error">Administration</AdminEcoleBadge>;
      case 'autre':
        return <AdminEcoleBadge variant="neutral">Autre</AdminEcoleBadge>;
      default:
        return <AdminEcoleBadge variant="neutral">Inconnu</AdminEcoleBadge>;
    }
  };

  const getStatutBadge = (statut: Salle['statut']) => {
    switch (statut) {
      case 'disponible':
        return <AdminEcoleBadge variant="success">Disponible</AdminEcoleBadge>;
      case 'occupee':
        return <AdminEcoleBadge variant="error">Occupée</AdminEcoleBadge>;
      case 'reservee':
        return <AdminEcoleBadge variant="warning">Réservée</AdminEcoleBadge>;
      case 'maintenance':
        return <AdminEcoleBadge variant="neutral">Maintenance</AdminEcoleBadge>;
      default:
        return <AdminEcoleBadge variant="neutral">Inconnu</AdminEcoleBadge>;
    }
  };

  const getStatutIcon = (statut: Salle['statut']) => {
    switch (statut) {
      case 'disponible':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'occupee':
      case 'reservee':
        return <XCircle className="h-5 w-5 text-red-500" />;
      case 'maintenance':
        return <Clock className="h-5 w-5 text-orange-500" />;
      default:
        return null;
    }
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString('fr-FR', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const getCurrentReservation = (salle: Salle) => {
    if (!salle.reservations) return null;
    
    const now = new Date();
    return salle.reservations.find(reservation => {
      const debut = new Date(reservation.debut);
      const fin = new Date(reservation.fin);
      return now >= debut && now <= fin;
    });
  };

  const getNextReservation = (salle: Salle) => {
    if (!salle.reservations) return null;
    
    const now = new Date();
    const futureReservations = salle.reservations
      .filter(reservation => new Date(reservation.debut) > now)
      .sort((a, b) => new Date(a.debut).getTime() - new Date(b.debut).getTime());
    
    return futureReservations[0] || null;
  };

  // Statistiques rapides
  const stats = {
    total: mockSalles.length,
    disponibles: mockSalles.filter(s => s.statut === 'disponible').length,
    occupees: mockSalles.filter(s => s.statut === 'occupee' || s.statut === 'reservee').length,
    maintenance: mockSalles.filter(s => s.statut === 'maintenance').length
  };

  return (
    <div className="space-y-6">
      {/* Header avec statistiques */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-100 dark:bg-green-900/50 rounded-lg">
              <MapPin className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Salles</h1>
              <p className="text-gray-600 dark:text-gray-400">Gestion des espaces et réservations</p>
            </div>
          </div>
          
          {onAdd && (
            <button
              onClick={onAdd}
              className="inline-flex items-center px-4 py-2 bg-green-600 hover:bg-green-700 dark:bg-green-500 dark:hover:bg-green-600 text-white font-medium rounded-lg transition-colors duration-200"
            >
              <Plus className="h-5 w-5 mr-2" />
              Ajouter salle
            </button>
          )}
        </div>

        {/* Statistiques rapides */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-gray-50 dark:bg-slate-700 rounded-lg p-4">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{stats.total}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Total salles</div>
          </div>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">{stats.disponibles}</div>
            <div className="text-sm text-green-600 dark:text-green-400">Disponibles</div>
          </div>
          <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-4">
            <div className="text-2xl font-bold text-red-600 dark:text-red-400">{stats.occupees}</div>
            <div className="text-sm text-red-600 dark:text-red-400">Occupées</div>
          </div>
          <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4">
            <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">{stats.maintenance}</div>
            <div className="text-sm text-orange-600 dark:text-orange-400">En maintenance</div>
          </div>
        </div>
      </div>

      {/* Filtres et recherche */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 h-5 w-5" />
              <input
                type="text"
                placeholder="Rechercher une salle..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 dark:focus:ring-green-400 dark:focus:border-green-400"
              />
            </div>
          </div>
          
          <div className="flex gap-2">
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 dark:focus:ring-green-400 dark:focus:border-green-400"
            >
              <option value="">Tous les types</option>
              <option value="classe">Classe</option>
              <option value="laboratoire">Laboratoire</option>
              <option value="bibliotheque">Bibliothèque</option>
              <option value="gymnase">Gymnase</option>
              <option value="conference">Conférence</option>
              <option value="administration">Administration</option>
              <option value="autre">Autre</option>
            </select>
            
            <select
              value={statutFilter}
              onChange={(e) => setStatutFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 dark:focus:ring-green-400 dark:focus:border-green-400"
            >
              <option value="">Tous les statuts</option>
              <option value="disponible">Disponible</option>
              <option value="occupee">Occupée</option>
              <option value="reservee">Réservée</option>
              <option value="maintenance">Maintenance</option>
            </select>

            <input
              type="text"
              placeholder="Bâtiment..."
              value={batimentFilter}
              onChange={(e) => setBatimentFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 dark:focus:ring-green-400 dark:focus:border-green-400"
            />
          </div>
        </div>
      </div>

      {/* Liste des salles */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredSalles.map((salle) => {
          const currentReservation = getCurrentReservation(salle);
          const nextReservation = getNextReservation(salle);
          
          return (
            <div key={salle.id} className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  {getStatutIcon(salle.statut)}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {salle.nom}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {salle.batiment} {salle.etage && `- ${salle.etage}`}
                    </p>
                  </div>
                </div>
                
                <div className="flex flex-col items-end space-y-2">
                  {getTypeBadge(salle.type)}
                  {getStatutBadge(salle.statut)}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Capacité</p>
                  <div className="flex items-center space-x-1">
                    <Users className="h-4 w-4 text-gray-400" />
                    <span className="text-sm text-gray-900 dark:text-white">{salle.capacite} personnes</span>
                  </div>
                </div>
                
                {salle.superficie && (
                  <div>
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Superficie</p>
                    <span className="text-sm text-gray-900 dark:text-white">{salle.superficie} m²</span>
                  </div>
                )}
              </div>

              {salle.description && (
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  {salle.description}
                </p>
              )}

              {/* Équipements */}
              <div className="mb-4">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">Équipements</p>
                <div className="flex flex-wrap gap-1">
                  {salle.equipements.map((equipement, index) => (
                    <AdminEcoleBadge key={index} variant="neutral" size="sm">
                      {equipement}
                    </AdminEcoleBadge>
                  ))}
                </div>
              </div>

              {/* Réservation actuelle */}
              {currentReservation && (
                <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-1">
                    <Clock className="h-4 w-4 text-red-600 dark:text-red-400" />
                    <span className="text-sm font-medium text-red-900 dark:text-red-100">
                      En cours
                    </span>
                  </div>
                  <p className="text-sm text-red-800 dark:text-red-200">
                    {currentReservation.titre}
                  </p>
                  <p className="text-xs text-red-600 dark:text-red-400">
                    {formatTime(currentReservation.debut)} - {formatTime(currentReservation.fin)}
                    {' • '}{currentReservation.responsable}
                  </p>
                </div>
              )}

              {/* Prochaine réservation */}
              {nextReservation && !currentReservation && (
                <div className="mb-4 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-1">
                    <Calendar className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
                    <span className="text-sm font-medium text-yellow-900 dark:text-yellow-100">
                      Prochaine réservation
                    </span>
                  </div>
                  <p className="text-sm text-yellow-800 dark:text-yellow-200">
                    {nextReservation.titre}
                  </p>
                  <p className="text-xs text-yellow-600 dark:text-yellow-400">
                    {formatTime(nextReservation.debut)} - {formatTime(nextReservation.fin)}
                    {' • '}{nextReservation.responsable}
                  </p>
                </div>
              )}

              {/* Actions */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-slate-700">
                <div className="text-xs text-gray-500 dark:text-gray-400">
                  {salle.responsable && `Responsable: ${salle.responsable}`}
                </div>
                
                <div className="flex space-x-2">
                  {onReserve && salle.statut === 'disponible' && (
                    <button
                      onClick={() => onReserve(salle)}
                      className="inline-flex items-center px-3 py-1.5 text-sm text-green-600 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/50 rounded-lg transition-colors duration-200"
                    >
                      <Calendar className="h-4 w-4 mr-1" />
                      Réserver
                    </button>
                  )}
                  
                  {onEdit && (
                    <button
                      onClick={() => onEdit(salle)}
                      className="inline-flex items-center px-3 py-1.5 text-sm text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/50 rounded-lg transition-colors duration-200"
                    >
                      <Edit className="h-4 w-4 mr-1" />
                      Modifier
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      {filteredSalles.length === 0 && (
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-12 border border-gray-200 dark:border-slate-700 shadow-sm">
          <div className="text-center">
            <MapPin className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500" />
            <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">Aucune salle trouvée</h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {searchTerm || typeFilter || statutFilter || batimentFilter
                ? 'Aucune salle ne correspond à vos critères de recherche.'
                : 'Commencez par ajouter votre première salle.'
              }
            </p>
            {onAdd && !searchTerm && !typeFilter && !statutFilter && !batimentFilter && (
              <div className="mt-6">
                <button
                  onClick={onAdd}
                  className="inline-flex items-center px-4 py-2 bg-green-600 hover:bg-green-700 dark:bg-green-500 dark:hover:bg-green-600 text-white font-medium rounded-lg transition-colors duration-200"
                >
                  <Plus className="h-5 w-5 mr-2" />
                  Ajouter une salle
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Salles;
