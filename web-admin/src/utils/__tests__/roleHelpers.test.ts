import { describe, it, expect } from 'vitest';
import { getRoleLabel, getRoleColor } from '../roleHelpers';
import { UserRole } from '../../types/auth';
import type { UserRoleType } from '../../types/auth';

describe('roleHelpers', () => {
  describe('getRoleLabel', () => {
    it('returns correct label for SUPERADMIN', () => {
      expect(getRoleLabel(UserRole.SUPERADMIN)).toBe('Super Administrateur');
    });

    it('returns correct label for ADMIN', () => {
      expect(getRoleLabel(UserRole.ADMIN)).toBe('Administrateur');
    });

    it('returns correct label for DIRECTEUR', () => {
      expect(getRoleLabel(UserRole.DIRECTEUR)).toBe('Directeur');
    });

    it('returns correct label for ENSEIGNANT', () => {
      expect(getRoleLabel(UserRole.ENSEIGNANT)).toBe('Enseignant');
    });

    it('returns correct label for PARENT', () => {
      expect(getRoleLabel(UserRole.PARENT)).toBe('Parent');
    });

    it('returns correct label for ELEVE', () => {
      expect(getRoleLabel(UserRole.ELEVE)).toBe('Élève');
    });

    it('returns correct label for all other roles', () => {
      expect(getRoleLabel(UserRole.TITULAIRE)).toBe('Titulaire');
      expect(getRoleLabel(UserRole.PREFET)).toBe('Préfet');
      expect(getRoleLabel(UserRole.DIRECTEUR_ETUDES)).toBe('Directeur des Études');
      expect(getRoleLabel(UserRole.DIRECTEUR_DISCIPLINE)).toBe('Directeur de Discipline');
      expect(getRoleLabel(UserRole.SECRETAIRE)).toBe('Secrétaire');
      expect(getRoleLabel(UserRole.COMPTABLE)).toBe('Comptable');
    });

    it('returns "Rôle inconnu" for unknown role', () => {
      expect(getRoleLabel(999 as UserRoleType)).toBe('Rôle inconnu');
    });
  });

  describe('getRoleColor', () => {
    it('returns correct color classes for SUPERADMIN', () => {
      expect(getRoleColor(UserRole.SUPERADMIN)).toBe('bg-red-100 text-red-800');
    });

    it('returns correct color classes for ADMIN', () => {
      expect(getRoleColor(UserRole.ADMIN)).toBe('bg-purple-100 text-purple-800');
    });

    it('returns correct color classes for ENSEIGNANT', () => {
      expect(getRoleColor(UserRole.ENSEIGNANT)).toBe('bg-yellow-100 text-yellow-800');
    });

    it('returns correct color classes for PARENT', () => {
      expect(getRoleColor(UserRole.PARENT)).toBe('bg-green-100 text-green-800');
    });

    it('returns correct color classes for ELEVE', () => {
      expect(getRoleColor(UserRole.ELEVE)).toBe('bg-blue-100 text-blue-800');
    });

    it('returns default gray color for unknown role', () => {
      expect(getRoleColor(999 as UserRoleType)).toBe('bg-gray-100 text-gray-800');
    });
  });
});
