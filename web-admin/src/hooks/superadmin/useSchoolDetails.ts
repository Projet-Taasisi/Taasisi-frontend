import { useState, useEffect, useCallback } from 'react';
import { apiClient } from '../../api';
import { type BackendEcole } from '../../utils/schoolMappers';

export interface SchoolDetails {
  id: string;
  name: string;
  code: string;
  type: string;
  address: string;
  city: string;
  province: string;
  postalCode?: string;
  phone: string;
  email: string;
  website?: string;
  status: 'active' | 'inactive' | 'pending';
  description?: string;
  createdAt: string;
  lastActivity: string;
  director: {
    name: string;
    firstName: string;
    lastName: string;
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
    id: string;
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

/**
 * Maps backend Ecole response to SchoolDetails interface
 */
function mapBackendToSchoolDetails(ecole: BackendEcole): SchoolDetails {
  return {
    id: String(ecole.id),
    name: ecole.nom,
    code: ecole.code,
    type: ecole.type,
    address: ecole.adresse || '',
    city: ecole.ville,
    province: ecole.province,
    phone: ecole.telephone || '',
    email: ecole.email || '',
    status: ecole.est_active ? 'active' : 'inactive',
    createdAt: ecole.cree_le,
    lastActivity: ecole.modifie_le,
    // Director info not available from basic endpoint - using defaults
    director: {
      name: 'Non assigné',
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      joinedAt: ecole.cree_le,
    },
    // Stats not available from basic endpoint - using defaults
    stats: {
      totalStudents: 0,
      totalTeachers: 0,
      totalStaff: 0,
      classrooms: 0,
      capacity: 0,
      occupancyRate: 0,
    },
    // No recent activity from basic endpoint
    recentActivity: [],
    // Performance metrics not available - using defaults
    performance: {
      monthlyGrowth: 0,
      satisfactionRate: 0,
      attendanceRate: 0,
      graduationRate: 0,
    },
  };
}

export const useSchoolDetails = (schoolId: string) => {
  const [school, setSchool] = useState<SchoolDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSchool = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // Call backend /api/ecoles/{id} endpoint
      const response = await apiClient.get<BackendEcole>(`/api/school/api/ecoles/${schoolId}`);
      const mappedSchool = mapBackendToSchoolDetails(response.data);
      setSchool(mappedSchool);
    } catch (err) {
      console.error(`Failed to fetch school ${schoolId} details:`, err);
      setError('Échec du chargement des détails de l\'école. Veuillez réessayer.');
    } finally {
      setLoading(false);
    }
  }, [schoolId]);

  useEffect(() => {
    if (schoolId) {
      fetchSchool();
    }
  }, [schoolId, fetchSchool]);

  return { school, loading, error, fetchSchool };
};
