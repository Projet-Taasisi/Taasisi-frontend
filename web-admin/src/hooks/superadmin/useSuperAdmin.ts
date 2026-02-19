/**
 * 🔴 HOOKS SUPERADMIN avec TanStack Query
 * Hooks personnalisés pour toutes les opérations SuperAdmin
 * Remplace les mock data et gère automatiquement le cache, loading, error
 */

import { useQuery, useMutation, useQueryClient, type UseQueryOptions } from '@tanstack/react-query';
import { 
  SchoolService, 
  AdminService, 
  SystemService, 
  ReportService, 
  ConfigService,
  type School,
  type SchoolCreateInput,
  type AdminUser,
  type AdminCreateInput,
  type GlobalStats,
  type SystemLog,
  type SystemMetrics
} from '../../services/SuperAdminService';
import { ProfileService, PromotionService } from '../../services/EcoleService';
import type { ChangePasswordRequest, PromotionEssaiGratuitRequest } from '../../types/superadmin';
import { useNotifications } from '../../hooks/useNotifications';

// ============================================
// QUERY KEYS - Centralisées pour éviter les erreurs
// ============================================

export const QUERY_KEYS = {
  schools: {
    all: ['schools'] as const,
    list: (params?: unknown) => ['schools', 'list', params] as const,
    detail: (id: number) => ['schools', 'detail', id] as const,
    stats: () => ['schools', 'stats'] as const,
  },
  admins: {
    all: ['admins'] as const,
    list: (params?: unknown) => ['admins', 'list', params] as const,
    detail: (id: number) => ['admins', 'detail', id] as const,
    stats: () => ['admins', 'stats'] as const,
  },
  system: {
    all: ['system'] as const,
    stats: () => ['system', 'stats'] as const,
    metrics: () => ['system', 'metrics'] as const,
    logs: (params?: unknown) => ['system', 'logs', params] as const,
    health: () => ['system', 'health'] as const,
    backups: () => ['system', 'backups'] as const,
  },
  reports: {
    all: ['reports'] as const,
    list: (params?: unknown) => ['reports', 'list', params] as const,
  },
  config: {
    global: () => ['config', 'global'] as const,
    templates: () => ['config', 'templates'] as const,
  },
  profile: {
    me: () => ['profile', 'me'] as const,
    password: () => ['profile', 'password'] as const,
  },
  promotions: {
    all: ['promotions'] as const,
    freeTrial: () => ['promotions', 'free-trial'] as const,
  },
};

// ============================================
// HOOKS - ÉCOLES (SCHOOLS)
// ============================================

/**
 * Hook pour récupérer toutes les écoles avec pagination
 */
export function useSchools(params?: {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  subscription?: string;
}) {
  return useQuery({
    queryKey: QUERY_KEYS.schools.list(params),
    queryFn: () => SchoolService.getAllSchools(params),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

/**
 * Hook pour récupérer une école par ID
 */
export function useSchool(id: number, options?: Omit<UseQueryOptions<School>, 'queryKey' | 'queryFn'>) {
  return useQuery({
    queryKey: QUERY_KEYS.schools.detail(id),
    queryFn: () => SchoolService.getSchoolById(id),
    enabled: !!id,
    ...options,
  });
}

/**
 * Hook pour récupérer les statistiques des écoles
 */
export function useSchoolStats() {
  return useQuery({
    queryKey: QUERY_KEYS.schools.stats(),
    queryFn: () => SchoolService.getSchoolStats(),
    staleTime: 1000 * 60 * 10, // 10 minutes
  });
}

/**
 * Hook pour créer une école
 */
export function useCreateSchool() {
  const queryClient = useQueryClient();
  const { showSuccess, showError } = useNotifications();

  return useMutation({
    mutationFn: (data: SchoolCreateInput) => SchoolService.createSchool(data),
    onSuccess: () => {
      // Invalider le cache des écoles pour recharger la liste
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.schools.all });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.schools.stats() });
      showSuccess('École créée avec succès!');
    },
    onError: (error: Error) => {
      showError(`Erreur lors de la création: ${error.message}`);
    },
  });
}

