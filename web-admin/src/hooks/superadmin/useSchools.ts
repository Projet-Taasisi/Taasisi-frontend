import { useState, useEffect, useCallback } from 'react';
import { apiClient } from '../../api';
import { mapBackendToFrontend, type BackendEcole } from '../../utils/schoolMappers';

export interface School {
  id: string;
  name: string;
  code: string;
  type: 'primaire' | 'secondaire' | 'technique' | 'universitaire';
  address: string;
  city: string;
  province: string;
  phone: string;
  email: string;
  status: 'active' | 'inactive' | 'pending';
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

interface UseSchoolsOptions {
  page?: number;
  size?: number;
  searchTerm?: string;
  statusFilter?: 'all' | 'active' | 'inactive' | 'pending';
}

export const useSchools = (options?: UseSchoolsOptions) => {
  const { page = 1, size = 10, searchTerm = '', statusFilter = 'all' } = options || {};

  const [schools, setSchools] = useState<School[]>([]);
  const [totalSchools, setTotalSchools] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSchools = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // Call backend /api/ecoles/ endpoint with French parameter names
      const response = await apiClient.get<BackendEcole[]>('/api/school/api/ecoles/', {
        params: {
          skip: (page - 1) * size,
          limit: size,
          search: searchTerm || undefined,
          // Map status filter to backend's active_only parameter
          active_only: statusFilter === 'active' ? true : statusFilter === 'inactive' ? false : undefined,
        },
      });

      // Map backend French fields to frontend English interface
      const mappedSchools = response.data.map(mapBackendToFrontend);
      setSchools(mappedSchools);
      // Backend returns array directly, estimate total from response length
      // For proper pagination, backend should return total count
      setTotalSchools(mappedSchools.length >= size ? mappedSchools.length * 2 : mappedSchools.length);
    } catch (err) {
      console.error('Failed to fetch schools:', err);
      setError('Échec du chargement des écoles. Veuillez réessayer.');
    } finally {
      setLoading(false);
    }
  }, [page, size, searchTerm, statusFilter]);

  useEffect(() => {
    fetchSchools();
  }, [fetchSchools]);

  return { schools, totalSchools, loading, error, fetchSchools };
};
