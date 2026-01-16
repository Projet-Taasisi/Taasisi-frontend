/**
 * API Module Exports
 * 
 * This is the main entry point for the API client.
 * Import from this file in your application code.
 */

// Re-export all generated types and services
export * from './generated';

// Export client configuration and utilities
export {
  apiClient,
  configureApiClient,
  setTenant,
  clearTenant,
  setAuthTokens,
  clearAuth,
  isAuthenticated,
} from './client';

// Type aliases for convenience
export type { OpenAPIConfig } from './generated';
