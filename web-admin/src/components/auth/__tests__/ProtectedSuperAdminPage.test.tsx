/**
 * 🧪 TESTS - ProtectedSuperAdminPage Component
 * 
 * Tests unitaires pour le composant de protection des pages SuperAdmin.
 * 
 * @author Taasisi Team
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ProtectedSuperAdminPage } from '../ProtectedSuperAdminPage';
import * as hookModule from '../../../hooks/useSuperAdminPermissions';

// Mock du hook
vi.mock('../../../hooks/useSuperAdminPermissions', () => ({
  useSuperAdminPermissions: vi.fn(),
}));

describe('ProtectedSuperAdminPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  const renderComponent = (
    requiredPermission: string,
    children: React.ReactNode = <div>Protected Content</div>,
    pageTitle?: string
  ) => {
    return render(
      <MemoryRouter>
        <ProtectedSuperAdminPage 
          requiredPermission={requiredPermission}
          pageTitle={pageTitle}
        >
          {children}
        </ProtectedSuperAdminPage>
      </MemoryRouter>
    );
  };

  it('devrait afficher un spinner pendant le chargement', () => {
    vi.mocked(hookModule.useSuperAdminPermissions).mockReturnValue({
      loading: true,
      profile: null,
      permissions: {},
      niveau: null,
      niveauLabel: '',
      error: null,
      hasPermission: () => false,
      hasLevel: () => false,
      refresh: vi.fn(),
    });

    renderComponent('team_management');

    // Vérifier qu'il n'y a pas le contenu protégé ni le message d'erreur
    expect(screen.queryByText('Protected Content')).not.toBeInTheDocument();
    expect(screen.queryByText('Accès Refusé')).not.toBeInTheDocument();
  });

  it('devrait afficher le contenu si la permission est accordée', () => {
    vi.mocked(hookModule.useSuperAdminPermissions).mockReturnValue({
      loading: false,
      profile: {
        id: 1,
        utilisateur_id: 1,
        email: 'master@taasisi.cd',
        prenom: 'Admin',
        nom: 'Master',
        nom_complet: 'Admin Master',
        niveau: 'LEVEL_MASTER',
        est_actif: true,
        permissions: { team_management: true },
      },
      permissions: { team_management: true },
      niveau: 'LEVEL_MASTER',
      niveauLabel: 'MASTER',
      error: null,
      hasPermission: (key: string) => key === 'team_management',
      hasLevel: () => true,
      refresh: vi.fn(),
    });

    renderComponent('team_management');

    expect(screen.getByText('Protected Content')).toBeInTheDocument();
    expect(screen.queryByText('Accès Refusé')).not.toBeInTheDocument();
  });

  it('devrait afficher "Accès Refusé" si la permission est refusée', () => {
    vi.mocked(hookModule.useSuperAdminPermissions).mockReturnValue({
      loading: false,
      profile: {
        id: 1,
        utilisateur_id: 1,
        email: 'frontend@taasisi.cd',
        prenom: 'Dev',
        nom: 'Frontend',
        nom_complet: 'Dev Frontend',
        niveau: 'LEVEL_FRONTEND',
        est_actif: true,
        permissions: { dashboard: true },
      },
      permissions: { dashboard: true },
      niveau: 'LEVEL_FRONTEND',
      niveauLabel: 'FRONTEND',
      error: null,
      hasPermission: (key: string) => key === 'dashboard',
      hasLevel: () => false,
      refresh: vi.fn(),
    });

    renderComponent('team_management', <div>Protected Content</div>, 'la gestion de l\'équipe');

    expect(screen.queryByText('Protected Content')).not.toBeInTheDocument();
    expect(screen.getByText('Accès Refusé')).toBeInTheDocument();
    expect(screen.getByText(/FRONTEND/)).toBeInTheDocument();
  });

  it('devrait afficher le titre de page dans le message d\'erreur', () => {
    vi.mocked(hookModule.useSuperAdminPermissions).mockReturnValue({
      loading: false,
      profile: null,
      permissions: {},
      niveau: 'LEVEL_FRONTEND',
      niveauLabel: 'FRONTEND',
      error: null,
      hasPermission: () => false,
      hasLevel: () => false,
      refresh: vi.fn(),
    });

    renderComponent('team_management', <div>Content</div>, 'la gestion de l\'équipe');

    expect(screen.getByText(/la gestion de l'équipe/)).toBeInTheDocument();
  });

  it('FRONTEND ne devrait pas pouvoir accéder à team_management', () => {
    vi.mocked(hookModule.useSuperAdminPermissions).mockReturnValue({
      loading: false,
      profile: {
        id: 1,
        utilisateur_id: 1,
        email: 'frontend@taasisi.cd',
        prenom: 'Dev',
        nom: 'Frontend',
        nom_complet: 'Dev Frontend',
        niveau: 'LEVEL_FRONTEND',
        est_actif: true,
        permissions: {
          dashboard: true,
          ecoles_list: true,
          team_management: false,
        },
      },
      permissions: { dashboard: true, ecoles_list: true, team_management: false },
      niveau: 'LEVEL_FRONTEND',
      niveauLabel: 'FRONTEND',
      error: null,
      hasPermission: (key: string) => key !== 'team_management' && ['dashboard', 'ecoles_list'].includes(key),
      hasLevel: (level: string) => level === 'LEVEL_FRONTEND',
      refresh: vi.fn(),
    });

    renderComponent('team_management');

    expect(screen.getByText('Accès Refusé')).toBeInTheDocument();
  });

  it('MASTER devrait pouvoir accéder à toutes les pages', () => {
    vi.mocked(hookModule.useSuperAdminPermissions).mockReturnValue({
      loading: false,
      profile: {
        id: 1,
        utilisateur_id: 1,
        email: 'master@taasisi.cd',
        prenom: 'Admin',
        nom: 'Master',
        nom_complet: 'Admin Master',
        niveau: 'LEVEL_MASTER',
        est_actif: true,
        permissions: {
          dashboard: true,
          team_management: true,
          system_maintenance: true,
        },
      },
      permissions: { dashboard: true, team_management: true, system_maintenance: true },
      niveau: 'LEVEL_MASTER',
      niveauLabel: 'MASTER',
      error: null,
      hasPermission: () => true,
      hasLevel: () => true,
      refresh: vi.fn(),
    });

    renderComponent('team_management');
    expect(screen.getByText('Protected Content')).toBeInTheDocument();
  });
});
