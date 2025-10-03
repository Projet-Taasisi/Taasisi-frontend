import React from 'react';
import { clsx } from 'clsx';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const Badge: React.FC<BadgeProps> = ({ 
  children, 
  variant = 'primary',
  size = 'md',
  className 
}) => {
  // Styles basés sur les design tokens
  const getBadgeStyles = (): React.CSSProperties => {
    const styles: React.CSSProperties = {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'var(--font-family-primary)',
      fontWeight: 'var(--font-weight-medium)',
      borderRadius: 'var(--border-radius-full)',
      transition: 'var(--transition-all)',
      border: 'var(--border-width-thin) solid transparent',
    };

    // Tailles basées sur les tokens
    switch (size) {
      case 'sm':
        styles.fontSize = 'var(--font-size-xs)';
        styles.padding = 'var(--spacing-xs) var(--spacing-sm)';
        break;
      case 'lg':
        styles.fontSize = 'var(--font-size-base)';
        styles.padding = 'var(--spacing-sm) var(--spacing-md)';
        break;
      case 'md':
      default:
        styles.fontSize = 'var(--font-size-sm)';
        styles.padding = 'var(--spacing-xs) var(--spacing-md)';
        break;
    }

    // Couleurs selon la variante
    switch (variant) {
      case 'primary':
        styles.backgroundColor = 'var(--color-primary-50)';
        styles.color = 'var(--color-primary-800)';
        break;
      case 'secondary':
        styles.backgroundColor = 'var(--color-secondary-50)';
        styles.color = 'var(--color-secondary-800)';
        break;
      case 'success':
        styles.backgroundColor = 'var(--color-success-light)';
        styles.color = 'var(--color-success-dark)';
        break;
      case 'warning':
        styles.backgroundColor = 'var(--color-warning-light)';
        styles.color = 'var(--color-warning-dark)';
        break;
      case 'error':
        styles.backgroundColor = 'var(--color-error-light)';
        styles.color = 'var(--color-error-dark)';
        break;
      case 'info':
        styles.backgroundColor = 'var(--color-info-light)';
        styles.color = 'var(--color-info-dark)';
        break;
    }

    return styles;
  };

  return (
    <span 
      className={clsx("inline-flex items-center", className)}
      style={getBadgeStyles()}
    >
      {children}
    </span>
  );
};

export default Badge;
