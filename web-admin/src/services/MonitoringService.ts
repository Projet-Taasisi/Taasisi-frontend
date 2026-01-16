/**
 * Service de Monitoring Système
 * TASK-19d: Migration Monitoring - Métriques Système Temps Réel
 * 
 * Ce service gère les appels API pour le monitoring système,
 * les logs, et les métriques de performance.
 */

import axios, { type AxiosResponse } from "axios";
import type {
  SystemMetrics,
  ServiceStatus,
  SystemAlert,
  LogEntry,
  LogStats,
  LogFilters,
  PerformanceMetrics,
  PerformanceAlert,
} from "../types/monitoring";

// ============================================================================
// Configuration
// ============================================================================

const API_BASE_URL = import.meta.env.VITE_GATEWAY_URL || import.meta.env.VITE_API_URL || "http://localhost:8000";
const MONITORING_API_URL = `${API_BASE_URL}/api/monitoring`;

// Clés de stockage
const STORAGE_KEYS = {
  ACCESS_TOKEN: "access_token",
  TENANT_ID: "tenant_id",
} as const;

// ============================================================================
// Client Axios pour le Monitoring
// ============================================================================

const monitoringApiClient = axios.create({
  baseURL: MONITORING_API_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Intercepteur pour ajouter le token aux requêtes
monitoringApiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  const tenantId = localStorage.getItem(STORAGE_KEYS.TENANT_ID);
  if (tenantId) {
    config.headers["X-Tenant-ID"] = tenantId;
  }

  return config;
});

// ============================================================================
// Service de Monitoring
// ============================================================================

export class MonitoringService {
  /**
   * Récupère les métriques système (CPU, Mémoire, Stockage, Réseau)
   */
  static async getMetrics(): Promise<SystemMetrics> {
    try {
      const response: AxiosResponse<{ data: SystemMetrics }> = await monitoringApiClient.get("/metrics");
      return response.data.data;
    } catch (error) {
      console.error("Erreur récupération métriques:", error);
      throw new Error("Impossible de récupérer les métriques système.");
    }
  }

  /**
   * Récupère le statut des services
   */
  static async getServices(): Promise<ServiceStatus[]> {
    try {
      const response: AxiosResponse<{ data: ServiceStatus[] }> = await monitoringApiClient.get("/services");
      return response.data.data;
    } catch (error) {
      console.error("Erreur récupération services:", error);
      throw new Error("Impossible de récupérer le statut des services.");
    }
  }

  /**
   * Récupère les alertes système
   */
  static async getAlerts(): Promise<SystemAlert[]> {
    try {
      const response: AxiosResponse<{ data: SystemAlert[] }> = await monitoringApiClient.get("/alerts");
      return response.data.data;
    } catch (error) {
      console.error("Erreur récupération alertes:", error);
      throw new Error("Impossible de récupérer les alertes système.");
    }
  }

  /**
   * Résout une alerte
   */
  static async resolveAlert(alertId: string): Promise<void> {
    try {
      await monitoringApiClient.post(`/alerts/${alertId}/resolve`);
    } catch (error) {
      console.error("Erreur résolution alerte:", error);
      throw new Error("Impossible de résoudre l'alerte.");
    }
  }

  /**
   * Récupère les logs système avec filtres
   */
  static async getLogs(filters?: LogFilters): Promise<{ logs: LogEntry[]; stats: LogStats }> {
    try {
      const params: Record<string, string | number | undefined> = {};
      
      if (filters?.level && filters.level !== 'all') {
        params.level = filters.level;
      }
      if (filters?.service && filters.service !== 'all') {
        params.service = filters.service;
      }
      if (filters?.dateFrom) {
        params.date_from = filters.dateFrom;
      }
      if (filters?.dateTo) {
        params.date_to = filters.dateTo;
      }
      if (filters?.search) {
        params.search = filters.search;
      }
      if (filters?.limit) {
        params.limit = filters.limit;
      }
      if (filters?.offset) {
        params.offset = filters.offset;
      }

      const response: AxiosResponse<{ data: LogEntry[]; stats: LogStats }> = await monitoringApiClient.get("/logs", { params });
      return {
        logs: response.data.data,
        stats: response.data.stats,
      };
    } catch (error) {
      console.error("Erreur récupération logs:", error);
      throw new Error("Impossible de récupérer les logs système.");
    }
  }

  /**
   * Récupère les métriques de performance
   */
  static async getPerformance(): Promise<{ metrics: PerformanceMetrics; alerts: PerformanceAlert[] }> {
    try {
      const response: AxiosResponse<{ data: PerformanceMetrics; alerts: PerformanceAlert[] }> = await monitoringApiClient.get("/performance");
      return {
        metrics: response.data.data,
        alerts: response.data.alerts,
      };
    } catch (error) {
      console.error("Erreur récupération performance:", error);
      throw new Error("Impossible de récupérer les métriques de performance.");
    }
  }

  /**
   * Récupère les statistiques globales du monitoring
   */
  static async getGlobalStats(): Promise<{
    connectedUsers: number;
    uptime: number;
    securityIncidents: number;
    avgResponseTime: number;
  }> {
    try {
      const response: AxiosResponse<{ data: {
        connectedUsers: number;
        uptime: number;
        securityIncidents: number;
        avgResponseTime: number;
      } }> = await monitoringApiClient.get("/stats");
      return response.data.data;
    } catch (error) {
      console.error("Erreur récupération stats globales:", error);
      throw new Error("Impossible de récupérer les statistiques globales.");
    }
  }
}

export default MonitoringService;
