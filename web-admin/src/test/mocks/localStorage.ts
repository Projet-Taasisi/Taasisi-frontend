/**
 * Mock localStorage for testing
 * Use this to simulate browser localStorage in tests
 */

class MockLocalStorage implements Storage {
  private store: Record<string, string> = {};

  get length(): number {
    return Object.keys(this.store).length;
  }

  key(index: number): string | null {
    const keys = Object.keys(this.store);
    return keys[index] || null;
  }

  getItem(key: string): string | null {
    return this.store[key] ?? null;
  }

  setItem(key: string, value: string): void {
    this.store[key] = value;
  }

  removeItem(key: string): void {
    delete this.store[key];
  }

  clear(): void {
    this.store = {};
  }
}

export const mockLocalStorage = new MockLocalStorage();

/**
 * Setup mock localStorage on global object
 */
export function setupMockLocalStorage(): void {
  Object.defineProperty(window, 'localStorage', {
    value: mockLocalStorage,
    writable: true,
  });
}

/**
 * Reset mock localStorage data
 */
export function resetLocalStorage(): void {
  mockLocalStorage.clear();
}

/**
 * Preset localStorage with auth data for testing authenticated flows
 */
export function setAuthenticatedUser(user: Record<string, unknown>, token = 'mock_token'): void {
  mockLocalStorage.setItem('eduempower_access_token', token);
  mockLocalStorage.setItem('eduempower_refresh_token', `refresh_${token}`);
  mockLocalStorage.setItem('eduempower_user', JSON.stringify(user));
}
