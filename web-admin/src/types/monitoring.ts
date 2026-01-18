/**
 * Types pour le monitoring système
 * TASK-19d: Migration Monitoring - Métriques Système Temps Réel
 */

// ============================================================================
// Interfaces pour les métriques système
// ============================================================================

export interface SystemMetrics {
  cpu: {
    usage: number;
    cores: number;
    temperature: number;
    status: "healthy" | "warning" | "critical";
  };
  memory: {
    used: number;
    total: number;
    percentage: number;
    status: "healthy" | "warning" | "critical";
  };
  storage: {
    used: number;
    total: number;
    percentage: number;
    status: "healthy" | "warning" | "critical";
  };
  network: {
    inbound: number;
    outbound: number;
    latency: number;
    status: "healthy" | "warning" | "critical";
  };
}

export interface ServiceStatus {
  id: string;
  name: string;
  status: "online" | "offline" | "degraded" | "down";
  uptime: number;
  responseTime: number;
  lastCheck: string;
  url?: string;
}

export interface SystemAlert {
  id: string;
  type: "error" | "warning" | "info";
  title: string;
  message: string;
  timestamp: string;
  resolved: boolean;
}

// ============================================================================
// Interfaces pour les logs système
// ============================================================================

export interface LogEntry {
  id: string;
  timestamp: string;
  level: "error" | "warning" | "info" | "debug";
  service: string;
  message: string;
  details?: string;
  userId?: string;
  ip?: string;
  userAgent?: string;
}

export interface LogStats {
  totalLogs: number;
  errorCount: number;
  warningCount: number;
  infoCount: number;
  debugCount: number;
  last24Hours: number;
}

export interface LogFilters {
  level?: "all" | "error" | "warning" | "info" | "debug";
  service?: string;
  dateFrom?: string;
  dateTo?: string;
  search?: string;
  limit?: number;
  offset?: number;
}

// ============================================================================
// Interfaces pour les performances
// ============================================================================

export interface PerformanceMetrics {
  timestamp: string;
  cpu: {
    usage: number;
    cores: number;
    temperature: number;
    processes: number;
  };
  memory: {
    used: number;
    total: number;
    percentage: number;
    available: number;
  };
  disk: {
    used: number;
    total: number;
    percentage: number;
    readSpeed: number;
    writeSpeed: number;
  };
  network: {
    inbound: number;
    outbound: number;
    latency: number;
    connections: number;
  };
  database: {
    connections: number;
    queryTime: number;
    slowQueries: number;
    cacheHitRate: number;
  };
  application: {
    activeUsers: number;
    responseTime: number;
    errorRate: number;
    throughput: number;
  };
}

export interface PerformanceAlert {
  id: string;
  type: "warning" | "error" | "info";
  title: string;
  message: string;
  timestamp: string;
  resolved: boolean;
}

// ============================================================================
// Interfaces pour les réponses API
// ============================================================================

export interface MonitoringMetricsResponse {
  success: boolean;
  data: SystemMetrics;
  timestamp: string;
}

export interface MonitoringServicesResponse {
  success: boolean;
  data: ServiceStatus[];
  timestamp: string;
}

export interface MonitoringAlertsResponse {
  success: boolean;
  data: SystemAlert[];
  total: number;
}

export interface MonitoringLogsResponse {
  success: boolean;
  data: LogEntry[];
  stats: LogStats;
  pagination: {
    total: number;
    limit: number;
    offset: number;
    hasMore: boolean;
  };
}

export interface MonitoringPerformanceResponse {
  success: boolean;
  data: PerformanceMetrics;
  alerts: PerformanceAlert[];
  timestamp: string;
}
