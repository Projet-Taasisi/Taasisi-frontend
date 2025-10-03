import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Edit, 
  School, 
  MapPin, 
  Phone, 
  Mail, 
  User, 
  Users,
  Calendar,
  Activity,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Building,
  Globe,
  FileText,
  BarChart3
} from 'lucide-react';
import {
  SuperAdminCard,
  SuperAdminButton,
  SuperAdminBadge,
  SuperAdminStats
} from '../../components/ui/superadmin';

interface SchoolDetails {
  id: number;
  name: string;
  code: string;
  type: string;
  address: string;
  city: string;
  province: string;
  phone: string;
  email: string;
  website?: string;
  status: 'active' | 'inactive' | 'pending';
  description?: string;
  createdAt: string;
  lastActivity: string;
  director: {
    name: string;
    email: string;
    phone: string;
    joinedAt: string;
  };
  stats: {
    totalStudents: number;
    totalTeachers: number;
    totalStaff: number;
    classrooms: number;
    capacity: number;
    occupancyRate: number;
  };
  recentActivity: Array<{
    id: number;
    type: 'enrollment' | 'payment' | 'event' | 'system';
    description: string;
    timestamp: string;
    user?: string;
  }>;
  performance: {
    monthlyGrowth: number;
    satisfactionRate: number;
    attendanceRate: number;
    graduationRate: number;
  };
}

const SchoolDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [school, setSchool] = useState<SchoolDetails | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulation de chargement des données
    const fetchSchoolDetails = async () => {
      setLoading(true);
      
      // Mock data - en réalité, ceci viendrait d'une API
      const mockSchool: SchoolDetails = {
        id: parseInt(id || '1'),
        name: 'École Primaire Saint-Joseph',
        code: 'EPSJ001',
        type: 'Primaire',
        address: '123 Avenue de la Paix',
        city: 'Kinshasa',
        province: 'Kinshasa',
        phone: '+243 81 234 5678',
        email: 'contact@saintjoseph.cd',
        website: 'https://www.saintjoseph.cd',
        status: 'active',
        description: 'École primaire catholique fondée en 1985, offrant un enseignement de qualité dans un environnement bienveillant.',
        createdAt: '2023-01-15',
        lastActivity: '2024-01-08',
        director: {
          name: 'Marie Kabila',
          email: 'marie.kabila@saintjoseph.cd',
          phone: '+243 81 234 5679',
          joinedAt: '2022-09-01'
        },
        stats: {
          totalStudents: 450,
          totalTeachers: 25,
          totalStaff: 8,
          classrooms: 18,
          capacity: 500,
          occupancyRate: 90
        },
        recentActivity: [
          {
            id: 1,
            type: 'enrollment',
            description: 'Nouvelle inscription: Jean Mukendi (CP1)',
            timestamp: '2024-01-08T10:30:00Z',
            user: 'Secrétaire'
          },
          {
            id: 2,
            type: 'payment',
            description: 'Paiement frais scolaires - 15 élèves',
            timestamp: '2024-01-08T09:15:00Z',
            user: 'Comptable'
          },
          {
            id: 3,
            type: 'event',
            description: 'Réunion parents-enseignants programmée',
            timestamp: '2024-01-07T16:45:00Z',
            user: 'Directrice'
          },
          {
            id: 4,
            type: 'system',
            description: 'Sauvegarde automatique des données',
            timestamp: '2024-01-07T02:00:00Z'
          }
        ],
        performance: {
          monthlyGrowth: 8.5,
          satisfactionRate: 92,
          attendanceRate: 95,
          graduationRate: 98
        }
      };

      await new Promise(resolve => setTimeout(resolve, 1000));
      setSchool(mockSchool);
      setLoading(false);
    };

    fetchSchoolDetails();
  }, [id]);

  const getStatusBadge = (status: SchoolDetails['status']) => {
    switch (status) {
      case 'active':
        return (
          <SuperAdminBadge variant="success">
            <CheckCircle className="w-5 h-5 mr-1" />
            Actif
          </SuperAdminBadge>
        );
      case 'inactive':
        return (
          <SuperAdminBadge variant="error">
            <AlertTriangle className="w-5 h-5 mr-1" />
            Inactif
          </SuperAdminBadge>
        );
      case 'pending':
        return (
          <SuperAdminBadge variant="warning">
            <AlertTriangle className="w-5 h-5 mr-1" />
            En attente
          </SuperAdminBadge>
        );
    }
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'enrollment':
        return <Users className="w-6 h-6 text-blue-500" />;
      case 'payment':
        return <FileText className="w-6 h-6 text-green-500" />;
      case 'event':
        return <Calendar className="w-6 h-6 text-purple-500" />;
      case 'system':
        return <Activity className="w-6 h-6 text-gray-500" />;
      default:
        return <Activity className="w-6 h-6 text-gray-500" />;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString('fr-FR', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement des détails de l'école...</p>
        </div>
      </div>
    );
  }

  if (!school) {
    return (
      <div className="text-center py-12">
        <School className="mx-auto h-12 w-12 text-gray-400" />
        <h3 className="mt-2 text-sm font-medium text-gray-900">École non trouvée</h3>
        <p className="mt-1 text-sm text-gray-500">L'école demandée n'existe pas.</p>
        <SuperAdminButton 
          variant="primary" 
          className="mt-4"
          onClick={() => navigate('/superadmin/schools')}
        >
          Retour à la liste
        </SuperAdminButton>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <SuperAdminButton 
            variant="outline" 
            icon={ArrowLeft}
            onClick={() => navigate('/superadmin/schools')}
          >
            Retour
          </SuperAdminButton>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center">
              <School className="w-8 h-8 mr-3 text-blue-600" />
              {school.name}
            </h1>
            <div className="flex items-center space-x-4 mt-2">
              <span className="text-gray-600 dark:text-gray-400">{school.code}</span>
              {getStatusBadge(school.status)}
              <span className="text-sm text-gray-500">
                Créée le {formatDate(school.createdAt)}
              </span>
            </div>
          </div>
        </div>
        <SuperAdminButton variant="primary" icon={Edit}>
          Modifier
        </SuperAdminButton>
      </div>

      {/* Statistiques principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <SuperAdminStats
          title="Élèves Inscrits"
          value={school.stats.totalStudents}
          change={{ value: school.performance.monthlyGrowth, type: 'increase', period: 'ce mois' }}
          icon={<Users className="w-6 h-6" />}
          variant="default"
        />
        <SuperAdminStats
          title="Enseignants"
          value={school.stats.totalTeachers}
          icon={<User className="w-6 h-6" />}
          variant="success"
        />
        <SuperAdminStats
          title="Taux d'Occupation"
          value={`${school.stats.occupancyRate}%`}
          change={{ value: 2.1, type: 'increase', period: 'ce trimestre' }}
          icon={<BarChart3 className="w-6 h-6" />}
          variant="info"
        />
        <SuperAdminStats
          title="Taux de Réussite"
          value={`${school.performance.graduationRate}%`}
          change={{ value: 1.2, type: 'increase', period: 'année dernière' }}
          icon={<TrendingUp className="w-6 h-6" />}
          variant="warning"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Informations générales */}
        <div className="lg:col-span-2 space-y-6">
          <SuperAdminCard>
            <div className="p-6">
              <div className="flex items-center mb-6">
                <Building className="w-5 h-5 mr-2 text-blue-600" />
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Informations Générales
                </h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-2">Type d'école</h3>
                  <p className="text-gray-900 dark:text-white">{school.type}</p>
                </div>
                
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-2">Capacité maximale</h3>
                  <p className="text-gray-900 dark:text-white">{school.stats.capacity} élèves</p>
                </div>
                
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-2">Salles de classe</h3>
                  <p className="text-gray-900 dark:text-white">{school.stats.classrooms}</p>
                </div>
                
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-2">Personnel total</h3>
                  <p className="text-gray-900 dark:text-white">{school.stats.totalStaff + school.stats.totalTeachers}</p>
                </div>
              </div>
              
              {school.description && (
                <div className="mt-6">
                  <h3 className="text-sm font-medium text-gray-500 mb-2">Description</h3>
                  <p className="text-gray-900 dark:text-white">{school.description}</p>
                </div>
              )}
            </div>
          </SuperAdminCard>

          {/* Localisation et contact */}
          <SuperAdminCard>
            <div className="p-6">
              <div className="flex items-center mb-6">
                <MapPin className="w-5 h-5 mr-2 text-blue-600" />
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Localisation et Contact
                </h2>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-6 h-6 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-gray-900 dark:text-white">{school.address}</p>
                    <p className="text-sm text-gray-500">{school.city}, {school.province}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Phone className="w-6 h-6 text-gray-400" />
                  <a href={`tel:${school.phone}`} className="text-blue-600 hover:text-blue-800">
                    {school.phone}
                  </a>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Mail className="w-6 h-6 text-gray-400" />
                  <a href={`mailto:${school.email}`} className="text-blue-600 hover:text-blue-800">
                    {school.email}
                  </a>
                </div>
                
                {school.website && (
                  <div className="flex items-center space-x-3">
                    <Globe className="w-6 h-6 text-gray-400" />
                    <a 
                      href={school.website} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800"
                    >
                      {school.website}
                    </a>
                  </div>
                )}
              </div>
            </div>
          </SuperAdminCard>

          {/* Directeur */}
          <SuperAdminCard>
            <div className="p-6">
              <div className="flex items-center mb-6">
                <User className="w-5 h-5 mr-2 text-blue-600" />
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Directeur de l'École
                </h2>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                    {school.director.name}
                  </h3>
                  <div className="space-y-1 mt-2">
                    <div className="flex items-center text-sm text-gray-600">
                      <Mail className="w-5 h-5 mr-2" />
                      <a href={`mailto:${school.director.email}`} className="text-blue-600 hover:text-blue-800">
                        {school.director.email}
                      </a>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Phone className="w-5 h-5 mr-2" />
                      <a href={`tel:${school.director.phone}`} className="text-blue-600 hover:text-blue-800">
                        {school.director.phone}
                      </a>
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <Calendar className="w-5 h-5 mr-2" />
                      En poste depuis le {formatDate(school.director.joinedAt)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SuperAdminCard>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Performance */}
          <SuperAdminCard>
            <div className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Indicateurs de Performance
              </h2>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Satisfaction</span>
                    <span className="font-medium">{school.performance.satisfactionRate}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-green-500 h-2 rounded-full" 
                      style={{width: `${school.performance.satisfactionRate}%`}}
                    ></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Assiduité</span>
                    <span className="font-medium">{school.performance.attendanceRate}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-500 h-2 rounded-full" 
                      style={{width: `${school.performance.attendanceRate}%`}}
                    ></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Réussite</span>
                    <span className="font-medium">{school.performance.graduationRate}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-purple-500 h-2 rounded-full" 
                      style={{width: `${school.performance.graduationRate}%`}}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </SuperAdminCard>

          {/* Activité récente */}
          <SuperAdminCard>
            <div className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Activité Récente
              </h2>
              
              <div className="space-y-4">
                {school.recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <div className="flex-shrink-0">
                      {getActivityIcon(activity.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-900 dark:text-white">
                        {activity.description}
                      </p>
                      <div className="flex items-center text-xs text-gray-500 mt-1">
                        <span>{formatDateTime(activity.timestamp)}</span>
                        {activity.user && (
                          <>
                            <span className="mx-1">•</span>
                            <span>{activity.user}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </SuperAdminCard>
        </div>
      </div>
    </div>
  );
};

export default SchoolDetailsPage;
