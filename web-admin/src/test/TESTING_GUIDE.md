# Guide des Tests Unitaires - Taasisi Frontend

Ce document fournit les conventions et bonnes pratiques pour écrire des tests unitaires dans le projet Taasisi Web Admin.

## 📁 Structure des Tests

```
src/
├── test/
│   ├── setup.ts              # Configuration globale Vitest
│   ├── mocks/
│   │   ├── localStorage.ts   # Mock localStorage
│   │   └── axios.ts          # Mock API calls
│   ├── utils/
│   │   └── renderWithProviders.tsx  # Wrappers de rendu
│   └── fixtures/
│       └── testData.ts       # Données de test partagées
├── services/__tests__/       # Tests des services
├── hooks/__tests__/          # Tests des hooks
├── components/ui/__tests__/  # Tests des composants UI
├── utils/__tests__/          # Tests des utilitaires
├── types/__tests__/          # Tests des types/helpers
└── contexts/__tests__/       # Tests des contextes
```

## 🚀 Commandes

```bash
# Exécuter tous les tests
npm test

# Mode watch (re-run on changes)
npm test -- --watch

# Interface UI interactive
npm run test:ui

# Rapport de couverture
npm run test:coverage
```

## 📝 Conventions

### Nommage des fichiers
- Fichiers de test: `ComponentName.test.tsx` ou `functionName.test.ts`
- Placés dans `__tests__/` à côté des fichiers testés

### Structure d'un fichier test

```typescript
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';

describe('ComponentName', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('rendering', () => {
    it('renders correctly', () => {
      render(<Component />);
      expect(screen.getByText('Expected Text')).toBeInTheDocument();
    });
  });

  describe('interactions', () => {
    it('handles click events', async () => {
      const onClick = vi.fn();
      render(<Component onClick={onClick} />);
      
      await userEvent.click(screen.getByRole('button'));
      expect(onClick).toHaveBeenCalledTimes(1);
    });
  });
});
```

### Pattern AAA (Arrange-Act-Assert)

```typescript
it('updates user on login', async () => {
  // Arrange
  const mockUser = { id: 1, email: 'test@test.com' };
  AuthService.login.mockResolvedValue(mockUser);

  // Act
  const { result } = renderHook(() => useAuth());
  await act(async () => {
    await result.current.login('test@test.com', 'password');
  });

  // Assert
  expect(result.current.user).toEqual(mockUser);
});
```

## 🎯 Bonnes Pratiques

### 1. Utiliser les utilitaires fournis

```typescript
// Pour les composants nécessitant Router, Auth, Theme
import { renderWithProviders } from '@/test/utils/renderWithProviders';

// Pour les données mock cohérentes
import { mockSuperAdminUser, mockSchool } from '@/test/fixtures/testData';
```

### 2. Mock des services pour les hooks

```typescript
vi.mock('../../services/AuthService', () => ({
  AuthService: {
    login: vi.fn(),
    logout: vi.fn(),
    isAuthenticated: vi.fn(),
  },
}));
```

### 3. Tester les cas d'erreur

```typescript
it('handles API error gracefully', async () => {
  AuthService.login.mockRejectedValue(new Error('Network error'));
  
  const { result } = renderHook(() => useAuth());
  
  await expect(act(async () => {
    await result.current.login('test@test.com', 'wrong');
  })).rejects.toThrow();
  
  expect(result.current.error).toBe('Network error');
});
```

### 4. Tester l'accessibilité

```typescript
it('has accessible role and label', () => {
  render(<Modal isOpen={true} title="Confirm" />);
  
  expect(screen.getByRole('dialog')).toHaveAttribute('aria-modal', 'true');
  expect(screen.getByRole('button', { name: /fermer/i })).toBeInTheDocument();
});
```

## 📋 Checklist Avant PR

- [ ] Tous les tests passent (`npm test`)
- [ ] Couverture > 70% pour nouvelles fonctionnalités
- [ ] Noms de tests descriptifs en français ou anglais
- [ ] Cas d'erreur testés
- [ ] Pas de tests skippés (`.skip`)

## 🔧 Résolution des Problèmes Courants

### "Cannot find module..."
Vérifiez les imports et les alias dans `vitest.config.ts`.

### "Act warnings"
Wrappez les mutations d'état dans `act()`:
```typescript
await act(async () => {
  await result.current.login();
});
```

### "Not wrapped in act(...)"
Utilisez `waitFor` pour les changements asynchrones:
```typescript
await waitFor(() => {
  expect(result.current.loading).toBe(false);
});
```

## 📚 Ressources

- [Vitest Documentation](https://vitest.dev/)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [Testing Library Cheatsheet](https://testing-library.com/docs/react-testing-library/cheatsheet/)