/**
 * Hook pour mettre à jour une école
 */
export function useUpdateSchool() {
  const queryClient = useQueryClient();
  const { showSuccess, showError } = useNotifications();

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<SchoolCreateInput> }) =>
      SchoolService.updateSchool(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.schools.all });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.schools.detail(variables.id) });
      showSuccess('École mise à jour avec succès!');
    },
    onError: (error: Error) => {
      showError(`Erreur lors de la mise à jour: ${error.message}`);
    },
  });
}

/**
 * Hook pour supprimer une école
 */
export function useDeleteSchool() {
  const queryClient = useQueryClient();
  const { showSuccess, showError } = useNotifications();

  return useMutation({
    mutationFn: (id: number) => SchoolService.deleteSchool(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.schools.all });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.schools.stats() });
      showSuccess('École supprimée avec succès!');
    },
    onError: (error: Error) => {
      showError(`Erreur lors de la suppression: ${error.message}`);
    },
  });
}

/**
 * Hook pour archiver une école
 */
export function useArchiveSchool() {
  const queryClient = useQueryClient();
  const { showSuccess, showError } = useNotifications();

  return useMutation({
    mutationFn: (id: number) => SchoolService.archiveSchool(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.schools.all });
      showSuccess('École archivée avec succès!');
    },
    onError: (error: Error) => {
      showError(`Erreur lors de l'archivage: ${error.message}`);
    },
  });
}

// ============================================
// HOOKS - ADMINS
// ============================================

/**
 * Hook pour récupérer tous les admins
 */
export function useAdmins(params?: {
  page?: number;
  limit?: number;
  search?: string;
  role?: number;
  status?: string;
  schoolId?: number;
}) {
  return useQuery({
    queryKey: QUERY_KEYS.admins.list(params),
    queryFn: () => AdminService.getAllAdmins(params),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

/**
 * Hook pour récupérer un admin par ID
 */
export function useAdmin(id: number) {
  return useQuery({
    queryKey: QUERY_KEYS.admins.detail(id),
    queryFn: () => AdminService.getAdminById(id),
    enabled: !!id,
  });
}

/**
 * Hook pour récupérer les statistiques des admins
 */
export function useAdminStats() {
  return useQuery({
    queryKey: QUERY_KEYS.admins.stats(),
    queryFn: () => AdminService.getAdminStats(),
    staleTime: 1000 * 60 * 10, // 10 minutes
  });
}

/**
 * Hook pour créer un admin
 */
export function useCreateAdmin() {
  const queryClient = useQueryClient();
  const { showSuccess, showError } = useNotifications();

  return useMutation({
    mutationFn: (data: AdminCreateInput) => AdminService.createAdmin(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.admins.all });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.admins.stats() });
      showSuccess('Admin créé avec succès!');
    },
    onError: (error: Error) => {
      showError(`Erreur lors de la création: ${error.message}`);
    },
  });
}

/**
 * Hook pour mettre à jour un admin
 */
export function useUpdateAdmin() {
  const queryClient = useQueryClient();
  const { showSuccess, showError } = useNotifications();

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<AdminCreateInput> }) =>
      AdminService.updateAdmin(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.admins.all });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.admins.detail(variables.id) });
      showSuccess('Admin mis à jour avec succès!');
    },
    onError: (error: Error) => {
      showError(`Erreur lors de la mise à jour: ${error.message}`);
    },
  });
}

/**
 * Hook pour supprimer un admin
 */
export function useDeleteAdmin() {
  const queryClient = useQueryClient();
  const { showSuccess, showError } = useNotifications();

  return useMutation({
    mutationFn: (id: number) => AdminService.deleteAdmin(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.admins.all });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.admins.stats() });
      showSuccess('Admin supprimé avec succès!');
    },
    onError: (error: Error) => {
      showError(`Erreur lors de la suppression: ${error.message}`);
    },
  });
}

/**
 * Hook pour activer/désactiver un admin
 */
