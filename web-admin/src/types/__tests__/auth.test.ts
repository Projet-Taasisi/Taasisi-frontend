import { describe, it, expect } from 'vitest';
import { 
  UserRole, 
  hasPermission, 
  hasRole, 
  getHighestRoleLevel, 
  hasSchoolAccess 
} from '../auth';
import type { User } from '../auth';

// Helper to create a mock user
const createMockUser = (overrides: Partial<User> = {}): User => ({
  id: 1,
  email: 'test@test.com',
  first_name: 'Test',
  last_name: 'User',
  role: UserRole.ENSEIGNANT,
  is_active: true,
  tenant_id: 'test-tenant',
  created_at: '2024-01-01T00:00:00Z',
  updated_at: '2024-01-01T00:00:00Z',
  roles: [],
  ecoles: [],
  ...overrides,
});

describe('UserRole', () => {
  it('has correct role hierarchy values', () => {
    expect(UserRole.ELEVE).toBe(1);
    expect(UserRole.PARENT).toBe(2);
    expect(UserRole.ENSEIGNANT).toBe(3);
    expect(UserRole.DIRECTEUR).toBe(10);
    expect(UserRole.ADMIN).toBe(11);
    expect(UserRole.SUPERADMIN).toBe(12);
  });
});

describe('hasPermission', () => {
  it('returns false for null user', () => {
    expect(hasPermission(null, 'students', 'read')).toBe(false);
  });

  it('returns true for SUPERADMIN regardless of permission', () => {
    const superAdmin = createMockUser({
      roles: [{
        id: 1,
        nom: 'SUPERADMIN',
        niveau_hierarchique: 12,
        permissions: [],
      }],
    });
    
    expect(hasPermission(superAdmin, 'anything', 'any_action')).toBe(true);
  });

  it('returns true when user has the specific permission', () => {
    const teacher = createMockUser({
      roles: [{
        id: 3,
        nom: 'ENSEIGNANT',
        niveau_hierarchique: 3,
        permissions: [{
          id: 1,
          nom: 'read_students',
          resource: 'students',
          action: 'read',
        }],
      }],
    });
    
    expect(hasPermission(teacher, 'students', 'read')).toBe(true);
  });

  it('returns false when user lacks the specific permission', () => {
    const teacher = createMockUser({
      roles: [{
        id: 3,
        nom: 'ENSEIGNANT',
        niveau_hierarchique: 3,
        permissions: [{
          id: 1,
          nom: 'read_students',
          resource: 'students',
          action: 'read',
        }],
      }],
    });
    
    expect(hasPermission(teacher, 'students', 'delete')).toBe(false);
  });
});

describe('hasRole', () => {
  it('returns false for null user', () => {
    expect(hasRole(null, 'ENSEIGNANT')).toBe(false);
  });

  it('returns true when user has the role', () => {
    const teacher = createMockUser({
      roles: [{
        id: 3,
        nom: 'ENSEIGNANT',
        niveau_hierarchique: 3,
        permissions: [],
      }],
    });
    
    expect(hasRole(teacher, 'ENSEIGNANT')).toBe(true);
  });

  it('returns false when user does not have the role', () => {
    const teacher = createMockUser({
      roles: [{
        id: 3,
        nom: 'ENSEIGNANT',
        niveau_hierarchique: 3,
        permissions: [],
      }],
    });
    
    expect(hasRole(teacher, 'DIRECTEUR')).toBe(false);
  });
});

describe('getHighestRoleLevel', () => {
  it('returns 0 for null user', () => {
    expect(getHighestRoleLevel(null)).toBe(0);
  });

  it('returns 0 for user with no roles', () => {
    const user = createMockUser({ roles: [] });
    expect(getHighestRoleLevel(user)).toBe(0);
  });

  it('returns the highest level when user has multiple roles', () => {
    const user = createMockUser({
      roles: [
        { id: 1, nom: 'ENSEIGNANT', niveau_hierarchique: 3, permissions: [] },
        { id: 2, nom: 'DIRECTEUR', niveau_hierarchique: 10, permissions: [] },
      ],
    });
    
    expect(getHighestRoleLevel(user)).toBe(10);
  });
});

describe('hasSchoolAccess', () => {
  it('returns false for null user', () => {
    expect(hasSchoolAccess(null, 1)).toBe(false);
  });

  it('returns true when user has active access to the school', () => {
    const user = createMockUser({
      ecoles: [{
        id: 1,
        user_id: 1,
        ecole_id: 5,
        role_id: 3,
        is_active: true,
        created_at: '2024-01-01T00:00:00Z',
      }],
    });
    
    expect(hasSchoolAccess(user, 5)).toBe(true);
  });

  it('returns false when user access is inactive', () => {
    const user = createMockUser({
      ecoles: [{
        id: 1,
        user_id: 1,
        ecole_id: 5,
        role_id: 3,
        is_active: false,
        created_at: '2024-01-01T00:00:00Z',
      }],
    });
    
    expect(hasSchoolAccess(user, 5)).toBe(false);
  });

  it('returns false when school is not in user ecoles', () => {
    const user = createMockUser({
      ecoles: [{
        id: 1,
        user_id: 1,
        ecole_id: 5,
        role_id: 3,
        is_active: true,
        created_at: '2024-01-01T00:00:00Z',
      }],
    });
    
    expect(hasSchoolAccess(user, 999)).toBe(false);
  });
});
