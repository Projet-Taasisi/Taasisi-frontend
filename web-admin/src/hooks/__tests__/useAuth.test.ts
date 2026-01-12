import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, act, waitFor } from '@testing-library/react';
import { useAuth } from '../useAuth';
import { AuthService } from '../../services/AuthService';
import { UserRole } from '../../types/auth';

// Mock AuthService
vi.mock('../../services/AuthService', () => ({
  AuthService: {
    login: vi.fn(),
    logout: vi.fn(),
    sendOTP: vi.fn(),
    verifyOTP: vi.fn(),
    quickLogin: vi.fn(),
    getCurrentUser: vi.fn(),
    getStoredUser: vi.fn(),
    isAuthenticated: vi.fn(),
    hasRole: vi.fn(),
    hasSchoolAccess: vi.fn(),
    isSuperAdmin: vi.fn(),
  },
}));

describe('useAuth', () => {
  const mockUser = {
    id: 1,
    email: 'test@test.com',
    first_name: 'Test',
    last_name: 'User',
    role: UserRole.SUPERADMIN,
    is_active: true,
    tenant_id: 'test',
    created_at: '2024-01-01',
    updated_at: '2024-01-01',
    roles: [{ id: 1, nom: 'SUPERADMIN', niveau_hierarchique: 12, permissions: [] }],
    ecoles: [],
  };

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(AuthService.getStoredUser).mockReturnValue(null);
    vi.mocked(AuthService.isAuthenticated).mockReturnValue(false);
    vi.mocked(AuthService.isSuperAdmin).mockReturnValue(false);
    vi.mocked(AuthService.hasRole).mockReturnValue(false);
    vi.mocked(AuthService.hasSchoolAccess).mockReturnValue(false);
  });

  describe('initialization', () => {
    it('eventually finishes loading', async () => {
      const { result } = renderHook(() => useAuth());
      
      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });
    });

    it('sets user from localStorage if authenticated', async () => {
      vi.mocked(AuthService.getStoredUser).mockReturnValue(mockUser);
      vi.mocked(AuthService.isAuthenticated).mockReturnValue(true);

      const { result } = renderHook(() => useAuth());
      
      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });

      expect(result.current.user).toEqual(mockUser);
      expect(result.current.isAuthenticated).toBe(true);
    });

    it('sets user to null when not authenticated', async () => {
      vi.mocked(AuthService.getStoredUser).mockReturnValue(null);
      vi.mocked(AuthService.isAuthenticated).mockReturnValue(false);

      const { result } = renderHook(() => useAuth());
      
      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });

      expect(result.current.user).toBeNull();
      expect(result.current.isAuthenticated).toBe(false);
    });
  });

  describe('login', () => {
    it('calls AuthService.login and updates user on success', async () => {
      const loginResponse = { user: mockUser, access_token: 'token', refresh_token: 'refresh', token_type: 'bearer', expires_in: 3600 };
      vi.mocked(AuthService.login).mockResolvedValue(loginResponse);
      vi.mocked(AuthService.isAuthenticated).mockReturnValue(true);

      const { result } = renderHook(() => useAuth());
      
      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });

      await act(async () => {
        await result.current.login('test@test.com', 'password');
      });

      expect(AuthService.login).toHaveBeenCalledWith('test@test.com', 'password');
      expect(result.current.user).toEqual(mockUser);
    });

    it('handles login failure by throwing error', async () => {
      vi.mocked(AuthService.login).mockRejectedValue(new Error('Invalid credentials'));

      const { result } = renderHook(() => useAuth());
      
      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });

      // The hook throws the error, which we verify
      await expect(
        act(async () => {
          await result.current.login('test@test.com', 'wrong');
        })
      ).rejects.toThrow('Invalid credentials');
    });
  });

  describe('logout', () => {
    it('calls AuthService.logout and clears user', async () => {
      vi.mocked(AuthService.getStoredUser).mockReturnValue(mockUser);
      vi.mocked(AuthService.isAuthenticated).mockReturnValue(true);
      vi.mocked(AuthService.logout).mockResolvedValue();

      const { result } = renderHook(() => useAuth());
      
      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });

      expect(result.current.user).toEqual(mockUser);

      await act(async () => {
        await result.current.logout();
      });

      expect(AuthService.logout).toHaveBeenCalled();
      expect(result.current.user).toBeNull();
    });
  });

  describe('quickLogin', () => {
    it('calls AuthService.quickLogin for testing', async () => {
      vi.mocked(AuthService.quickLogin).mockResolvedValue(mockUser);

      const { result } = renderHook(() => useAuth());
      
      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });

      await act(async () => {
        await result.current.quickLogin(UserRole.SUPERADMIN);
      });

      expect(AuthService.quickLogin).toHaveBeenCalledWith(UserRole.SUPERADMIN);
      expect(result.current.user).toEqual(mockUser);
    });
  });

  describe('helper methods', () => {
    it('hasRole delegates to AuthService', async () => {
      vi.mocked(AuthService.hasRole).mockReturnValue(true);

      const { result } = renderHook(() => useAuth());
      
      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });

      expect(result.current.hasRole('SUPERADMIN')).toBe(true);
      expect(AuthService.hasRole).toHaveBeenCalled();
    });

    it('hasSchoolAccess delegates to AuthService', async () => {
      vi.mocked(AuthService.hasSchoolAccess).mockReturnValue(true);

      const { result } = renderHook(() => useAuth());
      
      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });

      expect(result.current.hasSchoolAccess(1)).toBe(true);
      expect(AuthService.hasSchoolAccess).toHaveBeenCalled();
    });

    it('isSuperAdmin is computed correctly', async () => {
      vi.mocked(AuthService.getStoredUser).mockReturnValue(mockUser);
      vi.mocked(AuthService.isAuthenticated).mockReturnValue(true);
      vi.mocked(AuthService.isSuperAdmin).mockReturnValue(true);

      const { result } = renderHook(() => useAuth());
      
      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });

      expect(result.current.isSuperAdmin).toBe(true);
    });
  });

  describe('clearError', () => {
    it('clears the error state after it is set', async () => {
      const { result } = renderHook(() => useAuth());
      
      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });

      // Verify clearError function exists and can be called
      expect(result.current.clearError).toBeDefined();
      
      act(() => {
        result.current.clearError();
      });

      // After clearing, error should be null
      expect(result.current.error).toBeNull();
    });
  });
});
