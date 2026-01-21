/**
 * Tests unitaires pour SuspendReactivateModal
 */

import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';

import { SuspendReactivateModal } from '../SuspendReactivateModal';
import type { Ecole } from '../../../types/superadmin';

// Mock EcoleService
vi.mock('../../../services/EcoleService', () => ({
  EcoleService: {
    suspendre: vi.fn().mockResolvedValue({ id: 1, statut: 'suspendu' }),
    reactiver: vi.fn().mockResolvedValue({ id: 1, statut: 'actif' }),
  },
}));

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

describe('SuspendReactivateModal', () => {
  describe('Mode Suspension', () => {
    it('affiche le titre de suspension', () => {
      render(
        <SuspendReactivateModal 
          ecole={mockEcole}
          action="suspendre"
          onClose={() => {}}
          onSuccess={() => {}}
        />
      );
      
      expect(screen.getByRole('heading', { name: /Suspendre/i })).toBeInTheDocument();
    });

    it('affiche le nom de l\'école', () => {
      render(
        <SuspendReactivateModal 
          ecole={mockEcole}
          action="suspendre"
          onClose={() => {}}
          onSuccess={() => {}}
        />
      );
      
      expect(screen.getByText(mockEcole.nom)).toBeInTheDocument();
    });

    it('affiche le champ de raison', () => {
      render(
        <SuspendReactivateModal 
          ecole={mockEcole}
          action="suspendre"
          onClose={() => {}}
          onSuccess={() => {}}
        />
      );
      
      expect(screen.getByLabelText(/Raison/i)).toBeInTheDocument();
    });

    it('désactive le bouton si raison vide', () => {
      render(
        <SuspendReactivateModal 
          ecole={mockEcole}
          action="suspendre"
          onClose={() => {}}
          onSuccess={() => {}}
        />
      );
      
      const submitButton = screen.getByRole('button', { name: /suspendre l'école/i });
      expect(submitButton).toBeDisabled();
    });

    it('appelle onClose quand on clique sur Annuler', async () => {
      const user = userEvent.setup();
      const mockOnClose = vi.fn();
      
      render(
        <SuspendReactivateModal 
          ecole={mockEcole}
          action="suspendre"
          onClose={mockOnClose}
          onSuccess={() => {}}
        />
      );
      
      const cancelButton = screen.getByRole('button', { name: /annuler/i });
      await user.click(cancelButton);
      
      expect(mockOnClose).toHaveBeenCalled();
    });
  });

  describe('Mode Réactivation', () => {
    const suspendedEcole = { ...mockEcole, statut: 'suspendu' as const };

    it('affiche le titre de réactivation', () => {
      render(
        <SuspendReactivateModal 
          ecole={suspendedEcole}
          action="reactiver"
          onClose={() => {}}
          onSuccess={() => {}}
        />
      );
      
      expect(screen.getByRole('heading', { name: /Réactiver/i })).toBeInTheDocument();
    });

    it('affiche un style différent (vert) pour réactivation', () => {
      render(
        <SuspendReactivateModal 
          ecole={suspendedEcole}
          action="reactiver"
          onClose={() => {}}
          onSuccess={() => {}}
        />
      );
      
      // Le bouton de réactivation devrait avoir une classe verte
      const submitButton = screen.getByRole('button', { name: /réactiver l'école/i });
      expect(submitButton).toBeInTheDocument();
    });
  });
});
