import React from 'react';
import { clsx } from 'clsx';

interface TypographyProps {
  children: React.ReactNode;
  variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'body' | 'caption' | 'overline';
  color?: 'primary' | 'secondary' | 'muted' | 'error' | 'success' | 'warning';
  align?: 'left' | 'center' | 'right' | 'justify';
  weight?: 'light' | 'regular' | 'medium' | 'semibold' | 'bold';
  className?: string;
  as?: React.ElementType;
}

const Typography: React.FC<TypographyProps> = ({
  children,
  variant = 'body',
  color = 'primary',
  align = 'left',
  weight,
  className,
  as
}) => {
  // Styles basés sur les design tokens
  const getTypographyStyles = (): React.CSSProperties => {
    const styles: React.CSSProperties = {
      fontFamily: 'var(--font-family-primary)',
      textAlign: align,
      margin: 0,
    };

    // Variantes de taille et style
    switch (variant) {
      case 'h1':
        styles.fontSize = 'var(--font-size-4xl)';
        styles.fontWeight = weight || 'var(--font-weight-bold)';
        styles.lineHeight = 'var(--line-height-tight)';
        styles.fontFamily = 'var(--font-family-display)';
        break;
      case 'h2':
        styles.fontSize = 'var(--font-size-3xl)';
        styles.fontWeight = weight || 'var(--font-weight-bold)';
        styles.lineHeight = 'var(--line-height-tight)';
        styles.fontFamily = 'var(--font-family-display)';
        break;
      case 'h3':
        styles.fontSize = 'var(--font-size-2xl)';
        styles.fontWeight = weight || 'var(--font-weight-semibold)';
        styles.lineHeight = 'var(--line-height-tight)';
        styles.fontFamily = 'var(--font-family-display)';
        break;
      case 'h4':
        styles.fontSize = 'var(--font-size-xl)';
        styles.fontWeight = weight || 'var(--font-weight-semibold)';
        styles.lineHeight = 'var(--line-height-tight)';
        styles.fontFamily = 'var(--font-family-display)';
        break;
      case 'h5':
        styles.fontSize = 'var(--font-size-lg)';
        styles.fontWeight = weight || 'var(--font-weight-semibold)';
        styles.lineHeight = 'var(--line-height-normal)';
        styles.fontFamily = 'var(--font-family-display)';
        break;
      case 'h6':
        styles.fontSize = 'var(--font-size-md)';
        styles.fontWeight = weight || 'var(--font-weight-semibold)';
        styles.lineHeight = 'var(--line-height-normal)';
        styles.fontFamily = 'var(--font-family-display)';
        break;
      case 'caption':
        styles.fontSize = 'var(--font-size-sm)';
        styles.fontWeight = weight || 'var(--font-weight-regular)';
        styles.lineHeight = 'var(--line-height-normal)';
        break;
      case 'overline':
        styles.fontSize = 'var(--font-size-xs)';
        styles.fontWeight = weight || 'var(--font-weight-medium)';
        styles.lineHeight = 'var(--line-height-normal)';
        styles.textTransform = 'uppercase';
        styles.letterSpacing = '0.1em';
        break;
      case 'body':
      default:
        styles.fontSize = 'var(--font-size-base)';
        styles.fontWeight = weight || 'var(--font-weight-regular)';
        styles.lineHeight = 'var(--line-height-normal)';
        break;
    }

    // Couleurs
    switch (color) {
      case 'primary':
        styles.color = 'var(--color-text)';
        break;
      case 'secondary':
        styles.color = 'var(--color-text-secondary)';
        break;
      case 'muted':
        styles.color = 'var(--color-text-muted)';
        break;
      case 'error':
        styles.color = 'var(--color-error)';
        break;
      case 'success':
        styles.color = 'var(--color-success)';
        break;
      case 'warning':
        styles.color = 'var(--color-warning)';
        break;
    }

    return styles;
  };

  // Déterminer l'élément HTML à utiliser
  const getComponent = () => {
    if (as) return as;
    
    switch (variant) {
      case 'h1': return 'h1';
      case 'h2': return 'h2';
      case 'h3': return 'h3';
      case 'h4': return 'h4';
      case 'h5': return 'h5';
      case 'h6': return 'h6';
      case 'caption':
      case 'overline':
        return 'span';
      case 'body':
      default:
        return 'p';
    }
  };

  const Component = getComponent();

  return (
    <Component 
      className={clsx(className)}
      style={getTypographyStyles()}
    >
      {children}
    </Component>
  );
};

export default Typography;
