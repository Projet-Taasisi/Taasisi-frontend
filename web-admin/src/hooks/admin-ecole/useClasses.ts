import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';

// Types
export interface Classe {
  id: string;
  nom: string;
  niveau: string;
  section?: string;
  capaciteMax: number;
  nombreEleves: number;
  enseignantPrincipal?: {
    id: string;
    nom: string;
    prenom: string;
  };
  salle?: string;
  statut: 'active' | 'inactive' | 'complete';
  anneeAcademique: string;
  matieres: string[];
  emploiTemps?: any;
  dateCreation: string;
}

export interface ClasseFilters {
  search?: string;
  niveau?: string;
  statut?: string;
  enseignant?: string;
  page?: number;
  limit?: number;
}

export interface ClasseStats {
  total: number;
  actives: number;
  completes: number;
  totalEleves: number;
  capaciteTotale: number;
  tauxOccupation: number;
  parNiveau: {
    [niveau: string]: number;
  };
}

export interface EmploiTempsSlot {
  jour: string;
  heureDebut: string;
  heureFin: string;
  matiere: string;
  enseignant: string;
  salle: string;
}

// API Functions (simulées pour le moment)
const classesApi = {
  getClasses: async (filters: ClasseFilters = {}): Promise<{ data: Classe[]; total: number }> => {
    // Simulation d'appel API
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const mockClasses: Classe[] = [
      {
        id: '1',
        nom: '5ème Primaire A',
        niveau: '5ème Primaire',
        section: 'A',
        capaciteMax: 35,
        nombreEleves: 32,
        enseignantPrincipal: {
          id: '1',
          nom: 'Kabila',
          prenom: 'Marie-Claire'
        },
        salle: 'Salle 201',
        statut: 'active',
        anneeAcademique: '2023-2024',
        matieres: ['Mathématiques', 'Français', 'Sciences', 'Histoire', 'Géographie', 'Anglais'],
        dateCreation: '2023-08-15'
      },
      {
        id: '2',
        nom: '5ème Primaire B',
        niveau: '5ème Primaire',
        section: 'B',
        capaciteMax: 35,
        nombreEleves: 30,
        enseignantPrincipal: {
          id: '2',
          nom: 'Mukendi',
          prenom: 'Jean-Pierre'
        },
        salle: 'Salle 202',
        statut: 'active',
        anneeAcademique: '2023-2024',
        matieres: ['Mathématiques', 'Français', 'Sciences', 'Histoire', 'Géographie', 'Anglais'],
        dateCreation: '2023-08-15'
      },
      {
        id: '3',
        nom: '6ème Primaire A',
        niveau: '6ème Primaire',
        section: 'A',
        capaciteMax: 35,
        nombreEleves: 35,
        enseignantPrincipal: {
          id: '3',
          nom: 'Tshisekedi',
          prenom: 'Paul'
        },
        salle: 'Salle 301',
        statut: 'complete',
        anneeAcademique: '2023-2024',
        matieres: ['Mathématiques', 'Français', 'Sciences', 'Histoire', 'Géographie', 'Anglais'],
        dateCreation: '2023-08-15'
      }
    ];

    // Appliquer les filtres
    let filteredClasses = mockClasses;
    
    if (filters.search) {
      filteredClasses = filteredClasses.filter(classe =>
        classe.nom.toLowerCase().includes(filters.search!.toLowerCase()) ||
        classe.niveau.toLowerCase().includes(filters.search!.toLowerCase())
      );
    }
    
    if (filters.niveau) {
      filteredClasses = filteredClasses.filter(classe => classe.niveau === filters.niveau);
    }
    
    if (filters.statut) {
      filteredClasses = filteredClasses.filter(classe => classe.statut === filters.statut);
    }

    return {
      data: filteredClasses,
      total: filteredClasses.length
    };
  },

  getClasse: async (id: string): Promise<Classe> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return {
      id,
      nom: '5ème Primaire A',
      niveau: '5ème Primaire',
      section: 'A',
      capaciteMax: 35,
      nombreEleves: 32,
      enseignantPrincipal: {
        id: '1',
        nom: 'Kabila',
        prenom: 'Marie-Claire'
      },
      salle: 'Salle 201',
      statut: 'active',
      anneeAcademique: '2023-2024',
      matieres: ['Mathématiques', 'Français', 'Sciences', 'Histoire', 'Géographie', 'Anglais'],
      dateCreation: '2023-08-15'
    };
  },

  createClasse: async (classeData: Omit<Classe, 'id' | 'dateCreation'>): Promise<Classe> => {
    await new Promise(resolve => setTimeout(resolve, 800));
    return {
      ...classeData,
      id: Date.now().toString(),
      dateCreation: new Date().toISOString()
    };
  },

  updateClasse: async (id: string, classeData: Partial<Classe>): Promise<Classe> => {
    await new Promise(resolve => setTimeout(resolve, 600));
    return {
      id,
      ...classeData
    } as Classe;
  },

  deleteClasse: async (id: string): Promise<void> => {
    void id;
    await new Promise(resolve => setTimeout(resolve, 400));
  },

  getClasseStats: async (): Promise<ClasseStats> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return {
      total: 24,
      actives: 22,
      completes: 2,
      totalEleves: 847,
      capaciteTotale: 840,
      tauxOccupation: 95.2,
      parNiveau: {
        '1ère Primaire': 4,
        '2ème Primaire': 4,
        '3ème Primaire': 4,
        '4ème Primaire': 4,
        '5ème Primaire': 4,
        '6ème Primaire': 4
      }
    };
  },

  getEmploiTemps: async (classeId: string): Promise<EmploiTempsSlot[]> => {
    void classeId;
    await new Promise(resolve => setTimeout(resolve, 400));
    return [
      {
        jour: 'Lundi',
        heureDebut: '07:30',
        heureFin: '08:15',
        matiere: 'Mathématiques',
        enseignant: 'M. Mukendi',
        salle: 'Salle 101'
      },
      {
        jour: 'Lundi',
        heureDebut: '08:15',
        heureFin: '09:00',
        matiere: 'Français',
        enseignant: 'Mme Kabila',
        salle: 'Salle 102'
      }
      // Plus de créneaux...
    ];
  },

  updateEmploiTemps: async (classeId: string, emploiTemps: EmploiTempsSlot[]): Promise<void> => {
    void classeId;
    void emploiTemps;
    await new Promise(resolve => setTimeout(resolve, 600));
  },

  getElevesClasse: async (classeId: string) => {
    void classeId;
    await new Promise(resolve => setTimeout(resolve, 400));
    return [
      {
        id: '1',
        nom: 'Mukendi',
        prenom: 'Jean',
        numeroMatricule: 'EL2023001'
      }
      // Plus d'élèves...
    ];
  },

  assignEleveToClasse: async (eleveId: string, classeId: string): Promise<void> => {
    void eleveId;
    void classeId;
    await new Promise(resolve => setTimeout(resolve, 500));
  },

  removeEleveFromClasse: async (eleveId: string, classeId: string): Promise<void> => {
    void eleveId;
    void classeId;
    await new Promise(resolve => setTimeout(resolve, 400));
  }
};

