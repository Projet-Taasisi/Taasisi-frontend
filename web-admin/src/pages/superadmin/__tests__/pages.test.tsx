/**
 * Tests unitaires pour les pages SuperAdmin
 * 
 * Tests de base pour vérifier le rendu des pages
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { BrowserRouter } from 'react-router-dom';
import { NotificationProvider } from '../../../contexts/NotificationContext';

// Mock des services
vi.mock('../../services/EcoleService', () => ({
  EcoleService: {
    getAll: vi.fn().mockResolvedValue({ ecoles: [], total: 0 }),
    getById: vi.fn().mockResolvedValue(null),
    create: vi.fn().mockResolvedValue({ ecole: {}, admin: {} }),
  },
  AbonnementService: {
    getAll: vi.fn().mockResolvedValue([]),
  },
  PaiementService: {
    getAll: vi.fn().mockResolvedValue([]),
  },
  AuditLogService: {
    getAll: vi.fn().mockResolvedValue([]),
  },
  BroadcastService: {
    getHistory: vi.fn().mockResolvedValue([]),
    send: vi.fn().mockResolvedValue({}),
  },
  DashboardService: {
    getStats: vi.fn().mockResolvedValue({}),
  },
  ImpersonationService: {
    isActive: vi.fn().mockReturnValue(false),
    getState: vi.fn().mockReturnValue(null),
  },
}));

// Mock react-router-dom useParams
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useParams: vi.fn().mockReturnValue({ id: '1' }),
    useNavigate: vi.fn().mockReturnValue(vi.fn()),
  };
});

const renderWithRouter = (component: React.ReactNode) => {
  return render(
    <BrowserRouter>
      <NotificationProvider>
        {component}
      </NotificationProvider>
    </BrowserRouter>
  );
};

describe('SchoolsManagement Page', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('affiche le titre de la page', async () => {
    const SchoolsManagement = (await import('../SchoolsManagement')).default;
    renderWithRouter(<SchoolsManagement />);
    
    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Gestion des Écoles/i);
    }, { timeout: 10000 });
  }, 20000);

  it('affiche le bouton Nouvelle École', async () => {
    const SchoolsManagement = (await import('../SchoolsManagement')).default;
    renderWithRouter(<SchoolsManagement />);
    
    await waitFor(() => {
      const buttons = screen.getAllByRole('button', { name: /Nouvelle École/i });
      expect(buttons.length).toBeGreaterThan(0);
      expect(buttons[0]).toBeInTheDocument();
    }, { timeout: 10000 });
  }, 20000);

  it('affiche la barre de recherche', async () => {
    const SchoolsManagement = (await import('../SchoolsManagement')).default;
    renderWithRouter(<SchoolsManagement />);
    
    await waitFor(() => {
      expect(screen.getByPlaceholderText(/rechercher/i)).toBeInTheDocument();
    }, { timeout: 10000 });
  }, 20000);
});

describe('SchoolCreate Page', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('affiche le bouton Retour', async () => {
    const SchoolCreate = (await import('../SchoolCreate')).default;
    renderWithRouter(<SchoolCreate />);
    
    expect(screen.getByRole('button', { name: /Retour/i })).toBeInTheDocument();
  });

  it('affiche un formulaire', async () => {
    const SchoolCreate = (await import('../SchoolCreate')).default;
    renderWithRouter(<SchoolCreate />);
    
    // Vérifie qu'il y a des champs de formulaire
    const inputs = screen.getAllByRole('textbox');
    expect(inputs.length).toBeGreaterThan(0);
  });
});

describe('SubscriptionsManagement Page', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('affiche le titre dans le heading', async () => {
    const SubscriptionsManagement = (await import('../SubscriptionsManagement')).default;
    renderWithRouter(<SubscriptionsManagement />);
    
    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Abonnements/i);
    });
  });

  it('affiche le bouton Actualiser', async () => {
    const SubscriptionsManagement = (await import('../SubscriptionsManagement')).default;
    renderWithRouter(<SubscriptionsManagement />);
    
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Actualiser/i })).toBeInTheDocument();
    });
  });
});

describe('PaymentsHistory Page', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('affiche le titre Historique des Paiements', async () => {
    const PaymentsHistory = (await import('../PaymentsHistory')).default;
    renderWithRouter(<PaymentsHistory />);
    
    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Historique des Paiements/i);
    });
  });

  it('affiche le bouton Exporter', async () => {
    const PaymentsHistory = (await import('../PaymentsHistory')).default;
    renderWithRouter(<PaymentsHistory />);
    
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Exporter/i })).toBeInTheDocument();
    });
  });

  it('affiche les boutons de filtre période', async () => {
    const PaymentsHistory = (await import('../PaymentsHistory')).default;
    renderWithRouter(<PaymentsHistory />);
    
    await waitFor(() => {
      const buttons = screen.getAllByRole('button');
      const periodButtons = buttons.filter(b => b.textContent?.match(/7j|30j|90j|Tout/));
      expect(periodButtons.length).toBeGreaterThan(0);
    });
  });
});

describe('AuditLogs Page', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('affiche le titre Logs d\'Audit', async () => {
    const AuditLogs = (await import('../AuditLogs')).default;
    renderWithRouter(<AuditLogs />);
    
    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Logs d'Audit/i);
    });
  });

  it('affiche le bouton Exporter', async () => {
    const AuditLogs = (await import('../AuditLogs')).default;
    renderWithRouter(<AuditLogs />);
    
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Exporter/i })).toBeInTheDocument();
    });
  });
});

describe('BroadcastCenter Page', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('affiche le titre Centre de Broadcast', async () => {
    const BroadcastCenter = (await import('../BroadcastCenter')).default;
    renderWithRouter(<BroadcastCenter />);
    
    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Centre de Broadcast/i);
    });
  });

  it('affiche le bouton Nouvelle Annonce', async () => {
    const BroadcastCenter = (await import('../BroadcastCenter')).default;
    renderWithRouter(<BroadcastCenter />);
    
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Nouvelle Annonce/i })).toBeInTheDocument();
    });
  });
});

describe('GlobalDashboardV2 Page', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('affiche le titre Tableau de Bord', async () => {
    const GlobalDashboardV2 = (await import('../GlobalDashboardV2')).default;
    renderWithRouter(<GlobalDashboardV2 />);
    
    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Tableau de Bord/i);
    });
  });

  it('affiche le bouton Actualiser', async () => {
    const GlobalDashboardV2 = (await import('../GlobalDashboardV2')).default;
    renderWithRouter(<GlobalDashboardV2 />);
    
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Actualiser/i })).toBeInTheDocument();
    });
  });

  it('affiche les statistiques KPI', async () => {
    const GlobalDashboardV2 = (await import('../GlobalDashboardV2')).default;
    renderWithRouter(<GlobalDashboardV2 />);
    
    await waitFor(() => {
      // Vérifie qu'il y a des éléments de statistiques (plusieurs cartes)
      const stats = screen.getAllByText(/\d+/);
      expect(stats.length).toBeGreaterThan(0);
    });
  });
});

