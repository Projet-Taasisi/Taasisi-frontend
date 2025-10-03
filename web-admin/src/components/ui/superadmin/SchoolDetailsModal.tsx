import React from 'react';
import { 
  School, 
  Users, 
  MapPin, 
  Phone, 
  Mail, 
  Calendar,
  Clock,
  User,
  GraduationCap,
  Building,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Globe
} from 'lucide-react';
import { SuperAdminModal } from './SuperAdminModal';
import { SuperAdminBadge } from './SuperAdminBadge';

interface School {
  id: number;
  name: string;
  code: string;
  type: 'primaire' | 'secondaire' | 'technique' | 'universitaire';
  status: 'active' | 'inactive' | 'pending';
  address: string;
  city: string;
  province: string;
  phone: string;
  email: string;
  website?: string;
  totalStudents: number;
  totalTeachers: number;
  totalStaff: number;
  createdAt: string;
  lastActivity: string;
  director: {
    name: string;
    email: string;
    phone: string;
  };
}

interface SchoolDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  school: School | null;
}

export const SchoolDetailsModal: React.FC<SchoolDetailsModalProps> = ({
  isOpen,
  onClose,
  school
}) => {
  if (!school) return null;

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <SuperAdminBadge variant="success" icon={<CheckCircle className="w-5 h-5" />}>Actif</SuperAdminBadge>;
      case 'inactive':
        return <SuperAdminBadge variant="error" icon={<XCircle className="w-5 h-5" />}>Inactif</SuperAdminBadge>;
      case 'pending':
        return <SuperAdminBadge variant="warning" icon={<AlertTriangle className="w-5 h-5" />}>En attente</SuperAdminBadge>;
      default:
        return <SuperAdminBadge variant="primary">Inconnu</SuperAdminBadge>;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'primaire': return 'École Primaire';
      case 'secondaire': return 'École Secondaire';
      case 'technique': return 'Institut Technique';
      case 'universitaire': return 'Université';
      default: return type;
    }
  };

  return (
    <SuperAdminModal
      isOpen={isOpen}
      onClose={onClose}
      title="Détails de l'École"
      size="xl"
    >
      <div className="p-6">
        {/* En-tête avec informations principales */}
        <div className="flex items-start space-x-4 mb-6">
          <div className="flex-shrink-0">
            <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <School className="h-8 w-8 text-white" />
            </div>
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
              {school.name}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              {school.code} • {getTypeLabel(school.type)}
            </p>
            <div className="mt-2">
              {getStatusBadge(school.status)}
            </div>
          </div>
        </div>

        {/* Grille d'informations */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Informations générales */}
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
              <Building className="h-5 w-5 mr-2 text-blue-600" />
              Informations Générales
            </h4>
            <div className="space-y-3">
              <div className="flex items-center">
                <MapPin className="h-4 w-4 text-gray-400 mr-3" />
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {school.address}
                  </p>
                  <p className="text-xs text-gray-500">
                    {school.city}, {school.province}
                  </p>
                </div>
              </div>
              <div className="flex items-center">
                <Phone className="h-4 w-4 text-gray-400 mr-3" />
                <p className="text-sm text-gray-900 dark:text-white">
                  {school.phone}
                </p>
              </div>
              <div className="flex items-center">
                <Mail className="h-4 w-4 text-gray-400 mr-3" />
                <p className="text-sm text-gray-900 dark:text-white">
                  {school.email}
                </p>
              </div>
              {school.website && (
                <div className="flex items-center">
                  <Globe className="h-4 w-4 text-gray-400 mr-3" />
                  <a 
                    href={school.website} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-sm text-blue-600 hover:text-blue-800"
                  >
                    {school.website}
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Effectifs */}
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
              <Users className="h-5 w-5 mr-2 text-green-600" />
              Effectifs
            </h4>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <GraduationCap className="h-4 w-4 text-blue-500 mr-2" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">Élèves</span>
                </div>
                <span className="text-lg font-semibold text-gray-900 dark:text-white">
                  {school.totalStudents.toLocaleString()}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <User className="h-4 w-4 text-purple-500 mr-2" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">Enseignants</span>
                </div>
                <span className="text-lg font-semibold text-gray-900 dark:text-white">
                  {school.totalTeachers}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Users className="h-4 w-4 text-orange-500 mr-2" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">Personnel</span>
                </div>
                <span className="text-lg font-semibold text-gray-900 dark:text-white">
                  {school.totalStaff}
                </span>
              </div>
            </div>
          </div>

          {/* Directeur */}
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
              <User className="h-5 w-5 mr-2 text-purple-600" />
              Directeur
            </h4>
            <div className="space-y-3">
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  {school.director.name}
                </p>
              </div>
              <div className="flex items-center">
                <Mail className="h-4 w-4 text-gray-400 mr-3" />
                <p className="text-sm text-gray-900 dark:text-white">
                  {school.director.email}
                </p>
              </div>
              <div className="flex items-center">
                <Phone className="h-4 w-4 text-gray-400 mr-3" />
                <p className="text-sm text-gray-900 dark:text-white">
                  {school.director.phone}
                </p>
              </div>
            </div>
          </div>

          {/* Dates importantes */}
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
              <Calendar className="h-5 w-5 mr-2 text-indigo-600" />
              Informations Temporelles
            </h4>
            <div className="space-y-3">
              <div className="flex items-center">
                <Calendar className="h-4 w-4 text-gray-400 mr-3" />
                <div>
                  <p className="text-xs text-gray-500">Date de création</p>
                  <p className="text-sm text-gray-900 dark:text-white">
                    {new Date(school.createdAt).toLocaleDateString('fr-FR')}
                  </p>
                </div>
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 text-gray-400 mr-3" />
                <div>
                  <p className="text-xs text-gray-500">Dernière activité</p>
                  <p className="text-sm text-gray-900 dark:text-white">
                    {new Date(school.lastActivity).toLocaleDateString('fr-FR')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SuperAdminModal>
  );
};
