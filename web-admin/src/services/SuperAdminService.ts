/**
 * 🔴 SUPERADMIN SERVICE
 * Service centralisé pour toutes les opérations SuperAdmin
 * Remplace les mock data par de vraies API calls
 */

import axios, { type AxiosResponse } from 'axios';

// Configuration de l'API - Utilise le chemin relatif pour passer par le proxy Vite en dev
const API_BASE_URL = import.meta.env.VITE_GATEWAY_URL || import.meta.env.VITE_API_URL || '';
const SUPERADMIN_API_URL = `${API_BASE_URL}/api/auth/superadmin`;

// ============================================
// TYPES & INTERFACES
// ============================================

export interface School {
  id: number;
  name: string;
  code: string;
  address: string;
  city: string;
  country: string;
  phone: string;
  email: string;
  status: 'active' | 'inactive' | 'suspended';
  subscription: 'basic' | 'premium' | 'enterprise';
  subscriptionEndDate: string;
  totalStudents: number;
  totalTeachers: number;
  totalClasses: number;
  createdAt: string;
  updatedAt?: string;
}

export interface SchoolCreateInput {
  name: string;
  code: string;
  address: string;
  city: string;
  country: string;
  phone: string;
  email: string;
  subscription: 'basic' | 'premium' | 'enterprise';
  subscriptionEndDate: string;
}

export interface AdminUser {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: number;
  schoolId?: number;
  schoolName?: string;
  status: 'active' | 'inactive' | 'pending';
  createdAt: string;
  lastLogin?: string;
  permissions: string[];
}

export interface AdminCreateInput {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: number;
  schoolId?: number;
  permissions: string[];
  sendWelcomeEmail?: boolean;
}

export interface GlobalStats {
  totalSchools: number;
  activeSchools: number;
  totalUsers: number;
  totalStudents: number;
  systemHealth: 'healthy' | 'warning' | 'critical';
  monthlyRevenue: number;
  storageUsage: number;
  apiResponseTime: number;
  activeConnections: number;
  dailyTransactions: number;
}

export interface SystemLog {
  id: string;
  timestamp: string;
  level: 'info' | 'warning' | 'error' | 'critical';
  service: string;
  message: string;
  userId?: number;
  schoolId?: number;
  details?: Record<string, any>;
}

export interface SystemMetrics {
  cpu: number;
  memory: number;
  disk: number;
  network: {
    incoming: number;
    outgoing: number;
  };
  activeServices: number;
  totalServices: number;
}

// ============================================
// AXIOS CLIENT CONFIGURATION
// ============================================