export function useToggleAdminStatus() {
  const queryClient = useQueryClient();
  const { showSuccess, showError } = useNotifications();

  return useMutation({
    mutationFn: (id: number) => AdminService.toggleAdminStatus(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.admins.all });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.admins.detail(id) });
      showSuccess('Statut modifié avec succès!');
    },
    onError: (error: Error) => {
      showError(`Erreur: ${error.message}`);
    },
  });
}

/**
 * Hook pour mettre à jour les permissions d'un admin
 */
export function useUpdateAdminPermissions() {
  const queryClient = useQueryClient();
  const { showSuccess, showError } = useNotifications();

  return useMutation({
    mutationFn: ({ id, permissions }: { id: number; permissions: string[] }) =>
      AdminService.updatePermissions(id, permissions),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.admins.detail(variables.id) });
      showSuccess('Permissions mises à jour avec succès!');
    },
    onError: (error: Error) => {
      showError(`Erreur: ${error.message}`);
    },
  });
}

// ============================================
// HOOKS - SYSTÈME
// ============================================

/**
 * Hook pour récupérer les statistiques globales
 */
export function useGlobalStats() {
  return useQuery({
    queryKey: QUERY_KEYS.system.stats(),
    queryFn: () => SystemService.getGlobalStats(),
    staleTime: 1000 * 60, // 1 minute
    refetchInterval: 1000 * 30, // Refetch toutes les 30 secondes
  });
}

/**
 * Hook pour récupérer les métriques système
 */
export function useSystemMetrics() {
  return useQuery({
    queryKey: QUERY_KEYS.system.metrics(),
    queryFn: () => SystemService.getSystemMetrics(),
    staleTime: 1000 * 30, // 30 secondes
    refetchInterval: 1000 * 10, // Refetch toutes les 10 secondes
  });
}

/**
 * Hook pour récupérer les logs système
 */
export function useSystemLogs(params?: {
  page?: number;
  limit?: number;
  level?: string;
  service?: string;
  startDate?: string;
  endDate?: string;
}) {
  return useQuery({
    queryKey: QUERY_KEYS.system.logs(params),
    queryFn: () => SystemService.getSystemLogs(params),
    staleTime: 1000 * 60, // 1 minute
  });
}

/**
 * Hook pour récupérer la santé du système
 */
export function useSystemHealth() {
  return useQuery({
    queryKey: QUERY_KEYS.system.health(),
    queryFn: () => SystemService.getSystemHealth(),
    staleTime: 1000 * 30, // 30 secondes
    refetchInterval: 1000 * 30, // Refetch toutes les 30 secondes
  });
}

/**
 * Hook pour récupérer les sauvegardes
 */
export function useBackups() {
  return useQuery({
    queryKey: QUERY_KEYS.system.backups(),
    queryFn: () => SystemService.getBackups(),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

/**
 * Hook pour créer une sauvegarde
 */
export function useCreateBackup() {
  const queryClient = useQueryClient();
  const { showSuccess, showError } = useNotifications();

  return useMutation({
    mutationFn: (type: 'full' | 'incremental' | 'database-only') =>
      SystemService.createBackup(type),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.system.backups() });
      showSuccess('Sauvegarde lancée avec succès!');
    },
    onError: (error: Error) => {
      showError(`Erreur lors de la sauvegarde: ${error.message}`);
    },
  });
}

// ============================================
// HOOKS - RAPPORTS
// ============================================

/**
 * Hook pour récupérer tous les rapports
 */
export function useReports(params?: {
  page?: number;
  limit?: number;
  type?: string;
  status?: string;
}) {
  return useQuery({
    queryKey: QUERY_KEYS.reports.list(params),
    queryFn: () => ReportService.getAllReports(params),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

/**
 * Hook pour générer un rapport
 */
export function useGenerateReport() {
  const queryClient = useQueryClient();
  const { showSuccess, showError } = useNotifications();

  return useMutation({
    mutationFn: (params: {
      type: string;
      schoolIds?: number[];
      startDate: string;
      endDate: string;
      format: 'pdf' | 'excel' | 'csv';
    }) => ReportService.generateReport(params),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.reports.all });
      showSuccess('Génération du rapport lancée!');
    },
    onError: (error: Error) => {
      showError(`Erreur lors de la génération: ${error.message}`);
    },
  });
}

