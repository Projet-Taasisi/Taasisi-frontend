import React from 'react';
import { clsx } from 'clsx';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  children: React.ReactNode;
  'aria-label'?: string;
  'aria-describedby'?: string;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ 
    variant = 'primary', 
    size = 'md', 
    loading = false, 
    leftIcon, 
    rightIcon, 
    children, 
    className,
    disabled,
    ...props 
  }, ref) => {
    const baseClasses = "inline-flex items-center justify-center focus-ring disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 active:scale-95";
    
    // Styles basés sur les design tokens
    const getButtonStyles = () => {
      const styles: React.CSSProperties = {
        fontFamily: 'var(--font-family-primary)',
        fontWeight: size === 'sm' ? 'var(--font-weight-medium)' : 'var(--font-weight-semibold)',
        fontSize: size === 'lg' ? 'var(--font-size-base)' : 'var(--font-size-sm)',
        borderRadius: size === 'sm' ? 'var(--border-radius-sm)' : 
                     size === 'md' ? 'var(--border-radius-md)' : 'var(--border-radius-lg)',
        padding: size === 'sm' ? 'var(--spacing-sm) var(--spacing-md)' :
                size === 'md' ? '10px var(--spacing-lg)' : 'var(--spacing-md) var(--spacing-xl)',
        transition: 'var(--transition-all)',
        boxShadow: 'var(--box-shadow-sm)',
        border: 'var(--border-width-thin) solid transparent',
      };

      // Couleurs selon la variante
      switch (variant) {
        case 'primary':
          styles.backgroundColor = 'var(--color-primary)';
          styles.color = 'white';
          break;
        case 'secondary':
          styles.backgroundColor = 'var(--color-secondary)';
          styles.color = 'white';
          break;
        case 'danger':
          styles.backgroundColor = 'var(--color-error)';
          styles.color = 'white';
          break;
        case 'outline':
          styles.backgroundColor = 'var(--color-surface)';
          styles.color = 'var(--color-text)';
          styles.borderColor = 'var(--color-border)';
          break;
        case 'ghost':
          styles.backgroundColor = 'transparent';
          styles.color = 'var(--color-text)';
          styles.boxShadow = 'none';
          break;
      }

      return styles;
    };
    
    return (
      <button 
        ref={ref}
        className={clsx(baseClasses, className)}
        style={getButtonStyles()}
        disabled={disabled || loading}
        aria-disabled={disabled || loading}
        aria-busy={loading}
        {...props}
      >
        {loading && (
          <>
            <Loader2 
              className="animate-spin" 
              style={{ marginRight: 'var(--spacing-sm)', width: '16px', height: '16px' }} 
              aria-hidden="true" 
            />
            <span className="sr-only">Chargement en cours...</span>
          </>
        )}
        {leftIcon && !loading && (
          <span style={{ marginRight: 'var(--spacing-sm)' }} aria-hidden="true">
            {leftIcon}
          </span>
        )}
        {children}
        {rightIcon && (
          <span style={{ marginLeft: 'var(--spacing-sm)' }} aria-hidden="true">
            {rightIcon}
          </span>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
