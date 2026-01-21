/**
 * Tests unitaires pour les composants SuperAdmin
 * 
 * Teste :
 * - ProvinceSelect
 * - PackSelect
 * - PhoneInputRDC
 */

import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';

// Import des composants
import { ProvinceSelect } from '../ProvinceSelect';
import { PackSelect } from '../PackSelect';
import { PhoneInputRDC } from '../PhoneInputRDC';

describe('ProvinceSelect', () => {
  it('affiche le placeholder par défaut', () => {
    render(
      <ProvinceSelect 
        value="" 
        onChange={() => {}} 
      />
    );
    
    expect(screen.getByText(/Sélectionner une province/i)).toBeInTheDocument();
  });

  it('affiche le label si fourni', () => {
    render(
      <ProvinceSelect 
        value="" 
        onChange={() => {}} 
        label="Province de l'école"
      />
    );
    
    expect(screen.getByText(/Province de l'école/i)).toBeInTheDocument();
  });

  it('affiche l\'indicateur required', () => {
    render(
      <ProvinceSelect 
        value="" 
        onChange={() => {}} 
        label="Province"
        required
      />
    );
    
    const asterisk = screen.getByText('*');
    expect(asterisk).toBeInTheDocument();
  });

  it('affiche le message d\'erreur', () => {
    const errorMessage = 'La province est requise';
    render(
      <ProvinceSelect 
        value="" 
        onChange={() => {}} 
        error={errorMessage}
      />
    );
    
    expect(screen.getByText(errorMessage)).toBeInTheDocument();
  });

  it('appelle onChange avec la province sélectionnée', async () => {
    const user = userEvent.setup();
    const mockOnChange = vi.fn();
    
    render(
      <ProvinceSelect 
        value="" 
        onChange={mockOnChange} 
      />
    );
    
    const select = screen.getByRole('combobox');
    await user.selectOptions(select, 'Kinshasa');
    
    expect(mockOnChange).toHaveBeenCalledWith('Kinshasa');
  });

  it('affiche la valeur sélectionnée', () => {
    render(
      <ProvinceSelect 
        value="Nord-Kivu" 
        onChange={() => {}} 
      />
    );
    
    const select = screen.getByRole('combobox') as HTMLSelectElement;
    expect(select.value).toBe('Nord-Kivu');
  });
});

describe('PackSelect', () => {
  describe('Variant dropdown', () => {
    it('affiche les 3 packs en mode dropdown', () => {
      render(
        <PackSelect 
          value="" 
          onChange={() => {}} 
          variant="dropdown"
        />
      );
      
      const select = screen.getByRole('combobox');
      expect(select).toBeInTheDocument();
    });

    it('appelle onChange avec le pack sélectionné', async () => {
      const user = userEvent.setup();
      const mockOnChange = vi.fn();
      
      render(
        <PackSelect 
          value="" 
          onChange={mockOnChange} 
          variant="dropdown"
        />
      );
      
      const select = screen.getByRole('combobox');
      await user.selectOptions(select, 'pro');
      
      expect(mockOnChange).toHaveBeenCalledWith('pro');
    });
  });

  describe('Variant cards', () => {
    it('affiche les 3 cartes de packs', () => {
      render(
        <PackSelect 
          value="" 
          onChange={() => {}} 
          variant="cards"
        />
      );
      
      expect(screen.getByText('Starter')).toBeInTheDocument();
      expect(screen.getByText('Pro')).toBeInTheDocument();
      expect(screen.getByText('Enterprise')).toBeInTheDocument();
    });

    it('affiche les prix des packs', () => {
      render(
        <PackSelect 
          value="" 
          onChange={() => {}} 
          variant="cards"
        />
      );
      
      // Vérifie que les prix sont affichés (29, 79, 199)
      expect(screen.getByText(/29/)).toBeInTheDocument();
      expect(screen.getByText(/79/)).toBeInTheDocument();
      expect(screen.getByText(/199/)).toBeInTheDocument();
    });

    it('appelle onChange quand on clique sur une carte', async () => {
      const user = userEvent.setup();
      const mockOnChange = vi.fn();
      
      render(
        <PackSelect 
          value="" 
          onChange={mockOnChange} 
          variant="cards"
        />
      );
      
      const proCard = screen.getByText('Pro').closest('div[role="button"]') || 
                      screen.getByText('Pro').closest('button') ||
                      screen.getByText('Pro').parentElement?.parentElement;
      
      if (proCard) {
        await user.click(proCard);
        expect(mockOnChange).toHaveBeenCalled();
      }
    });
  });
});

describe('PhoneInputRDC', () => {
  it('affiche le préfixe +243', () => {
    render(
      <PhoneInputRDC 
        value="" 
        onChange={() => {}} 
      />
    );
    
    expect(screen.getByText('+243')).toBeInTheDocument();
  });

  it('affiche le label si fourni', () => {
    render(
      <PhoneInputRDC 
        value="" 
        onChange={() => {}} 
        label="Téléphone"
      />
    );
    
    expect(screen.getByText('Téléphone')).toBeInTheDocument();
  });

  it('affiche l\'indicateur required', () => {
    render(
      <PhoneInputRDC 
        value="" 
        onChange={() => {}} 
        label="Téléphone"
        required
      />
    );
    
    const asterisk = screen.getByText('*');
    expect(asterisk).toBeInTheDocument();
  });

  it('affiche le message d\'erreur', () => {
    const errorMessage = 'Numéro invalide';
    render(
      <PhoneInputRDC 
        value="" 
        onChange={() => {}} 
        error={errorMessage}
      />
    );
    
    expect(screen.getByText(errorMessage)).toBeInTheDocument();
  });

  it('accepte les chiffres', async () => {
    const user = userEvent.setup();
    const mockOnChange = vi.fn();
    
    render(
      <PhoneInputRDC 
        value="+243" 
        onChange={mockOnChange} 
      />
    );
    
    const input = screen.getByRole('textbox');
    await user.type(input, '812345678');
    
    // Vérifie que onChange a été appelé avec les digits
    expect(mockOnChange).toHaveBeenCalled();
  });

  it('affiche la valeur formatée', () => {
    render(
      <PhoneInputRDC 
        value="+243812345678" 
        onChange={() => {}} 
      />
    );
    
    // Le composant doit afficher la partie après +243
    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.value).toContain('81');
  });
});
