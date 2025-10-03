import React from 'react';
import { 
  Users, 
  GraduationCap, 
  BookOpen, 
  DollarSign, 
  TrendingUp, 
  TrendingDown,
  Calendar,
  MapPin,
  Phone,
  Mail,
  Award,
  Building
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Progress } from '../ui/progress';
import { Badge } from '../ui/badge';

interface SchoolData {
  id: string;
  nom: string;
  adresse: string;
  ville: string;
  province: string;
  telephone: string;
  email: string;
  typeEcole: 'PRIMAIRE' | 'SECONDAIRE' | 'MIXTE';
  statut: 'ACTIVE' | 'SUSPENDUE' | 'FERMEE';
  capaciteMax: number;
  anneeFondation: number;
  numeroAgrement: string;
  directeur: {
    nom: string;
    prenom: string;
    telephone: string;
    email: string;
  };
}

interface SchoolStatsData {
  effectifs: {
    totalEleves: number;
    totalEnseignants: number;
    totalPersonnel: number;
    repartitionParNiveau: {
      niveau: string;
      effectif: number;
      capacite: number;
    }[];
    evolutionMensuelle: {
      mois: string;
      eleves: number;
      enseignants: number;
    }[];
  };
  academique: {
    tauxReussite: number;
    moyenneGenerale: number;
    nombreClasses: number;
    nombreMatieres: number;
    evaluationsTerminees: number;
    evaluationsEnCours: number;
  };
  financier: {
    chiffreAffaires: number;
    fraisPerçus: number;
    fraisEnAttente: number;
    tauxRecouvrement: number;
    evolutionCA: number;
  };
  infrastructure: {
    nombreSalles: number;
    capaciteTotale: number;
    tauxOccupation: number;
    equipements: {
      nom: string;
      quantite: number;
      etat: 'BON' | 'MOYEN' | 'MAUVAIS';
    }[];
  };
}

interface SchoolStatsProps {
  school: SchoolData;
  stats: SchoolStatsData;
}

