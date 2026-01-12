/**
 * Common test fixtures for Taasisi frontend tests
 * Use these to ensure consistent test data across all test files
 */

import { UserRole } from '../../types/auth';
import type { User } from '../../types/auth';

/**
 * Mock SuperAdmin user for testing
 */
export const mockSuperAdminUser: User = {
  id: 1,
  email: 'superadmin@eduempower.com',
  first_name: 'Super',
  last_name: 'Admin',
  role: UserRole.SUPERADMIN,
  is_active: true,
  tenant_id: 'global',
  created_at: '2024-01-01T00:00:00Z',
  updated_at: '2024-01-01T00:00:00Z',
  roles: [{
    id: 1,
    nom: 'SUPERADMIN',
    niveau_hierarchique: 12,
    permissions: [],
  }],
  ecoles: [],
};

/**
 * Mock Admin École user for testing
 */
export const mockAdminEcoleUser: User = {
  id: 2,
  email: 'admin@ecole.com',
  first_name: 'Admin',
  last_name: 'École',
  role: UserRole.ADMIN,
  is_active: true,
  tenant_id: 'ecole-001',
  created_at: '2024-01-01T00:00:00Z',
  updated_at: '2024-01-01T00:00:00Z',
  roles: [{
    id: 2,
    nom: 'ADMIN_ECOLE',
    niveau_hierarchique: 11,
    permissions: ['school_management', 'user_management'],
  }],
  ecoles: [{
    id: 1,
    user_id: 2,
    ecole_id: 1,
    role_id: 2,
    is_active: true,
    created_at: '2024-01-01T00:00:00Z',
  }],
};

/**
 * Mock Teacher user for testing
 */
export const mockTeacherUser: User = {
  id: 3,
  email: 'enseignant@ecole.com',
  first_name: 'Jean',
  last_name: 'Enseignant',
  role: UserRole.ENSEIGNANT,
  is_active: true,
  tenant_id: 'ecole-001',
  created_at: '2024-01-01T00:00:00Z',
  updated_at: '2024-01-01T00:00:00Z',
  roles: [{
    id: 3,
    nom: 'ENSEIGNANT',
    niveau_hierarchique: 3,
    permissions: ['grades:write', 'attendance:write'],
  }],
  ecoles: [{
    id: 1,
    user_id: 3,
    ecole_id: 1,
    role_id: 3,
    is_active: true,
    created_at: '2024-01-01T00:00:00Z',
  }],
};

/**
 * Mock School data for testing
 */
export const mockSchool = {
  id: 1,
  name: 'École Primaire Test',
  code: 'EPT001',
  address: '123 Rue Test',
  city: 'Kinshasa',
  country: 'RDC',
  phone: '+243123456789',
  email: 'contact@ecole-test.com',
  status: 'active' as const,
  subscription: 'premium' as const,
  subscriptionEndDate: '2025-12-31',
  totalStudents: 500,
  totalTeachers: 25,
  totalClasses: 15,
  createdAt: '2024-01-01T00:00:00Z',
};

/**
 * Mock API Responses
 */
export const mockLoginResponse = {
  access_token: 'mock_access_token_123',
  refresh_token: 'mock_refresh_token_456',
  token_type: 'bearer',
  expires_in: 3600,
  user: mockSuperAdminUser,
};

export const mockGlobalStats = {
  totalSchools: 47,
  activeSchools: 45,
  totalUsers: 12847,
  totalStudents: 8453,
  systemHealth: 'healthy',
  monthlyRevenue: 125000000,
  storageUsage: 67,
  apiResponseTime: 145,
  activeConnections: 234,
  dailyTransactions: 1523,
};