const superAdminClient = axios.create({
  baseURL: SUPERADMIN_API_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercepteur pour ajouter le token
superAdminClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Intercepteur pour gérer les erreurs
superAdminClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Token expiré - rediriger vers login
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ============================================
// ÉCOLE (SCHOOL) OPERATIONS
// ============================================

export const SchoolService = {
  /**
   * Récupère toutes les écoles
   */
  async getAllSchools(params?: {
    page?: number;
    limit?: number;
    search?: string;
    status?: string;
    subscription?: string;
  }): Promise<{ schools: School[]; total: number; page: number; totalPages: number }> {
    const response: AxiosResponse = await superAdminClient.get('/schools', { params });
    return response.data;
  },

  /**
   * Récupère une école par ID
   */
  async getSchoolById(id: number): Promise<School> {
    const response: AxiosResponse = await superAdminClient.get(`/schools/${id}`);
    return response.data;
  },

  /**
   * Crée une nouvelle école
   */
  async createSchool(data: SchoolCreateInput): Promise<School> {
    const response: AxiosResponse = await superAdminClient.post('/schools', data);
    return response.data;
  },

  /**
   * Met à jour une école
   */
  async updateSchool(id: number, data: Partial<SchoolCreateInput>): Promise<School> {
    const response: AxiosResponse = await superAdminClient.put(`/schools/${id}`, data);
    return response.data;
  },

  /**
   * Supprime une école
   */
  async deleteSchool(id: number): Promise<void> {
    await superAdminClient.delete(`/schools/${id}`);
  },

  /**
   * Archive une école
   */
  async archiveSchool(id: number): Promise<School> {
    const response: AxiosResponse = await superAdminClient.post(`/schools/${id}/archive`);
    return response.data;
  },

  /**
   * Statistiques des écoles
   */
  async getSchoolStats(): Promise<{
    totalSchools: number;
    activeSchools: number;
    inactiveSchools: number;
    suspendedSchools: number;
    bySubscription: Record<string, number>;
    byCountry: Record<string, number>;
    growthRate: number;
  }> {
    const response: AxiosResponse = await superAdminClient.get('/schools/statistics');
    return response.data;
  },
};

// ============================================
// ADMIN OPERATIONS
// ============================================

export const AdminService = {
  /**
   * Récupère tous les admins
   */
  async getAllAdmins(params?: {
    page?: number;
    limit?: number;
    search?: string;
    role?: number;
    status?: string;
    schoolId?: number;
  }): Promise<{ admins: AdminUser[]; total: number; page: number; totalPages: number }> {
    const response: AxiosResponse = await superAdminClient.get('/admins', { params });
    return response.data;
  },

  /**
   * Récupère un admin par ID
   */
  async getAdminById(id: number): Promise<AdminUser> {
    const response: AxiosResponse = await superAdminClient.get(`/admins/${id}`);
    return response.data;
  },

  /**
   * Crée un nouvel admin
   */
  async createAdmin(data: AdminCreateInput): Promise<AdminUser> {
    const response: AxiosResponse = await superAdminClient.post('/admins', data);
    return response.data;
  },

  /**
   * Met à jour un admin
   */
  async updateAdmin(id: number, data: Partial<AdminCreateInput>): Promise<AdminUser> {
    const response: AxiosResponse = await superAdminClient.put(`/admins/${id}`, data);
    return response.data;
  },

  /**
   * Supprime un admin
   */
  async deleteAdmin(id: number): Promise<void> {
    await superAdminClient.delete(`/admins/${id}`);
  },

  /**
   * Active/Désactive un admin
   */
  async toggleAdminStatus(id: number): Promise<AdminUser> {
    const response: AxiosResponse = await superAdminClient.post(`/admins/${id}/toggle-status`);
    return response.data;
  },

  /**
   * Met à jour les permissions d'un admin
   */
  async updatePermissions(id: number, permissions: string[]): Promise<AdminUser> {
    const response: AxiosResponse = await superAdminClient.put(`/admins/${id}/permissions`, {
      permissions,
    });
    return response.data;
  },

  /**
   * Statistiques des admins
   */
  async getAdminStats(): Promise<{
    totalAdmins: number;
    activeAdmins: number;
    inactiveAdmins: number;
    pendingAdmins: number;
    byRole: Record<number, number>;
  }> {
    const response: AxiosResponse = await superAdminClient.get('/admins/statistics');
    return response.data;
  },
};

// ============================================
// SYSTÈME (SYSTEM) OPERATIONS
// ============================================

export const SystemService = {
  /**
   * Récupère les statistiques globales
   */
  async getGlobalStats(): Promise<GlobalStats> {
    const response: AxiosResponse = await superAdminClient.get('/system/stats');
    return response.data;
  },

  /**
   * Récupère les métriques système
   */
  async getSystemMetrics(): Promise<SystemMetrics> {
    const response: AxiosResponse = await superAdminClient.get('/system/metrics');
    return response.data;
  },

  /**
   * Récupère les logs système
   */
  async getSystemLogs(params?: {
    page?: number;
    limit?: number;
    level?: string;
    service?: string;
    startDate?: string;
    endDate?: string;
  }): Promise<{ logs: SystemLog[]; total: number; page: number; totalPages: number }> {
    const response: AxiosResponse = await superAdminClient.get('/system/logs', { params });
    return response.data;
  },

  /**
   * Récupère la santé du système
   */
  async getSystemHealth(): Promise<{
    status: 'healthy' | 'warning' | 'critical';
    services: Array<{
      name: string;
      status: 'up' | 'down' | 'degraded';
      responseTime: number;
      lastCheck: string;
    }>;
    uptime: number;
    lastIncident?: string;
  }> {
    const response: AxiosResponse = await superAdminClient.get('/system/health');
    return response.data;
  },

  /**
   * Crée une sauvegarde
   */
  async createBackup(type: 'full' | 'incremental' | 'database-only'): Promise<{
    id: string;
    status: string;
    message: string;
  }> {
    const response: AxiosResponse = await superAdminClient.post('/system/backups', { type });
    return response.data;
  },

  /**
   * Récupère la liste des sauvegardes
   */
  async getBackups(): Promise<
    Array<{
      id: string;
      type: string;
      size: number;
      createdAt: string;
      status: 'completed' | 'in-progress' | 'failed';
    }>
  > {
    const response: AxiosResponse = await superAdminClient.get('/system/backups');
    return response.data;
  },
};

// ============================================
// RAPPORTS (REPORTS) OPERATIONS
// ============================================

export const ReportService = {
  /**
   * Génère un rapport consolidé
   */
  async generateReport(params: {
    type: string;
    schoolIds?: number[];
    startDate: string;
    endDate: string;
    format: 'pdf' | 'excel' | 'csv';
  }): Promise<{
    id: string;
    status: string;
    downloadUrl?: string;
  }> {
    const response: AxiosResponse = await superAdminClient.post('/reports/generate', params);
    return response.data;
  },

  /**
   * Récupère tous les rapports
   */
  async getAllReports(params?: {
    page?: number;
    limit?: number;
    type?: string;
    status?: string;
  }): Promise<{
    reports: Array<{
      id: string;
      name: string;
      type: string;
      status: 'ready' | 'generating' | 'failed';
      createdAt: string;
      downloadUrl?: string;
    }>;
    total: number;
  }> {
    const response: AxiosResponse = await superAdminClient.get('/reports', { params });
    return response.data;
  },

  /**
   * Télécharge un rapport
   */
  async downloadReport(reportId: string): Promise<Blob> {
    const response: AxiosResponse = await superAdminClient.get(`/reports/${reportId}/download`, {
      responseType: 'blob',
    });
    return response.data;
  },
};

// ============================================
// CONFIGURATION OPERATIONS
// ============================================

export const ConfigService = {
  /**
   * Récupère la configuration globale
   */
  async getGlobalConfig(): Promise<Record<string, any>> {
    const response: AxiosResponse = await superAdminClient.get('/config');
    return response.data;
  },

  /**
   * Met à jour la configuration globale
   */
  async updateGlobalConfig(config: Record<string, any>): Promise<Record<string, any>> {
    const response: AxiosResponse = await superAdminClient.put('/config', config);
    return response.data;
  },

  /**
   * Récupère les templates de communication
   */
  async getCommunicationTemplates(): Promise<
    Array<{
      id: string;
      name: string;
      type: 'email' | 'sms' | 'notification';
      subject?: string;
      content: string;
      variables: string[];
    }>
  > {
    const response: AxiosResponse = await superAdminClient.get('/config/templates');
    return response.data;
  },

  /**
   * Met à jour un template
   */
  async updateTemplate(
    id: string,
    data: {
      name?: string;
      subject?: string;
      content?: string;
    }
  ): Promise<any> {
    const response: AxiosResponse = await superAdminClient.put(`/config/templates/${id}`, data);
    return response.data;
  },
};

// Export par défaut du service complet
export default {
  School: SchoolService,
  Admin: AdminService,
  System: SystemService,
  Report: ReportService,
  Config: ConfigService,
};
