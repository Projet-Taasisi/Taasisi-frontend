import { vi } from 'vitest';

/**
 * Mock Axios instance for API testing
 * Intercepts all API calls and returns configurable responses
 */

// Default mock responses
const defaultResponses: Record<string, unknown> = {
  '/api/auth/login': {
    access_token: 'mock_access_token',
    refresh_token: 'mock_refresh_token',
    token_type: 'bearer',
    expires_in: 3600,
    user: {
      id: 1,
      email: 'test@test.com',
      first_name: 'Test',
      last_name: 'User',
      role: 12,
      is_active: true,
      roles: [],
      ecoles: [],
    },
  },
  '/api/auth/me': {
    id: 1,
    email: 'test@test.com',
    first_name: 'Test',
    last_name: 'User',
    role: 12,
    is_active: true,
    roles: [],
    ecoles: [],
  },
};

// Store for custom mock responses
let mockResponses: Record<string, unknown> = { ...defaultResponses };
let mockErrors: Record<string, { status: number; message: string }> = {};

/**
 * Set a custom mock response for an endpoint
 */
export function setMockResponse(endpoint: string, response: unknown): void {
  mockResponses[endpoint] = response;
}

/**
 * Set a mock error for an endpoint
 */
export function setMockError(endpoint: string, status: number, message: string): void {
  mockErrors[endpoint] = { status, message };
}

/**
 * Reset all mock responses to defaults
 */
export function resetMockResponses(): void {
  mockResponses = { ...defaultResponses };
  mockErrors = {};
}

/**
 * Create a mock axios instance
 */
export const createMockAxios = () => {
  const mockAxios = {
    create: vi.fn(() => mockAxios),
    get: vi.fn((url: string) => {
      if (mockErrors[url]) {
        return Promise.reject({
          response: {
            status: mockErrors[url].status,
            data: { message: mockErrors[url].message },
          },
          isAxiosError: true,
        });
      }
      return Promise.resolve({ data: mockResponses[url] || {} });
    }),
    post: vi.fn((url: string, _data?: unknown) => {
      if (mockErrors[url]) {
        return Promise.reject({
          response: {
            status: mockErrors[url].status,
            data: { message: mockErrors[url].message },
          },
          isAxiosError: true,
        });
      }
      return Promise.resolve({ data: mockResponses[url] || {} });
    }),
    put: vi.fn((url: string) => {
      if (mockErrors[url]) {
        return Promise.reject({
          response: {
            status: mockErrors[url].status,
            data: { message: mockErrors[url].message },
          },
          isAxiosError: true,
        });
      }
      return Promise.resolve({ data: mockResponses[url] || {} });
    }),
    delete: vi.fn((url: string) => {
      if (mockErrors[url]) {
        return Promise.reject({
          response: {
            status: mockErrors[url].status,
            data: { message: mockErrors[url].message },
          },
          isAxiosError: true,
        });
      }
      return Promise.resolve({ data: { success: true } });
    }),
    interceptors: {
      request: {
        use: vi.fn(),
      },
      response: {
        use: vi.fn(),
      },
    },
    defaults: {
      headers: {
        common: {},
      },
    },
  };

  return mockAxios;
};

export const mockAxiosInstance = createMockAxios();
