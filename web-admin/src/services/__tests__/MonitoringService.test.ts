import { describe, it, expect, vi, beforeEach } from 'vitest';

const { mockGet, mockCreate } = vi.hoisted(() => {
  const get = vi.fn();
  const interceptors = {
    request: { use: vi.fn(), eject: vi.fn() },
    response: { use: vi.fn(), eject: vi.fn() }
  };
  const instance = {
    get,
    interceptors,
    defaults: { headers: { common: {} } }
  };
  
  return {
    mockGet: get,
    mockCreate: vi.fn(() => instance)
  };
});

vi.mock('axios', () => {
  return {
    default: {
      create: mockCreate
    },
    create: mockCreate
  };
});

import MonitoringService from '../MonitoringService';

describe('MonitoringService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('getMetrics', () => {
    it('correctement mappe cpu_usage_percent vers cpu.usage', async () => {
      const mockData = {
        system: {
          cpu_usage_percent: 45.5,
          memory_usage_mb: 100,
          threads: 8
        }
      };

      mockGet.mockResolvedValueOnce({ data: mockData });

      const metrics = await MonitoringService.getMetrics();
      
      expect(metrics.cpu.usage).toBe(45.5);
      expect(metrics.cpu.cores).toBe(8);
      expect(metrics.memory.used).toBe(100 * 1024 * 1024);
    });

    it('lance une erreur en cas d\'échec API', async () => {
      // On mocke console.error pour ne pas polluer la sortie du test
      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

      mockGet.mockRejectedValueOnce(new Error('API Error'));

      // Le service throw une nouvelle erreur, on doit l'attraper
      await expect(MonitoringService.getMetrics()).rejects.toThrow("Impossible de récupérer les métriques système.");

      consoleSpy.mockRestore();
    });
  });

  describe('getLogs', () => {
    it('parse correctement le tableau de logs', async () => {
      // Le backend retourne un TABLEAU de chaînes, pas une seule chaîne
      const mockLogsArray = [
        "2026-01-16 22:15:57,733 - reporting-service - INFO - Test message"
      ];
      
      mockGet.mockResolvedValueOnce({ 
        data: { 
          logs: mockLogsArray,
          stats: { totalLogs: 1, errorCount: 0, warningCount: 0, infoCount: 1, debugCount: 0, last24Hours: 0 }
        } 
      });

      const result = await MonitoringService.getLogs({});
      
      expect(result.logs).toHaveLength(1);
      const log = result.logs[0];

      // Vérification des champs parsés
      expect(log.timestamp).toBe("2026-01-16T22:15:57.733");
      expect(log.service).toBe("reporting-service");
      expect(log.level).toBe("info");
      expect(log.message).toBe("Test message");
    });
  });
});
