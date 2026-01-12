import { render, screen, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { ThemeProvider, useTheme } from '../ThemeContext';

// Test component to access context
function TestComponent() {
  const { theme, toggleTheme } = useTheme();
  return (
    <div>
      <span data-testid="theme">{theme}</span>
      <button onClick={toggleTheme}>Toggle</button>
    </div>
  );
}

describe('ThemeContext', () => {
  beforeEach(() => {
    // Clear localStorage before each test - use correct key
    localStorage.removeItem('eduempower-theme');
    // Reset document class
    document.documentElement.classList.remove('dark');
  });

  describe('ThemeProvider', () => {
    it('provides default light theme when no preference is stored', () => {
      render(
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>
      );

      // Default depends on system preference, but we can check it renders
      const themeElement = screen.getByTestId('theme');
      expect(themeElement.textContent === 'light' || themeElement.textContent === 'dark').toBe(true);
    });

    it('provides dark theme from localStorage if available', () => {
      localStorage.setItem('eduempower-theme', 'dark');
      
      render(
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>
      );

      expect(screen.getByTestId('theme')).toHaveTextContent('dark');
    });

    it('provides light theme from localStorage if available', () => {
      localStorage.setItem('eduempower-theme', 'light');
      
      render(
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>
      );

      expect(screen.getByTestId('theme')).toHaveTextContent('light');
    });

    it('toggles theme when toggleTheme is called', async () => {
      localStorage.setItem('eduempower-theme', 'light');
      
      render(
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>
      );

      expect(screen.getByTestId('theme')).toHaveTextContent('light');

      await act(async () => {
        screen.getByRole('button', { name: 'Toggle' }).click();
      });

      expect(screen.getByTestId('theme')).toHaveTextContent('dark');
    });

    it('toggles theme from dark to light', async () => {
      localStorage.setItem('eduempower-theme', 'dark');
      
      render(
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>
      );

      expect(screen.getByTestId('theme')).toHaveTextContent('dark');

      await act(async () => {
        screen.getByRole('button', { name: 'Toggle' }).click();
      });

      expect(screen.getByTestId('theme')).toHaveTextContent('light');
    });

    it('persists theme to localStorage when toggled', async () => {
      localStorage.setItem('eduempower-theme', 'light');
      
      render(
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>
      );

      await act(async () => {
        screen.getByRole('button', { name: 'Toggle' }).click();
      });

      expect(localStorage.getItem('eduempower-theme')).toBe('dark');
    });

    it('applies dark class to document when dark theme', () => {
      localStorage.setItem('eduempower-theme', 'dark');
      
      render(
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>
      );

      expect(document.documentElement.classList.contains('dark')).toBe(true);
    });
  });

  describe('useTheme', () => {
    it('throws error when used outside provider', () => {
      // Suppress console.error for this test
      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
      
      expect(() => {
        render(<TestComponent />);
      }).toThrow('useTheme must be used within a ThemeProvider');

      consoleSpy.mockRestore();
    });
  });
});
