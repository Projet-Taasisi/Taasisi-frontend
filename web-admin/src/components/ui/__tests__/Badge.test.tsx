import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Badge } from '../Badge';

describe('Badge Component', () => {
  describe('rendering', () => {
    it('renders children correctly', () => {
      render(<Badge>Active</Badge>);
      expect(screen.getByText('Active')).toBeInTheDocument();
    });

    it('applies base classes', () => {
      render(<Badge data-testid="badge">Test</Badge>);
      const badge = screen.getByTestId('badge');
      expect(badge).toHaveClass('inline-flex', 'items-center', 'rounded-full', 'text-xs', 'font-semibold');
    });
  });

  describe('variants', () => {
    it('renders default variant correctly', () => {
      render(<Badge data-testid="badge" variant="default">Default</Badge>);
      const badge = screen.getByTestId('badge');
      expect(badge).toHaveClass('bg-edu-primary-100', 'text-edu-primary-800');
    });

    it('renders secondary variant correctly', () => {
      render(<Badge data-testid="badge" variant="secondary">Secondary</Badge>);
      const badge = screen.getByTestId('badge');
      expect(badge).toHaveClass('bg-edu-secondary-100', 'text-edu-secondary-800');
    });

    it('renders destructive variant correctly', () => {
      render(<Badge data-testid="badge" variant="destructive">Error</Badge>);
      const badge = screen.getByTestId('badge');
      expect(badge).toHaveClass('bg-edu-error-100', 'text-edu-error-800');
    });

    it('renders outline variant correctly', () => {
      render(<Badge data-testid="badge" variant="outline">Outline</Badge>);
      const badge = screen.getByTestId('badge');
      expect(badge).toHaveClass('text-gray-700', 'border-gray-300');
    });
  });

  describe('customization', () => {
    it('merges custom className', () => {
      render(<Badge data-testid="badge" className="my-custom-class">Custom</Badge>);
      const badge = screen.getByTestId('badge');
      expect(badge).toHaveClass('my-custom-class', 'inline-flex');
    });

    it('passes additional HTML props', () => {
      render(<Badge data-testid="badge" id="my-badge" role="status">Status</Badge>);
      const badge = screen.getByTestId('badge');
      expect(badge).toHaveAttribute('id', 'my-badge');
      expect(badge).toHaveAttribute('role', 'status');
    });
  });

  describe('use cases', () => {
    it('works as status indicator', () => {
      render(<Badge variant="default">En ligne</Badge>);
      expect(screen.getByText('En ligne')).toBeInTheDocument();
    });

    it('works for error states', () => {
      render(<Badge variant="destructive">Échec</Badge>);
      expect(screen.getByText('Échec')).toBeInTheDocument();
    });

    it('works for counts', () => {
      render(<Badge variant="secondary">15</Badge>);
      expect(screen.getByText('15')).toBeInTheDocument();
    });
  });
});
