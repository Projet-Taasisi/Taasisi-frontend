import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';

// Types
export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: 'M' | 'F';
  className: string;
  classId?: string;
  level?: string;
  status: 'active' | 'inactive' | 'transferred' | 'graduated';
  email?: string;
  phone?: string;
  address?: string;
  parentName: string;
  parentPhone: string;
  parentEmail?: string;
  photo?: string;
  enrollmentDate: string;
  studentNumber: string;
  medicalInfo?: string;
  emergencyContact?: string;
  emergencyPhone?: string;
  notes?: string;
}

export interface StudentFilters {
  search?: string;
  classe?: string;
  statut?: string;
  genre?: string;
  page?: number;
  limit?: number;
}

export interface StudentStats {
  total: number;
  actifs: number;
  nouveaux: number;
  transferes: number;
  diplomes: number;
  parGenre: {
    masculin: number;
    feminin: number;
  };
  parClasse: {
    [classe: string]: number;
  };
}

// API Functions (simulées pour le moment)
const studentsApi = {
  getStudents: async (_filters: StudentFilters = {}): Promise<{ data: Student[]; total: number }> => {
    // Simulation d'appel API
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const mockStudents: Student[] = [
      {
        id: '1',
        firstName: 'Jean',
        lastName: 'Mukendi',
        dateOfBirth: '2010-05-15',
        gender: 'M',
        className: '5ème Primaire A',
        status: 'active',
        email: 'jean.mukendi@parent.cd',
        phone: '+243 81 234 5678',
        address: 'Av. Lumumba, Kinshasa',
        parentName: 'Mukendi Pierre',
        parentPhone: '+243 81 234 5678',
        parentEmail: 'pierre.mukendi@email.cd',
        enrollmentDate: '2023-09-01',
        studentNumber: 'EL2023001',
        notes: 'Élève très assidu et participe activement en classe.'
      },
    ];

    return {
      data: mockStudents,
      total: mockStudents.length
    };
  },

  getStudent: async (id: string): Promise<Student> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    // Retourner un étudiant fictif
    return {
      id,
      firstName: 'Jean',
      lastName: 'Mukendi',
      dateOfBirth: '2010-05-15',
      gender: 'M',
      className: '5ème Primaire A',
      status: 'active',
      parentName: 'Mukendi Pierre',
      parentPhone: '+243 81 234 5678',
      enrollmentDate: '2023-09-01',
      studentNumber: 'EL2023001',
      notes: 'Élève très assidu et participe activement en classe.'
    };
  },

  createStudent: async (studentData: Omit<Student, 'id'>): Promise<Student> => {
    await new Promise(resolve => setTimeout(resolve, 800));
    return {
      ...studentData,
      id: Date.now().toString()
    };
  },

  updateStudent: async (id: string, studentData: Partial<Student>): Promise<Student> => {
    await new Promise(resolve => setTimeout(resolve, 600));
    return {
      id,
      ...studentData
    } as Student;
  },

  deleteStudent: async (_id: string): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 400));
  },

  getStudentStats: async (): Promise<StudentStats> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return {
      total: 847,
      actifs: 823,
      nouveaux: 45,
      transferes: 12,
      diplomes: 156,
      parGenre: {
        masculin: 425,
        feminin: 422
      },
      parClasse: {
        '1ère Primaire': 85,
        '2ème Primaire': 78,
        '3ème Primaire': 82,
        '4ème Primaire': 79,
        '5ème Primaire': 88,
        '6ème Primaire': 91
      }
    };
  }
};

// Hooks
export const useStudents = (filters: StudentFilters = {}) => {
  return useQuery({
    queryKey: ['students', filters],
    queryFn: () => studentsApi.getStudents(filters),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useStudent = (id: string) => {
  return useQuery({
    queryKey: ['student', id],
    queryFn: () => studentsApi.getStudent(id),
    enabled: !!id,
  });
};

export const useStudentStats = () => {
  return useQuery({
    queryKey: ['student-stats'],
    queryFn: studentsApi.getStudentStats,
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
};

export const useCreateStudent = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: studentsApi.createStudent,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['students'] });
      queryClient.invalidateQueries({ queryKey: ['student-stats'] });
    },
  });
};

export const useUpdateStudent = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Student> }) =>
      studentsApi.updateStudent(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ['students'] });
      queryClient.invalidateQueries({ queryKey: ['student', id] });
      queryClient.invalidateQueries({ queryKey: ['student-stats'] });
    },
  });
};

export const useDeleteStudent = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: studentsApi.deleteStudent,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['students'] });
      queryClient.invalidateQueries({ queryKey: ['student-stats'] });
    },
  });
};

// Hook pour la gestion des filtres
export const useStudentFilters = () => {
  const [filters, setFilters] = useState<StudentFilters>({
    search: '',
    classe: '',
    statut: '',
    genre: '',
    page: 1,
    limit: 20
  });

  const updateFilter = <K extends keyof StudentFilters>(key: K, value: StudentFilters[K]) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
      page: key !== 'page' ? 1 : (value as number) // Reset page when other filters change
    }));
  };

  const resetFilters = () => {
    setFilters({
      search: '',
      classe: '',
      statut: '',
      genre: '',
      page: 1,
      limit: 20
    });
  };

  return {
    filters,
    updateFilter,
    resetFilters,
    setFilters
  };
};
