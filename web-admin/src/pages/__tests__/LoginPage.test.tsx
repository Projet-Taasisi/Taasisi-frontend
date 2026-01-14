import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import LoginPage from '../LoginPage';
import { useAuth } from '../../contexts/AuthContext';

// Mock useAuth
vi.mock('../../contexts/AuthContext', () => ({
  useAuth: vi.fn(),
}));

// Mock react-router-dom hooks
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
    useLocation: () => ({ state: {} }),
  };
});

describe('LoginPage', () => {
  const mockLogin = vi.fn();
  const mockClearError = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    (useAuth as any).mockReturnValue({
      login: mockLogin,
      isAuthenticated: false,
      user: null,
      error: null,
      clearError: mockClearError,
      loading: false,
    });
  });

  it('renders login form correctly', () => {
    render(
      <BrowserRouter>
        <LoginPage />
      </BrowserRouter>
    );

    expect(screen.getByText(/Connexion/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/votre.email@exemple.com/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/••••••••/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Se connecter/i })).toBeInTheDocument();
  });

  it('updates input fields on change', () => {
    render(
      <BrowserRouter>
        <LoginPage />
      </BrowserRouter>
    );

    const emailInput = screen.getByPlaceholderText(/votre.email@exemple.com/i) as HTMLInputElement;
    const passwordInput = screen.getByPlaceholderText(/••••••••/i) as HTMLInputElement;

    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    fireEvent.change(passwordInput, { target: { value: 'password123' } });

    expect(emailInput.value).toBe('test@example.com');
    expect(passwordInput.value).toBe('password123');
  });

  it('calls login function on form submission', async () => {
    render(
      <BrowserRouter>
        <LoginPage />
      </BrowserRouter>
    );

    const emailInput = screen.getByPlaceholderText(/votre.email@exemple.com/i);
    const passwordInput = screen.getByPlaceholderText(/••••••••/i);
    const loginButton = screen.getByRole('button', { name: /Se connecter/i });

    fireEvent.change(emailInput, { target: { value: 'admin@taasisi.com' } });
    fireEvent.change(passwordInput, { target: { value: 'test123' } });
    fireEvent.click(loginButton);

    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalledWith('admin@taasisi.com', 'test123');
    });
  });

  it('displays error message when auth error occurs', () => {
    (useAuth as any).mockReturnValue({
      login: mockLogin,
      isAuthenticated: false,
      user: null,
      error: 'Identifiants invalides',
      clearError: mockClearError,
      loading: false,
    });

    render(
      <BrowserRouter>
        <LoginPage />
      </BrowserRouter>
    );

    expect(screen.getByText(/Identifiants invalides/i)).toBeInTheDocument();
  });

  it('shows loading state when auth is loading', () => {
    (useAuth as any).mockReturnValue({
      login: mockLogin,
      isAuthenticated: false,
      user: null,
      error: null,
      clearError: mockClearError,
      loading: true,
    });

    render(
      <BrowserRouter>
        <LoginPage />
      </BrowserRouter>
    );

    expect(screen.getByText(/Connexion en cours.../i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Connexion en cours.../i })).toBeDisabled();
  });

  it('toggles password visibility correctly', () => {
    render(
      <BrowserRouter>
        <LoginPage />
      </BrowserRouter>
    );

    const passwordInput = screen.getByPlaceholderText(/••••••••/i) as HTMLInputElement;
    // Find the toggle button using its relative position or icon (lucide icons don't always have roles, but the button does)
    const toggleButtons = screen.getAllByRole('button');
    const eyeButton = toggleButtons[0]; // The first button in the DOM order for this form is the eye toggle

    expect(passwordInput.type).toBe('password');
    
    fireEvent.click(eyeButton);
    expect(passwordInput.type).toBe('text');

    fireEvent.click(eyeButton);
    expect(passwordInput.type).toBe('password');
  });

  it('redirects when already authenticated', () => {
    (useAuth as any).mockReturnValue({
      login: mockLogin,
      isAuthenticated: true,
      user: { role: 12 }, // SuperAdmin
      error: null,
      clearError: mockClearError,
      loading: false,
    });

    render(
      <BrowserRouter>
        <LoginPage />
      </BrowserRouter>
    );

    expect(mockNavigate).toHaveBeenCalledWith('/superadmin/dashboard/global', { replace: true });
  });
});
