/**
 * Tests unitaires pour les types et helpers SuperAdmin
 * 
 * Teste :
 * - Enums et constantes (ProvinceRDC, PackAbonnement, etc.)
 * - Fonctions helpers (validation téléphone, formatage, couleurs)
 */

import { describe, it, expect } from 'vitest';
import {
  PROVINCES_RDC,
  PACKS_CONFIG,
  validatePhoneRDC,
  formatPhoneRDC,
  getStatutColor,
  getStatutLabel,
  getPackLabel,
} from '../superadmin';

describe('Types SuperAdmin', () => {
  describe('PROVINCES_RDC', () => {
    it('contient 26 provinces de la RDC', () => {
      expect(PROVINCES_RDC.length).toBe(26);
    });

    it('contient les provinces principales', () => {
      expect(PROVINCES_RDC).toContain('Kinshasa');
      expect(PROVINCES_RDC).toContain('Haut-Katanga');
      expect(PROVINCES_RDC).toContain('Nord-Kivu');
      expect(PROVINCES_RDC).toContain('Sud-Kivu');
    });

    it('ne contient pas de doublons', () => {
      const uniqueProvinces = new Set(PROVINCES_RDC);
      expect(uniqueProvinces.size).toBe(PROVINCES_RDC.length);
    });
  });

  describe('PACKS_CONFIG', () => {
    it('contient 3 packs', () => {
      expect(Object.keys(PACKS_CONFIG).length).toBe(3);
    });

    it('chaque pack a les propriétés requises', () => {
      Object.values(PACKS_CONFIG).forEach(pack => {
        expect(pack).toHaveProperty('nom');
        expect(pack).toHaveProperty('prix_mensuel_usd');
        expect(pack).toHaveProperty('description');
        expect(pack).toHaveProperty('couleur');
      });
    });

    it('les prix sont logiques (starter < pro < enterprise)', () => {
      expect(PACKS_CONFIG.starter.prix_mensuel_usd).toBeLessThan(PACKS_CONFIG.pro.prix_mensuel_usd);
      expect(PACKS_CONFIG.pro.prix_mensuel_usd).toBeLessThan(PACKS_CONFIG.enterprise.prix_mensuel_usd);
    });
  });
});

describe('Helpers de validation téléphone RDC', () => {
  describe('validatePhoneRDC', () => {
    it('valide un numéro Orange correct (+243 81)', () => {
      expect(validatePhoneRDC('+243812345678')).toBe(true);
      expect(validatePhoneRDC('+243841234567')).toBe(true);
    });

    it('valide un numéro Airtel correct (+243 99)', () => {
      expect(validatePhoneRDC('+243991234567')).toBe(true);
      expect(validatePhoneRDC('+243971234567')).toBe(true);
    });

    it('valide un numéro Vodacom correct (+243 82)', () => {
      expect(validatePhoneRDC('+243821234567')).toBe(true);
      expect(validatePhoneRDC('+243831234567')).toBe(true);
    });

    it('rejette un numéro trop court', () => {
      expect(validatePhoneRDC('+24381234')).toBe(false);
    });

    it('rejette un numéro sans +243', () => {
      expect(validatePhoneRDC('0812345678')).toBe(false);
    });

    it('rejette un numéro avec des lettres', () => {
      expect(validatePhoneRDC('+243abcdefghi')).toBe(false);
    });

    it('rejette une chaîne vide', () => {
      expect(validatePhoneRDC('')).toBe(false);
    });
  });

  describe('formatPhoneRDC', () => {
    it('formate correctement un numéro', () => {
      expect(formatPhoneRDC('+243812345678')).toBe('+243 81 234 56 78');
    });

    it('retourne le numéro original si invalide', () => {
      expect(formatPhoneRDC('invalid')).toBe('invalid');
    });

    it('retourne chaîne vide pour entrée vide', () => {
      expect(formatPhoneRDC('')).toBe('');
    });
  });
});

describe('Helpers de statut', () => {
  describe('getStatutColor', () => {
    it('retourne vert pour actif', () => {
      expect(getStatutColor('actif')).toContain('green');
    });

    it('retourne rouge pour suspendu', () => {
      expect(getStatutColor('suspendu')).toContain('red');
    });

    it('retourne jaune/ambre pour en_attente', () => {
      const color = getStatutColor('en_attente');
      expect(color.includes('yellow') || color.includes('amber')).toBe(true);
    });

    it('retourne gris pour archive', () => {
      expect(getStatutColor('archive')).toContain('gray');
    });
  });

  describe('getStatutLabel', () => {
    it('retourne les labels corrects', () => {
      expect(getStatutLabel('actif')).toBe('Actif');
      expect(getStatutLabel('suspendu')).toBe('Suspendu');
      expect(getStatutLabel('en_attente')).toBe('En attente');
      expect(getStatutLabel('archive')).toBe('Archivé');
    });
  });

  describe('getPackLabel', () => {
    it('retourne les labels corrects', () => {
      expect(getPackLabel('starter')).toBe('Starter');
      expect(getPackLabel('pro')).toBe('Pro');
      expect(getPackLabel('enterprise')).toBe('Enterprise');
    });

    it('retourne la valeur brute si pack inconnu', () => {
      expect(getPackLabel('unknown' as any)).toBe('unknown');
    });
  });
});
