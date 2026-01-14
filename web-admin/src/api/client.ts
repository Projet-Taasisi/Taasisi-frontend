/**
 * API Client Configuration
 * 
 * This module configures the OpenAPI client with Axios interceptors
 * for authentication (JWT tokens) and tenant identification.
 */

import axios from 'axios';
import type { AxiosError, InternalAxiosRequestConfig, AxiosResponse } from 'axios';
import { OpenAPI } from './generated';

// ============================================================================
// Configuration
// ============================================================================

const API_BASE_URL = import.meta.env.VITE_GATEWAY_URL || import.meta.env.VITE_API_URL || 'http://localhost:8000';

/**
 * Configure the OpenAPI client with base URL and token resolver
 */
export function configureApiClient() {
  OpenAPI.BASE = API_BASE_URL;
  
  // Token resolver - called before each request
  OpenAPI.TOKEN = async () => {
    const token = localStorage.getItem('access_token');
    return token || '';
  };

  // Configure headers (tenant, etc.)
  OpenAPI.HEADERS = async () => {
    const tenantId = localStorage.getItem('tenant_id');
    const headers: Record<string, string> = {};
    
    if (tenantId) {
      headers['X-Tenant-ID'] = tenantId;
    }
    
    return headers;
  };
}

// ============================================================================
// Axios Instance with Interceptors
// ============================================================================

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Request interceptor - adds auth token and tenant headers
 */
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Add JWT token
    const token = localStorage.getItem('access_token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Add tenant ID
    const tenantId = localStorage.getItem('tenant_id');
    if (tenantId && config.headers) {
      config.headers['X-Tenant-ID'] = tenantId;
    }

    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

/**
 * Response interceptor - handles token refresh and errors
 */
apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

    // Handle 401 Unauthorized - attempt token refresh
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem('refresh_token');
        if (refreshToken) {
          const response = await axios.post(`${API_BASE_URL}/api/auth/rafraichir`, {
            jeton_actualisation: refreshToken,
          });

          const { jeton_acces, jeton_actualisation } = response.data;
          
          localStorage.setItem('access_token', jeton_acces);
          if (jeton_actualisation) {
            localStorage.setItem('refresh_token', jeton_actualisation);
          }

          // Retry original request with new token
          if (originalRequest.headers) {
            originalRequest.headers.Authorization = `Bearer ${jeton_acces}`;
          }
          return apiClient(originalRequest);
        }
      } catch (refreshError) {
        // Refresh failed - clear tokens and redirect to login
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        localStorage.removeItem('tenant_id');
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    // Handle 403 Forbidden
    if (error.response?.status === 403) {
      console.error('Access forbidden:', error.response.data);
    }

    // Handle 500 Server Error
    if (error.response?.status && error.response.status >= 500) {
      console.error('Server error:', error.response.data);
    }

    return Promise.reject(error);
  }
);

// ============================================================================
// Utility Functions
// ============================================================================

/**
 * Set the current tenant for API requests
 */
export function setTenant(tenantId: string) {
  localStorage.setItem('tenant_id', tenantId);
}

/**
 * Clear the current tenant
 */
export function clearTenant() {
  localStorage.removeItem('tenant_id');
}

/**
 * Set authentication tokens
 */
export function setAuthTokens(accessToken: string, refreshToken?: string) {
  localStorage.setItem('access_token', accessToken);
  if (refreshToken) {
    localStorage.setItem('refresh_token', refreshToken);
  }
}

/**
 * Clear all authentication data
 */
export function clearAuth() {
  localStorage.removeItem('access_token');
  localStorage.removeItem('refresh_token');
  localStorage.removeItem('tenant_id');
}

/**
 * Check if user is authenticated
 */
export function isAuthenticated(): boolean {
  return !!localStorage.getItem('access_token');
}

// Initialize the API client on module load
configureApiClient();
