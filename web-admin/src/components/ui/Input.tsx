import React from 'react';
import { clsx } from 'clsx';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  'aria-label'?: string;
  'aria-describedby'?: string;
  'aria-invalid'?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ 
    label, 
    error, 
    helperText, 
    required = false, 
    leftIcon, 
    rightIcon, 
    size = 'md',
    className,
    id,
    ...props 
  }, ref) => {
    const helper = helperText;
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
    
    // Styles basés sur les design tokens
    const getInputStyles = (): React.CSSProperties => {
      const styles: React.CSSProperties = {
        width: '100%',
        backgroundColor: 'var(--color-surface)',
        border: 'var(--border-width-thin) solid var(--color-border)',
        borderRadius: 'var(--border-radius-md)',
        fontSize: 'var(--font-size-sm)',
        fontFamily: 'var(--font-family-primary)',
        color: 'var(--color-text)',
        transition: 'var(--transition-all)',
        outline: 'none',
      };

      // Tailles basées sur les tokens
      switch (size) {
        case 'sm':
          styles.height = 'var(--input-height-sm)';
          styles.padding = `0 var(--spacing-sm)`;
          break;
        case 'lg':
          styles.height = 'var(--input-height-lg)';
          styles.padding = `0 var(--spacing-md)`;
          break;
        case 'md':
        default:
          styles.height = 'var(--input-height-md)';
          styles.padding = `0 var(--spacing-md)`;
          break;
      }

      // Ajustement pour les icônes
      if (leftIcon) {
        styles.paddingLeft = 'var(--spacing-xl)';
      }
      if (rightIcon) {
        styles.paddingRight = 'var(--spacing-xl)';
      }

      return styles;
    };

    const getLabelStyles = (): React.CSSProperties => ({
      display: 'block',
      fontSize: 'var(--font-size-sm)',
      fontWeight: 'var(--font-weight-medium)',
      color: 'var(--color-text)',
      marginBottom: 'var(--spacing-xs)',
    });

    const getHelperStyles = (isError: boolean = false): React.CSSProperties => ({
      fontSize: 'var(--font-size-sm)',
      color: isError ? 'var(--color-error)' : 'var(--color-text-muted)',
      marginTop: 'var(--spacing-xs)',
    });
    
    return (
      <div style={{ marginBottom: 'var(--spacing-md)' }}>
        {label && (
          <label 
            htmlFor={inputId}
            style={getLabelStyles()}
          >
            {label} {required && <span style={{ color: 'var(--color-error)' }}>*</span>}
          </label>
        )}
        
        <div style={{ position: 'relative' }}>
          {leftIcon && (
            <div style={{
              position: 'absolute',
              left: 'var(--spacing-sm)',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--color-text-muted)',
              pointerEvents: 'none',
              zIndex: 1,
            }}>
              {leftIcon}
            </div>
          )}
          
          <input
            ref={ref}
            id={inputId}
            className={clsx("focus-ring", className)}
            style={{
              ...getInputStyles(),
              ...(error && {
                borderColor: 'var(--color-error)',
                boxShadow: '0 0 0 3px rgba(217, 48, 37, 0.1)',
              }),
            }}
            onFocus={(e) => {
              e.target.style.borderColor = 'var(--color-primary)';
              e.target.style.boxShadow = '0 0 0 3px rgba(0, 121, 107, 0.1)';
            }}
            onBlur={(e) => {
              if (!error) {
                e.target.style.borderColor = 'var(--color-border)';
                e.target.style.boxShadow = 'none';
              }
            }}
            aria-describedby={
              error ? `${inputId}-error` : helper ? `${inputId}-helper` : undefined
            }
            aria-invalid={error ? 'true' : 'false'}
            {...props}
          />
          
          {rightIcon && (
            <div style={{
              position: 'absolute',
              right: 'var(--spacing-sm)',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--color-text-muted)',
              pointerEvents: 'none',
            }}>
              {rightIcon}
            </div>
          )}
        </div>
        
        {error && (
          <p id={`${inputId}-error`} style={getHelperStyles(true)} role="alert">
            {error}
          </p>
        )}
        
        {helper && !error && (
          <p id={`${inputId}-helper`} style={getHelperStyles()}>
            {helper}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;
