import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { AuthService } from '../AuthService';
import { UserRole } from '../../types/auth';
import type { UserRoleType } from '../../types/auth';

// Mock localStorage
const mockLocalStorage = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: vi.fn((key: string): any => store[key] ?? null),
    setItem: vi.fn((key: string, value: string) => { store[key] = value; }),
    removeItem: vi.fn((key: string) => { delete store[key]; }),
    clear: vi.fn(() => { store = {}; }),
    reset: () => { store = {}; },
  };
})();

Object.defineProperty(window, 'localStorage', { value: mockLocalStorage as unknown as Storage });

describe('AuthService', () => {
  beforeEach(() => {
    mockLocalStorage.reset();
    vi.clearAllMocks();
  });

  afterEach(() => {
    mockLocalStorage.reset();
  });

  describe('isAuthenticated', () => {
    it('returns false when no token exists', () => {
      expect(AuthService.isAuthenticated()).toBe(false);
    });

    it('returns false when only token exists but no user', () => {
      mockLocalStorage.setItem('eduempower_access_token', 'test_token');
      mockLocalStorage.getItem.mockImplementation((key: string): any => {
        if (key === 'eduempower_access_token') return 'test_token';
        return null;
      });
      
      expect(AuthService.isAuthenticated()).toBe(false);
    });

    it('returns true when both token and user exist', () => {
      const user = { 
        id: 1, 
        email: 'test@test.com',
        role: 11 as UserRoleType,
        firstName: 'Test',
        lastName: 'User',
        is_active: true,
        created_at: '2024-01-01',
        updated_at: '2024-01-01',
        roles: [],
        ecoles: []
      };
      mockLocalStorage.getItem.mockImplementation((key: string): string | null => {
        if (key === 'eduempower_access_token') return 'test_token';
        if (key === 'eduempower_user') return JSON.stringify(user);
        return null;
      });
      
      expect(AuthService.isAuthenticated()).toBe(true);
    });
  });

  describe('getStoredUser', () => {
    it('returns null when no user is stored', () => {
      // Ensure localStorage is clean and mock returns null
      mockLocalStorage.reset();
      (mockLocalStorage.getItem as any).mockReturnValue(null);
      
      expect(AuthService.getStoredUser()).toBeNull();
    });

    it('returns parsed user when valid JSON is stored', () => {
      mockLocalStorage.reset();
      const user = { 
        id: 1, 
        email: 'test@test.com', 
        role: 12,
        firstName: 'Test',
        lastName: 'User',
        is_active: true,
        created_at: '2024-01-01',
        updated_at: '2024-01-01',
        roles: [],
        ecoles: []
      };
      mockLocalStorage.getItem.mockImplementation((key: string): any => {
        if (key === 'eduempower_user') return JSON.stringify(user);
        return null;
      });
      
      const result = AuthService.getStoredUser();
      expect(result).toEqual(user);
    });

    it('returns null when invalid JSON is stored', () => {
      mockLocalStorage.reset();
      mockLocalStorage.getItem.mockImplementation((key: string): any => {
        if (key === 'eduempower_user') return 'invalid-json';
        return null;
      });
      
      expect(AuthService.getStoredUser()).toBeNull();
    });
  });

  describe('getAccessToken', () => {
    it('returns null when no token exists', () => {
      expect(AuthService.getAccessToken()).toBeNull();
    });

    it('returns token when it exists', () => {
      mockLocalStorage.getItem.mockImplementation((key: string): any => {
        if (key === 'eduempower_access_token') return 'my_token';
        return null;
      });
      
      expect(AuthService.getAccessToken()).toBe('my_token');
    });
  });

  describe('hasRole', () => {
    it('returns false for null user', () => {
      expect(AuthService.hasRole(null, 'SUPERADMIN')).toBe(false);
    });

    it('returns true when user has the role', () => {
      const user = {
        id: 1,
        email: 'test@test.com',
        role: UserRole.SUPERADMIN,
        firstName: 'Test',
        lastName: 'User',
        is_active: true,
        created_at: '2024-01-01',
        updated_at: '2024-01-01',
        roles: [{ id: 1, nom: 'SUPERADMIN', niveau_hierarchique: 12, permissions: [] }],
        ecoles: [],
      };
      
      expect(AuthService.hasRole(user, 'SUPERADMIN')).toBe(true);
    });

    it('returns false when user does not have the role', () => {
      const user = {
        id: 1,
        email: 'test@test.com',
        role: UserRole.ENSEIGNANT,
        firstName: 'Test',
        lastName: 'User',
        is_active: true,
        created_at: '2024-01-01',
        updated_at: '2024-01-01',
        roles: [{ id: 3, nom: 'ENSEIGNANT', niveau_hierarchique: 3, permissions: [] }],
        ecoles: [],
      };
      
      expect(AuthService.hasRole(user, 'SUPERADMIN')).toBe(false);
    });
  });

  describe('isSuperAdmin', () => {
    it('returns false for null user', () => {
      expect(AuthService.isSuperAdmin(null)).toBe(false);
    });

    it('returns true for user with role 12', () => {
      const user = {
        id: 1,
        email: 'superadmin@test.com',
        role: 12 as UserRoleType,
        firstName: 'Super',
        lastName: 'Admin',
        is_active: true,
        created_at: '2024-01-01',
        updated_at: '2024-01-01',
        roles: [],
        ecoles: [],
      };
      
      expect(AuthService.isSuperAdmin(user)).toBe(true);
    });

    it('returns false for user with role other than 12', () => {
      const user = {
        id: 1,
        email: 'admin@test.com',
        role: 11 as UserRoleType,
        firstName: 'Admin',
        lastName: 'User',
        is_active: true,
        created_at: '2024-01-01',
        updated_at: '2024-01-01',
        roles: [],
        ecoles: [],
      };
      
      expect(AuthService.isSuperAdmin(user)).toBe(false);
    });
  });

  describe('hasSchoolAccess', () => {
    it('returns false for null user', () => {
      expect(AuthService.hasSchoolAccess(null, 1)).toBe(false);
    });

    it('returns true when user has active access to school', () => {
      const user = {
        id: 1,
        email: 'test@test.com',
        role: UserRole.ADMIN,
        firstName: 'Test',
        lastName: 'User',
        is_active: true,
        created_at: '2024-01-01',
        updated_at: '2024-01-01',
        roles: [],
        ecoles: [{
          id: 1,
          user_id: 1,
          ecole_id: 5,
          role_id: 11,
          is_active: true,
          created_at: '2024-01-01',
        }],
      };
      
      expect(AuthService.hasSchoolAccess(user, 5)).toBe(true);
    });

    it('returns false when ecole access is inactive', () => {
      const user = {
        id: 1,
        email: 'test@test.com',
        role: UserRole.ADMIN,
        firstName: 'Test',
        lastName: 'User',
        is_active: true,
        created_at: '2024-01-01',
        updated_at: '2024-01-01',
        roles: [],
        ecoles: [{
          id: 1,
          user_id: 1,
          ecole_id: 5,
          role_id: 11,
          is_active: false,
          created_at: '2024-01-01',
        }],
      };
      
      expect(AuthService.hasSchoolAccess(user, 5)).toBe(false);
    });
  });

  describe('logout', () => {
    it('clears all auth data from localStorage', async () => {
      // Setup: simulate logged in user
      mockLocalStorage.setItem('eduempower_access_token', 'token');
      mockLocalStorage.setItem('eduempower_refresh_token', 'refresh');
      mockLocalStorage.setItem('eduempower_user', '{}');

      await AuthService.logout();

      expect(mockLocalStorage.removeItem).toHaveBeenCalledWith('eduempower_access_token');
      expect(mockLocalStorage.removeItem).toHaveBeenCalledWith('eduempower_refresh_token');
      expect(mockLocalStorage.removeItem).toHaveBeenCalledWith('eduempower_user');
    });
  });
});
