/**
 * Tests unitaires pour ImpersonationBanner et ImpersonationPanel
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { BrowserRouter } from 'react-router-dom';

// Mock ImpersonationService
vi.mock('../../../services/EcoleService', () => ({
  ImpersonationService: {
    isActive: vi.fn().mockReturnValue(false),
    getState: vi.fn().mockReturnValue(null),
    getRemainingTime: vi.fn().mockReturnValue(0),
    end: vi.fn().mockResolvedValue(undefined),
    start: vi.fn().mockResolvedValue({ access_token: 'mock_token' }),
  },
  EcoleService: {
    getAll: vi.fn().mockResolvedValue({ ecoles: [], total: 0 }),
  },
}));

import { ImpersonationBanner } from '../ImpersonationBanner';
import { ImpersonationPanel } from '../ImpersonationPanel';
import type { Ecole } from '../../../types/superadmin';

const mockEcole: Ecole = {
  id: 1,
  uuid: 'mock-uuid-1',
  nom: 'École Test',
  province: 'Kinshasa',
  ville: 'Kinshasa',
  type_ecole: 'secondaire',
  pack: 'pro',
  statut: 'actif',
  admin_id: 101,
  admin_email: 'admin@test.cd',
  admin_telephone: '+243812345678',
  nombre_eleves: 500,
  nombre_enseignants: 30,
  nombre_classes: 15,
  date_creation: '2024-01-01',
  date_expiration_abonnement: '2025-01-01',
};

const renderWithRouter = (component: React.ReactNode) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  );
};

describe('ImpersonationBanner', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('ne s\'affiche pas si pas de session active', async () => {
    const { ImpersonationService } = await import('../../../services/EcoleService');
    vi.mocked(ImpersonationService.isActive).mockReturnValue(false);
    
    const { container } = renderWithRouter(<ImpersonationBanner />);
    
    // Le composant devrait être vide ou ne rien rendre
    expect(container.firstChild).toBeNull();
  });

  it('ne crashe pas si ImpersonationService.getState() retourne null', async () => {
    const { ImpersonationService } = await import('../../../services/EcoleService');
    vi.mocked(ImpersonationService.isActive).mockReturnValue(false);
    vi.mocked(ImpersonationService.getState).mockReturnValue(null as any);
    
    // Si ça ne crashe pas, le test passe
    const { container } = renderWithRouter(<ImpersonationBanner />);
    expect(container.firstChild).toBeNull();
  });

  it('s\'affiche si session active', async () => {
    const { ImpersonationService } = await import('../../../services/EcoleService');
    vi.mocked(ImpersonationService.isActive).mockReturnValue(true);
    vi.mocked(ImpersonationService.getState).mockReturnValue({
      isImpersonating: true,
      ecoleNom: 'École Test',
      expiresAt: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
    });
    vi.mocked(ImpersonationService.getRemainingTime).mockReturnValue(55 * 60); // 55 minutes
    
    renderWithRouter(<ImpersonationBanner />);
    
    // Chercher des éléments du banner
    expect(screen.getByText(/École Test/i)).toBeInTheDocument();
  });

  it('affiche le temps restant', async () => {
    const { ImpersonationService } = await import('../../../services/EcoleService');
    vi.mocked(ImpersonationService.isActive).mockReturnValue(true);
    vi.mocked(ImpersonationService.getState).mockReturnValue({
      isImpersonating: true,
      ecoleNom: 'École Test',
      expiresAt: new Date(Date.now() + 45 * 60 * 1000).toISOString(),
    });
    vi.mocked(ImpersonationService.getRemainingTime).mockReturnValue(45 * 60);
    
    renderWithRouter(<ImpersonationBanner />);
    
    // Le temps devrait être affiché au format MM:SS
    expect(screen.getByText(/45:00/)).toBeInTheDocument();
  });

  it('affiche le bouton pour terminer la session', async () => {
    const { ImpersonationService } = await import('../../../services/EcoleService');
    vi.mocked(ImpersonationService.isActive).mockReturnValue(true);
    vi.mocked(ImpersonationService.getState).mockReturnValue({
      isImpersonating: true,
      ecoleNom: 'École Test',
      expiresAt: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
    });
    
    renderWithRouter(<ImpersonationBanner />);
    
    expect(screen.getByRole('button', { name: /Revenir à mon compte|Quitter/i })).toBeInTheDocument();
  });
});

describe('ImpersonationPanel', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('affiche le nom de l\'école', () => {
    renderWithRouter(<ImpersonationPanel ecole={mockEcole} />);
    
    expect(screen.getByText(new RegExp(mockEcole.nom, 'i'))).toBeInTheDocument();
  });

  it('affiche le titre Log-in As', () => {
    renderWithRouter(<ImpersonationPanel ecole={mockEcole} />);
    
    expect(screen.getAllByText(/Log-in As/i).length).toBeGreaterThan(0);
  });

  it('affiche le champ de raison', () => {
    renderWithRouter(<ImpersonationPanel ecole={mockEcole} />);
    
    expect(screen.getByLabelText(/Raison/i)).toBeInTheDocument();
  });

  it('affiche le sélecteur de durée', () => {
    renderWithRouter(<ImpersonationPanel ecole={mockEcole} />);
    
    // Chercher un select ou des boutons pour la durée
    const durationElement = screen.getByText(/durée/i);
    expect(durationElement).toBeInTheDocument();
  });

  it('affiche le bouton de démarrage', () => {
    renderWithRouter(<ImpersonationPanel ecole={mockEcole} />);
    
    expect(screen.getByRole('button', { name: /Se connecter en tant qu'admin/i })).toBeInTheDocument();
  });
});