const SchoolStats: React.FC<SchoolStatsProps> = ({ school, stats }) => {
  const getStatusColor = (statut: string) => {
    switch (statut) {
      case 'ACTIVE': return 'bg-green-100 text-green-800';
      case 'SUSPENDUE': return 'bg-yellow-100 text-yellow-800';
      case 'FERMEE': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'PRIMAIRE': return 'bg-blue-100 text-blue-800';
      case 'SECONDAIRE': return 'bg-purple-100 text-purple-800';
      case 'MIXTE': return 'bg-indigo-100 text-indigo-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getEquipmentColor = (etat: string) => {
    switch (etat) {
      case 'BON': return 'text-green-600';
      case 'MOYEN': return 'text-yellow-600';
      case 'MAUVAIS': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="space-y-6">
      {/* Informations générales */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Building className="h-5 w-5 text-edu-primary-600" />
              <span>Informations Générales</span>
            </div>
            <div className="flex items-center space-x-2">
              <Badge className={getStatusColor(school.statut)}>
                {school.statut}
              </Badge>
              <Badge className={getTypeColor(school.typeEcole)}>
                {school.typeEcole}
              </Badge>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm text-edu-gray-600">
                <MapPin className="h-4 w-4" />
                <span>Localisation</span>
              </div>
              <p className="font-medium">{school.adresse}</p>
              <p className="text-sm text-edu-gray-600">{school.ville}, {school.province}</p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm text-edu-gray-600">
                <Phone className="h-4 w-4" />
                <span>Contact</span>
              </div>
              <p className="font-medium">{school.telephone}</p>
              <p className="text-sm text-edu-gray-600">{school.email}</p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm text-edu-gray-600">
                <Calendar className="h-4 w-4" />
                <span>Fondation</span>
              </div>
              <p className="font-medium">{school.anneeFondation}</p>
              <p className="text-sm text-edu-gray-600">
                {new Date().getFullYear() - school.anneeFondation} ans d'existence
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm text-edu-gray-600">
                <Award className="h-4 w-4" />
                <span>Agrément</span>
              </div>
              <p className="font-medium">{school.numeroAgrement}</p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm text-edu-gray-600">
                <Users className="h-4 w-4" />
                <span>Directeur</span>
              </div>
              <p className="font-medium">
                {school.directeur.prenom} {school.directeur.nom}
              </p>
              <p className="text-sm text-edu-gray-600">{school.directeur.telephone}</p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm text-edu-gray-600">
                <Building className="h-4 w-4" />
                <span>Capacité</span>
              </div>
              <p className="font-medium">{school.capaciteMax.toLocaleString()} élèves</p>
              <p className="text-sm text-edu-gray-600">
                Taux d'occupation: {Math.round((stats.effectifs.totalEleves / school.capaciteMax) * 100)}%
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Statistiques des effectifs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-edu-gray-600">Total Élèves</p>
                <p className="text-2xl font-bold text-edu-primary-600">
                  {stats.effectifs.totalEleves.toLocaleString()}
                </p>
              </div>
              <Users className="h-8 w-8 text-edu-primary-600" />
            </div>
            <div className="mt-4">
              <Progress 
                value={(stats.effectifs.totalEleves / school.capaciteMax) * 100} 
                className="h-2"
              />
              <p className="text-xs text-edu-gray-500 mt-1">
                {Math.round((stats.effectifs.totalEleves / school.capaciteMax) * 100)}% de la capacité
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-edu-gray-600">Enseignants</p>
                <p className="text-2xl font-bold text-edu-secondary-600">
                  {stats.effectifs.totalEnseignants}
                </p>
              </div>
              <GraduationCap className="h-8 w-8 text-edu-secondary-600" />
            </div>
            <div className="mt-4">
              <p className="text-xs text-edu-gray-500">
                Ratio: {Math.round(stats.effectifs.totalEleves / stats.effectifs.totalEnseignants)} élèves/enseignant
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-edu-gray-600">Classes</p>
                <p className="text-2xl font-bold text-edu-accent-600">
                  {stats.academique.nombreClasses}
                </p>
              </div>
              <BookOpen className="h-8 w-8 text-edu-accent-600" />
            </div>
            <div className="mt-4">
              <p className="text-xs text-edu-gray-500">
                {stats.academique.nombreMatieres} matières enseignées
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-edu-gray-600">Personnel Total</p>
                <p className="text-2xl font-bold text-edu-gray-700">
                  {stats.effectifs.totalPersonnel}
                </p>
              </div>
              <Users className="h-8 w-8 text-edu-gray-600" />
            </div>
            <div className="mt-4">
              <p className="text-xs text-edu-gray-500">
                {stats.effectifs.totalPersonnel - stats.effectifs.totalEnseignants} personnel administratif
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Répartition par niveau */}
      <Card>
        <CardHeader>
          <CardTitle>Répartition des Élèves par Niveau</CardTitle>
          <CardDescription>
            Distribution des effectifs selon les niveaux d'enseignement
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {stats.effectifs.repartitionParNiveau.map((niveau, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium">{niveau.niveau}</span>
                  <span className="text-sm text-edu-gray-600">
                    {niveau.effectif}/{niveau.capacite} élèves
                  </span>
                </div>
                <Progress 
                  value={(niveau.effectif / niveau.capacite) * 100} 
                  className="h-2"
                />
                <p className="text-xs text-edu-gray-500">
                  Taux d'occupation: {Math.round((niveau.effectif / niveau.capacite) * 100)}%
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Performance académique */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Performance Académique</CardTitle>
            <CardDescription>
              Indicateurs de réussite scolaire
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div>
                <p className="text-sm font-medium text-green-800">Taux de Réussite</p>
                <p className="text-2xl font-bold text-green-600">
                  {stats.academique.tauxReussite}%
                </p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-600" />
            </div>

            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <div>
                <p className="text-sm font-medium text-blue-800">Moyenne Générale</p>
                <p className="text-2xl font-bold text-blue-600">
                  {stats.academique.moyenneGenerale}/20
                </p>
              </div>
              <Award className="h-8 w-8 text-blue-600" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <p className="text-lg font-bold text-edu-gray-700">
                  {stats.academique.evaluationsTerminees}
                </p>
                <p className="text-xs text-edu-gray-600">Évaluations terminées</p>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <p className="text-lg font-bold text-edu-gray-700">
                  {stats.academique.evaluationsEnCours}
                </p>
                <p className="text-xs text-edu-gray-600">En cours</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Situation Financière</CardTitle>
            <CardDescription>
              Indicateurs financiers de l'école
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div>
                <p className="text-sm font-medium text-green-800">Chiffre d'Affaires</p>
                <p className="text-2xl font-bold text-green-600">
                  ${stats.financier.chiffreAffaires.toLocaleString()}
                </p>
              </div>
              <div className="flex items-center space-x-1">
                {stats.financier.evolutionCA >= 0 ? (
                  <TrendingUp className="h-5 w-5 text-green-600" />
                ) : (
                  <TrendingDown className="h-5 w-5 text-red-600" />
                )}
                <span className={`text-sm font-medium ${
                  stats.financier.evolutionCA >= 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {stats.financier.evolutionCA >= 0 ? '+' : ''}{stats.financier.evolutionCA}%
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-blue-50 rounded-lg">
                <p className="text-lg font-bold text-blue-600">
                  ${stats.financier.fraisPerçus.toLocaleString()}
                </p>
                <p className="text-xs text-blue-800">Frais perçus</p>
              </div>
              <div className="text-center p-3 bg-yellow-50 rounded-lg">
                <p className="text-lg font-bold text-yellow-600">
                  ${stats.financier.fraisEnAttente.toLocaleString()}
                </p>
                <p className="text-xs text-yellow-800">En attente</p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Taux de Recouvrement</span>
                <span className="text-sm font-bold text-edu-primary-600">
                  {stats.financier.tauxRecouvrement}%
                </span>
              </div>
              <Progress 
                value={stats.financier.tauxRecouvrement} 
                className="h-2"
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Infrastructure */}
      <Card>
        <CardHeader>
          <CardTitle>Infrastructure et Équipements</CardTitle>
          <CardDescription>
            État des infrastructures et équipements de l'école
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-4">
              <h4 className="font-medium text-edu-gray-700">Salles de Classe</h4>
              <div className="text-center p-4 bg-edu-primary-50 rounded-lg">
                <p className="text-2xl font-bold text-edu-primary-600">
                  {stats.infrastructure.nombreSalles}
                </p>
                <p className="text-sm text-edu-primary-800">Salles disponibles</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Taux d'occupation</span>
                  <span className="text-sm font-medium">
                    {stats.infrastructure.tauxOccupation}%
                  </span>
                </div>
                <Progress 
                  value={stats.infrastructure.tauxOccupation} 
                  className="h-2"
                />
              </div>
            </div>

            <div className="md:col-span-2 space-y-4">
              <h4 className="font-medium text-edu-gray-700">État des Équipements</h4>
              <div className="space-y-3">
                {stats.infrastructure.equipements.map((equipement, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium">{equipement.nom}</p>
                      <p className="text-sm text-edu-gray-600">
                        Quantité: {equipement.quantite}
                      </p>
                    </div>
                    <Badge 
                      className={`${
                        equipement.etat === 'BON' ? 'bg-green-100 text-green-800' :
                        equipement.etat === 'MOYEN' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}
                    >
                      {equipement.etat}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Évolution mensuelle */}
      <Card>
        <CardHeader>
          <CardTitle>Évolution des Effectifs</CardTitle>
          <CardDescription>
            Évolution mensuelle des élèves et enseignants
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {stats.effectifs.evolutionMensuelle.map((mois, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <span className="font-medium">{mois.mois}</span>
                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <p className="text-lg font-bold text-edu-primary-600">
                      {mois.eleves}
                    </p>
                    <p className="text-xs text-edu-gray-600">Élèves</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold text-edu-secondary-600">
                      {mois.enseignants}
                    </p>
                    <p className="text-xs text-edu-gray-600">Enseignants</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SchoolStats;