/**
 * Hook pour télécharger un rapport
 */
export function useDownloadReport() {
  const { showError } = useNotifications();

  return useMutation({
    mutationFn: async (reportId: string) => {
      const blob = await ReportService.downloadReport(reportId);
      // Créer un lien de téléchargement temporaire
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `report-${reportId}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    },
    onError: (error: Error) => {
      showError(`Erreur lors du téléchargement: ${error.message}`);
    },
  });
}

// ============================================
// HOOKS - CONFIGURATION
// ============================================

/**
 * Hook pour récupérer la configuration globale
 */
export function useGlobalConfig() {
  return useQuery({
    queryKey: QUERY_KEYS.config.global(),
    queryFn: () => ConfigService.getGlobalConfig(),
    staleTime: 1000 * 60 * 10, // 10 minutes
  });
}

/**
 * Hook pour mettre à jour la configuration globale
 */
export function useUpdateGlobalConfig() {
  const queryClient = useQueryClient();
  const { showSuccess, showError } = useNotifications();

  return useMutation({
    mutationFn: (config: Record<string, unknown>) => ConfigService.updateGlobalConfig(config),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.config.global() });
      showSuccess('Configuration mise à jour avec succès!');
    },
    onError: (error: Error) => {
      showError(`Erreur lors de la mise à jour: ${error.message}`);
    },
  });
}

/**
 * Hook pour récupérer les templates de communication
 */
export function useCommunicationTemplates() {
  return useQuery({
    queryKey: QUERY_KEYS.config.templates(),
    queryFn: () => ConfigService.getCommunicationTemplates(),
    staleTime: 1000 * 60 * 10, // 10 minutes
  });
}

/**
 * Hook pour mettre à jour un template
 */
export function useUpdateTemplate() {
  const queryClient = useQueryClient();
  const { showSuccess, showError } = useNotifications();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: { name?: string; subject?: string; content?: string };
    }) => ConfigService.updateTemplate(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.config.templates() });
      showSuccess('Template mis à jour avec succès!');
    },
    onError: (error: Error) => {
      showError(`Erreur lors de la mise à jour: ${error.message}`);
    },
  });
}

// ============================================
// HOOKS - PROFIL & MOT DE PASSE
// ============================================

/**
 * Hook pour changer le mot de passe du SuperAdmin connecté.
 * Appelle ProfileService.changePassword() et gère les notifications.
 */
export function useChangePassword() {
  const { showSuccess, showError } = useNotifications();

  return useMutation({
    mutationFn: (data: ChangePasswordRequest) => ProfileService.changePassword(data),
    onSuccess: () => {
      showSuccess('Mot de passe mis à jour avec succès !');
    },
    onError: (error: Error) => {
      showError(`Erreur : ${error.message}`);
    },
  });
}

/**
 * Hook pour accorder un essai gratuit à une ou plusieurs écoles.
 * Appelle PromotionService.grantFreeTrial() et invalide le cache.
 */
export function useGrantFreeTrial() {
  const queryClient = useQueryClient();
  const { showSuccess, showError } = useNotifications();

  return useMutation({
    mutationFn: (data: PromotionEssaiGratuitRequest) => PromotionService.grantFreeTrial(data),
    onSuccess: () => {
      // Invalider caches liés aux abonnements et écoles
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.schools.all });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.promotions.all });
      showSuccess('Essai gratuit accordé avec succès !');
    },
    onError: (error: Error) => {
      showError(`Erreur : ${error.message}`);
    },
  });
}

// Export des types pour utilisation externe
export type { School, SchoolCreateInput, AdminUser, AdminCreateInput, GlobalStats, SystemLog, SystemMetrics };