// Hooks
export const useClasses = (filters: ClasseFilters = {}) => {
  return useQuery({
    queryKey: ['classes', filters],
    queryFn: () => classesApi.getClasses(filters),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useClasse = (id: string) => {
  return useQuery({
    queryKey: ['classe', id],
    queryFn: () => classesApi.getClasse(id),
    enabled: !!id,
  });
};

export const useClasseStats = () => {
  return useQuery({
    queryKey: ['classe-stats'],
    queryFn: classesApi.getClasseStats,
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
};

export const useEmploiTemps = (classeId: string) => {
  return useQuery({
    queryKey: ['emploi-temps', classeId],
    queryFn: () => classesApi.getEmploiTemps(classeId),
    enabled: !!classeId,
  });
};

export const useElevesClasse = (classeId: string) => {
  return useQuery({
    queryKey: ['eleves-classe', classeId],
    queryFn: () => classesApi.getElevesClasse(classeId),
    enabled: !!classeId,
  });
};

export const useCreateClasse = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: classesApi.createClasse,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['classes'] });
      queryClient.invalidateQueries({ queryKey: ['classe-stats'] });
    },
  });
};

export const useUpdateClasse = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Classe> }) =>
      classesApi.updateClasse(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ['classes'] });
      queryClient.invalidateQueries({ queryKey: ['classe', id] });
      queryClient.invalidateQueries({ queryKey: ['classe-stats'] });
    },
  });
};

export const useDeleteClasse = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: classesApi.deleteClasse,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['classes'] });
      queryClient.invalidateQueries({ queryKey: ['classe-stats'] });
    },
  });
};

export const useUpdateEmploiTemps = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ classeId, emploiTemps }: { classeId: string; emploiTemps: EmploiTempsSlot[] }) =>
      classesApi.updateEmploiTemps(classeId, emploiTemps),
    onSuccess: (_, { classeId }) => {
      queryClient.invalidateQueries({ queryKey: ['emploi-temps', classeId] });
    },
  });
};

export const useAssignEleveToClasse = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ eleveId, classeId }: { eleveId: string; classeId: string }) =>
      classesApi.assignEleveToClasse(eleveId, classeId),
    onSuccess: (_, { classeId }) => {
      queryClient.invalidateQueries({ queryKey: ['eleves-classe', classeId] });
      queryClient.invalidateQueries({ queryKey: ['classes'] });
      queryClient.invalidateQueries({ queryKey: ['students'] });
    },
  });
};

export const useRemoveEleveFromClasse = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ eleveId, classeId }: { eleveId: string; classeId: string }) =>
      classesApi.removeEleveFromClasse(eleveId, classeId),
    onSuccess: (_, { classeId }) => {
      queryClient.invalidateQueries({ queryKey: ['eleves-classe', classeId] });
      queryClient.invalidateQueries({ queryKey: ['classes'] });
      queryClient.invalidateQueries({ queryKey: ['students'] });
    },
  });
};

// Hook pour la gestion des filtres
export const useClasseFilters = () => {
  const [filters, setFilters] = useState<ClasseFilters>({
    search: '',
    niveau: '',
    statut: '',
    enseignant: '',
    page: 1,
    limit: 20
  });

  const updateFilter = (key: keyof ClasseFilters, value: any) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
      page: key !== 'page' ? 1 : value // Reset page when other filters change
    }));
  };

  const resetFilters = () => {
    setFilters({
      search: '',
      niveau: '',
      statut: '',
      enseignant: '',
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

// Hook utilitaire pour les niveaux disponibles
export const useNiveauxDisponibles = () => {
  return [
    '1ère Primaire',
    '2ème Primaire', 
    '3ème Primaire',
    '4ème Primaire',
    '5ème Primaire',
    '6ème Primaire',
    '1ère Secondaire',
    '2ème Secondaire',
    '3ème Secondaire',
    '4ème Secondaire',
    '5ème Secondaire',
    '6ème Secondaire'
  ];
};
