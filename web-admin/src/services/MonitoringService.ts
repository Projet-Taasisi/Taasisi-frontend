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

// Utiliser une chaîne vide pour que les requêtes soient relatives à l'origine actuelle (bypass CORS via proxy Vite)
// Si une URL est définie dans .env, elle sera utilisée (utile pour la prod)
const API_BASE_URL = import.meta.env.VITE_GATEWAY_URL || import.meta.env.VITE_API_URL || "";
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
   * Adaptation au format réel du backend : { system: { cpu_usage_percent, memory_usage_mb, ... } }
   */
  static async getMetrics(): Promise<SystemMetrics> {
    try {
      const response: AxiosResponse<{ system?: Record<string, unknown>; business?: Record<string, unknown> }> = await monitoringApiClient.get("/metrics");
      const data = response.data;
      const system = data.system || {};
      
      return {
        cpu: {
          usage: (system.cpu_usage_percent as number) || 0,
          cores: (system.threads as number) || 0,
          temperature: 0, // Non fourni par l'API pour l'instant
          status: ((system.cpu_usage_percent as number) > 80) ? "critical" : ((system.cpu_usage_percent as number) > 60) ? "warning" : "healthy"
        },
        memory: {
          used: ((system.memory_usage_mb as number) || 0) * 1024 * 1024,
          total: ((system.memory_total_mb as number) || 0) * 1024 * 1024,
          percentage: (system.memory_usage_percent as number) || 0,
          status: ((system.memory_usage_percent as number) > 85) ? "critical" : ((system.memory_usage_percent as number) > 70) ? "warning" : "healthy"
        },
        storage: {
          used: 0,
          total: 0,
          percentage: 0,
          status: "healthy"
        },
        network: {
          inbound: (system.network_in_mbps as number) || ((system.network_inbound_bytes as number) ? (system.network_inbound_bytes as number) / (1024 * 1024) : 0),
          outbound: (system.network_out_mbps as number) || ((system.network_outbound_bytes as number) ? (system.network_outbound_bytes as number) / (1024 * 1024) : 0),
          latency: (system.latency_avg_ms as number) || 0,
          status: "healthy"
        }
      };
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
      const response: AxiosResponse<{ services: ServiceStatus[] }> = await monitoringApiClient.get("/services");
      return (response.data.services || []).map(s => ({
        ...s,
        uptime: s.uptime || 100, // Valeur par défaut si non fournie
        responseTime: s.responseTime || 0,
        lastCheck: s.lastCheck || new Date().toISOString()
      }));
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
      const response: AxiosResponse<SystemAlert[] | { alerts: SystemAlert[] }> = await monitoringApiClient.get("/alerts");
      const data = response.data;
      return Array.isArray(data) ? data : data.alerts || [];
    } catch (error) {
      console.error("Erreur récupération alertes:", error);
      return []; // Retourner vide au lieu de planter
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
   * Le backend renvoie un tableau de chaînes : ["2026-01-16 22:15:57 - service - LEVEL - message"]
   */
  static async getLogs(filters?: LogFilters): Promise<{ logs: LogEntry[]; stats: LogStats }> {
    try {
      const params: Record<string, string | number | undefined> = {};
      if (filters?.level && filters.level !== 'all') params.level = filters.level;
      if (filters?.service && filters.service !== 'all') params.service = filters.service;
      
      const response: AxiosResponse<{ logs: string[]; stats?: LogStats }> = await monitoringApiClient.get("/logs", { params });
      const rawLogs: string[] = response.data.logs || [];
      
      // Parsing des logs bruts en objets LogEntry
      const parsedLogs: LogEntry[] = rawLogs.map((line, index) => {
        try {
          // Format type: "2026-01-16 22:15:57,733 - service-name - LEVEL - message"
          const parts = line.split(' - ');
          if (parts.length >= 4) {
            // Normalisation de la date: remplacer l'espace par T et la virgule par un point
            const rawDate = parts[0].replace(' ', 'T').replace(',', '.');
            return {
              id: `log-${index}`,
              timestamp: rawDate,
              service: parts[1],
              level: parts[2].toLowerCase() as any,
              message: parts.slice(3).join(' - ')
            };
          }
          return {
            id: `log-${index}`,
            timestamp: new Date().toISOString(),
            service: "System",
            level: "info",
            message: line
          };
        } catch {
          return { id: `log-${index}`, timestamp: "", service: "Unknown", level: "info", message: line };
        }
      });

      return {
        logs: parsedLogs,
        stats: response.data.stats || {
          totalLogs: parsedLogs.length,
          errorCount: parsedLogs.filter(l => l.level === 'error').length,
          warningCount: parsedLogs.filter(l => l.level === 'warning').length,
          infoCount: parsedLogs.filter(l => l.level === 'info').length,
          debugCount: parsedLogs.filter(l => l.level === 'debug').length,
          last24Hours: parsedLogs.length
        },
      };
    } catch (error) {
      console.error("Erreur récupération logs:", error);
      return { logs: [], stats: { totalLogs: 0, errorCount: 0, warningCount: 0, infoCount: 0, debugCount: 0, last24Hours: 0 } };
    }
  }

  /**
   * Récupère les métriques de performance
   * Aggrège les données de /metrics et /performance pour fournir un objet complet
   */
  static async getPerformance(): Promise<{ metrics: PerformanceMetrics; alerts: PerformanceAlert[] }> {
    try {
      // Appel parallèle des différents endpoints pour maximiser les données réelles
      const [perfRes, metricsRes, alertsRes]: [
        AxiosResponse<{ throughput?: Record<string, unknown>; errors?: Record<string, unknown>; latency?: Record<string, unknown>; timestamp?: string }>,
        AxiosResponse<{ system?: Record<string, unknown>; business?: Record<string, unknown>; cache?: Record<string, unknown>; database?: Record<string, unknown> }>,
        AxiosResponse<{ alerts: PerformanceAlert[] } | PerformanceAlert[]>
      ] = await Promise.all([
        monitoringApiClient.get("/performance"),
        monitoringApiClient.get("/metrics"),
        monitoringApiClient.get("/alerts")
      ]);

      // Combine data from different endpoints into a single object for mapping
      const combinedData = {
        performance: perfRes.data,
        system: metricsRes.data.system,
        business: metricsRes.data.business,
        cache: metricsRes.data.cache,
        database: metricsRes.data.database,
        timestamp: (perfRes.data as any).timestamp || new Date().toISOString()
      };
      
      const metrics = this.mapUnifiedToPerformance(combinedData);

      // Récupération des alertes (format tableau ou objet { alerts: [] })
      const rawAlerts = alertsRes.data;
      const alerts = Array.isArray(rawAlerts) ? rawAlerts : (rawAlerts as any).alerts || [];

      return {
        metrics,
        alerts: alerts.map((a: any) => ({
          id: a.id || Math.random().toString(36),
          type: a.type || 'info',
          title: a.title || 'Alerte Système',
          message: a.message || '',
          timestamp: a.timestamp || new Date().toISOString(),
          resolved: a.resolved || false
        })),
      };
    } catch (error) {
      console.error("Erreur récupération performance:", error);
      throw new Error("Impossible de récupérer les métriques de performance.");
    }
  }

  /**
   * Mappe les données brutes de get_unified_metrics vers l'interface PerformanceMetrics
   */
  static mapUnifiedToPerformance(data: any): PerformanceMetrics {
    const system = data.system || {};
    const business = data.business || {};
    const database = data.database || {};
    const cache = data.cache || {};
    const perf = data.performance || {};

    return {
      timestamp: data.timestamp || new Date().toISOString(),
      cpu: {
        usage: (system as any).cpu_usage_percent || (system as any).cpu_usage || 0,
        cores: (system as any).threads || (system as any).cores || 0,
        temperature: (system as any).temperature || 0,
        processes: (system as any).processes || 0
      },
      memory: {
        used: (system as any).memory_usage_mb || (system as any).memory_used || 0,
        total: (system as any).memory_total_mb || 0,
        percentage: (system as any).memory_usage_percent || 0,
        available: (system as any).memory_free_mb || 0
      },
      disk: {
        used: (system as any).disk_usage_gb || 0,
        total: (system as any).disk_total_gb || 0,
        percentage: (system as any).disk_usage_percent || 0,
        readSpeed: (system as any).disk_read_mb || 0,
        writeSpeed: (system as any).disk_write_mb || 0
      },
      network: {
        inbound: (system as any).network_in_mbps || ((system as any).network_inbound_bytes ? (system as any).network_inbound_bytes / (1024 * 1024) : 0),
        outbound: (system as any).network_out_mbps || ((system as any).network_outbound_bytes ? (system as any).network_outbound_bytes / (1024 * 1024) : 0),
        latency: (system as any).latency_avg_ms || (system as any).latency || (system as any).avg_latency || 0,
        connections: (system as any).active_connections || (business as any).active_connections || 0
      },
      database: {
        connections: database.connections || (system as any).db_connections || 0,
        queryTime: database.query_time_avg || (system as any).db_query_time || 0,
        slowQueries: (system as any).db_slow_queries || 0,
        cacheHitRate: database.cache_hit_rate || (cache as any).hit_rate || (cache as any).cache_hit_rate || 0
      },
      application: {
        activeUsers: (business as any).active_users || (business as any).connected_users || 0,
        responseTime: typeof (system as any).latency_avg_ms === 'number' ? (system as any).latency_avg_ms : 
                     typeof (perf as any).latency_avg === 'number' ? (perf as any).latency_avg :
                     typeof (data as any).latency?.average === 'number' ? (data as any).latency?.average : 0,
        errorRate: typeof (perf as any).error_rate === 'number' ? (perf as any).error_rate : 
                  typeof (data as any).errors?.rate_percentage === 'number' ? (data as any).errors?.rate_percentage : 0,
        throughput: typeof (perf as any).throughput === 'number' ? (perf as any).throughput :
                   typeof (data as any).throughput?.requests_per_second === 'number' ? (data as any).throughput?.requests_per_second : 
                   typeof (data as any).throughput?.req_per_sec === 'number' ? (data as any).throughput?.req_per_sec : 0
      }
    };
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
      const response: AxiosResponse<{
        connectedUsers?: number;
        uptime?: number;
        securityIncidents?: number;
        avgResponseTime?: number;
        system?: { uptime?: number; latency?: number };
        business?: { connected_users?: number; incidents?: number };
      }> = await monitoringApiClient.get("/stats");
      const data = response.data;
      
      return {
        connectedUsers: data.connectedUsers || data.business?.connected_users || 0,
        uptime: data.uptime || data.system?.uptime || 99.9,
        securityIncidents: data.securityIncidents || data.business?.incidents || 0,
        avgResponseTime: data.avgResponseTime || data.system?.latency || 0,
      };
    } catch (error) {
      console.error("Erreur récupération stats globales:", error);
      throw new Error("Impossible de récupérer les statistiques globales.");
    }
  }

  /**
   * Établit une connexion WebSocket pour le monitoring en temps réel
   */
  static connectLive(onMessage: (data: Record<string, unknown>) => void): WebSocket {
    const wsProtocol = window.location.protocol === "https:" ? "wss:" : "ws:";
    // Enlever le port s'il existe dans l'URL de base pour reconstruire l'URL WS
    const wsHost = API_BASE_URL.replace(/^https?:\/\//, "") || window.location.host;
    const wsUrl = `${wsProtocol}//${wsHost}/api/monitoring/live`;
    
    console.log(`Initialisation de la connexion WebSocket monitoring : ${wsUrl}`);
    const socket = new WebSocket(wsUrl);
    
    socket.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        onMessage(data);
      } catch (error) {
        console.error("Erreur parsing message WebSocket:", error);
      }
    };
    
    socket.onerror = (error) => {
      console.error("Erreur WebSocket monitoring:", error);
    };
    
    socket.onclose = () => {
      console.log("Connexion WebSocket monitoring fermée");
    };
    
    return socket;
  }

  /**
   * Établit une connexion WebSocket pour les logs en temps réel
   */
  static connectLogsLive(onLog: (log: LogEntry) => void): WebSocket {
    const wsProtocol = window.location.protocol === "https:" ? "wss:" : "ws:";
    const wsHost = API_BASE_URL.replace(/^https?:\/\//, "") || window.location.host;
    const wsUrl = `${wsProtocol}//${wsHost}/api/monitoring/logs/live`;
    
    console.log(`Initialisation WebSocket Logs : ${wsUrl}`);
    const socket = new WebSocket(wsUrl);
    
    socket.onmessage = (event) => {
      try {
        const log = JSON.parse(event.data) as LogEntry;
        onLog(log);
      } catch (error) {
        console.error("Erreur parsing log WebSocket:", error);
      }
    };
    
    socket.onerror = (error) => {
      console.error("Erreur WebSocket Logs:", error);
    };

    socket.onclose = () => {
      console.log("Connexion WebSocket Logs fermée");
    };
    
    return socket;
  }
}

export default MonitoringService;
