/**
 * 🧪 TESTS - useSuperAdminPermissions Hook
 * 
 * Tests unitaires pour le hook de permissions SuperAdmin.
 * 
 * @author Taasisi Team
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { useSuperAdminPermissions, BASE_PERMISSIONS } from '../useSuperAdminPermissions';
import { ProfileService } from '../../services/EcoleService';

// Mock du ProfileService
vi.mock('../../services/EcoleService', () => ({
  ProfileService: {
    getMe: vi.fn(),
  },
}));

describe('useSuperAdminPermissions', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('devrait charger le profil et les permissions au montage', async () => {
    const mockProfile = {
      id: 1,
      utilisateur_id: 1,
      email: 'master@taasisi.cd',
      prenom: 'Admin',
      nom: 'Master',
      nom_complet: 'Admin Master',
      niveau: 'LEVEL_MASTER' as const,
      est_actif: true,
      permissions: {
        dashboard: true,
        team_management: true,
        ecoles_create: true,
      },
    };

    vi.mocked(ProfileService.getMe).mockResolvedValue(mockProfile);

    const { result } = renderHook(() => useSuperAdminPermissions());

    // Initialement en chargement
    expect(result.current.loading).toBe(true);

    // Attendre le chargement
    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    // Vérifier le profil
    expect(result.current.profile).toEqual(mockProfile);
    expect(result.current.niveau).toBe('LEVEL_MASTER');
    expect(result.current.niveauLabel).toBe('MASTER');
  });

  it('hasPermission devrait retourner true si la permission existe', async () => {
    const mockProfile = {
      id: 1,
      utilisateur_id: 1,
      email: 'master@taasisi.cd',
      prenom: 'Admin',
      nom: 'Master',
      nom_complet: 'Admin Master',
      niveau: 'LEVEL_MASTER' as const,
      est_actif: true,
      permissions: {
        dashboard: true,
        team_management: true,
        ecoles_create: false,
      },
    };

    vi.mocked(ProfileService.getMe).mockResolvedValue(mockProfile);

    const { result } = renderHook(() => useSuperAdminPermissions());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.hasPermission('dashboard')).toBe(true);
    expect(result.current.hasPermission('team_management')).toBe(true);
    expect(result.current.hasPermission('ecoles_create')).toBe(false);
    expect(result.current.hasPermission('unknown_permission')).toBe(false);
  });

  it('hasLevel devrait vérifier le niveau correctement', async () => {
    const mockProfile = {
      id: 1,
      utilisateur_id: 1,
      email: 'frontend@taasisi.cd',
      prenom: 'Dev',
      nom: 'Frontend',
      nom_complet: 'Dev Frontend',
      niveau: 'LEVEL_FRONTEND' as const,
      est_actif: true,
      permissions: {
        dashboard: true,
      },
    };

    vi.mocked(ProfileService.getMe).mockResolvedValue(mockProfile);

    const { result } = renderHook(() => useSuperAdminPermissions());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.hasLevel('LEVEL_FRONTEND')).toBe(true);
    expect(result.current.hasLevel('LEVEL_MASTER')).toBe(false);
    expect(result.current.hasLevel('LEVEL_MASTER', 'LEVEL_FRONTEND')).toBe(true);
  });

  it('devrait gérer les erreurs de chargement', async () => {
    vi.mocked(ProfileService.getMe).mockRejectedValueOnce('Network error');

    const { result } = renderHook(() => useSuperAdminPermissions());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.error).toBe('Erreur de chargement');
    expect(result.current.profile).toBeNull();
    expect(result.current.permissions).toEqual(BASE_PERMISSIONS);
  });

  it('FRONTEND ne devrait pas avoir team_management', async () => {
    const mockProfile = {
      id: 1,
      utilisateur_id: 1,
      email: 'frontend@taasisi.cd',
      prenom: 'Dev',
      nom: 'Frontend',
      nom_complet: 'Dev Frontend',
      niveau: 'LEVEL_FRONTEND' as const,
      est_actif: true,
      permissions: {
        dashboard: true,
        ecoles_list: true,
        team_management: false, // FRONTEND n'a pas accès
      },
    };

    vi.mocked(ProfileService.getMe).mockResolvedValue(mockProfile);

    const { result } = renderHook(() => useSuperAdminPermissions());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.hasPermission('team_management')).toBe(false);
    expect(result.current.hasPermission('dashboard')).toBe(true);
  });

  it('MASTER devrait avoir toutes les permissions', async () => {
    const mockProfile = {
      id: 1,
      utilisateur_id: 1,
      email: 'master@taasisi.cd',
      prenom: 'Admin',
      nom: 'Master',
      nom_complet: 'Admin Master',
      niveau: 'LEVEL_MASTER' as const,
      est_actif: true,
      permissions: {
        dashboard: true,
        team_management: true,
        team_create: true,
        team_delete: true,
        system_maintenance: true,
        ecoles_create: true,
        broadcast: true,
        configuration: true,
      },
    };

    vi.mocked(ProfileService.getMe).mockResolvedValue(mockProfile);

    const { result } = renderHook(() => useSuperAdminPermissions());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.hasPermission('team_management')).toBe(true);
    expect(result.current.hasPermission('team_create')).toBe(true);
    expect(result.current.hasPermission('system_maintenance')).toBe(true);
    expect(result.current.hasPermission('configuration')).toBe(true);
  });
});
