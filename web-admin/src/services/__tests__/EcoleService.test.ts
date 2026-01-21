/**
 * Tests unitaires pour EcoleService
 * 
 * Teste :
 * - ImpersonationService
 */

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

// Mock localStorage
const mockLocalStorage = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: vi.fn((key: string): string | null => store[key] ?? null),
    setItem: vi.fn((key: string, value: string) => { store[key] = value; }),
    removeItem: vi.fn((key: string) => { delete store[key]; }),
    clear: vi.fn(() => { store = {}; }),
    reset: () => { store = {}; },
  };
})();

Object.defineProperty(window, 'localStorage', { value: mockLocalStorage as unknown as Storage });

// Mock sessionStorage
const mockSessionStorage = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: vi.fn((key: string): string | null => store[key] ?? null),
    setItem: vi.fn((key: string, value: string) => { store[key] = value; }),
    removeItem: vi.fn((key: string) => { delete store[key]; }),
    clear: vi.fn(() => { store = {}; }),
    reset: () => { store = {}; },
  };
})();

Object.defineProperty(window, 'sessionStorage', { value: mockSessionStorage as unknown as Storage });

describe('ImpersonationService', () => {
  beforeEach(() => {
    mockLocalStorage.reset();
    mockSessionStorage.reset();
    vi.clearAllMocks();
  });

  afterEach(() => {
    mockLocalStorage.reset();
    mockSessionStorage.reset();
    vi.resetModules();
  });

  describe('getState', () => {
    it('retourne null si pas de session active', async () => {
      mockSessionStorage.getItem.mockReturnValue(null);
      const { ImpersonationService } = await import('../EcoleService');
      
      const state = ImpersonationService.getState();
      expect(state).toBeNull();
    });

    it('retourne l\'état stocké si session active', async () => {
      const mockState = {
        ecole_id: 1,
        ecole_nom: 'Test École',
        start_time: Date.now(),
        duration_minutes: 60,
      };
      mockSessionStorage.getItem.mockReturnValue(JSON.stringify(mockState));
      
      const { ImpersonationService } = await import('../EcoleService');
      const state = ImpersonationService.getState();
      
      expect(state).toEqual(mockState);
    });
  });

  describe('isActive', () => {
    it('retourne false si pas de session', async () => {
      mockSessionStorage.getItem.mockReturnValue(null);
      const { ImpersonationService } = await import('../EcoleService');
      
      expect(ImpersonationService.isActive()).toBe(false);
    });
  });

  describe('getRemainingTime', () => {
    it('retourne 0 si pas de session', async () => {
      mockSessionStorage.getItem.mockReturnValue(null);
      const { ImpersonationService } = await import('../EcoleService');
      
      expect(ImpersonationService.getRemainingTime()).toBe(0);
    });

    it('calcule correctement le temps restant', async () => {
      const now = Date.now();
      const mockState = {
        isImpersonating: true,
        ecoleNom: 'Test École',
        expiresAt: new Date(now + 30 * 60 * 1000).toISOString(), // Expire dans 30 min
      };
      mockSessionStorage.getItem.mockReturnValue(JSON.stringify(mockState));
      
      const { ImpersonationService } = await import('../EcoleService');
      const remaining = ImpersonationService.getRemainingTime();
      
      // ~30 minutes restantes = 1800 secondes
      expect(remaining).toBeGreaterThan(1700);
      expect(remaining).toBeLessThan(1900);
    });

    it('retourne 0 si session expirée', async () => {
      const now = Date.now();
      const mockState = {
        isImpersonating: true,
        ecoleNom: 'Test École',
        expiresAt: new Date(now - 60 * 1000).toISOString(), // Expiré il y a 1 min
      };
      mockSessionStorage.getItem.mockReturnValue(JSON.stringify(mockState));
      
      const { ImpersonationService } = await import('../EcoleService');
      expect(ImpersonationService.getRemainingTime()).toBe(0);
    });
  });
});
