import React from 'react';
import { clsx } from 'clsx';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  hover?: boolean;
}

const Card: React.FC<CardProps> = ({ 
  children, 
  className = '', 
  padding = 'md',
  hover = false
}) => {
  // Styles basés sur les design tokens
  const getCardStyles = (): React.CSSProperties => {
    const styles: React.CSSProperties = {
      backgroundColor: 'var(--color-surface)',
      borderRadius: 'var(--border-radius-lg)',
      border: 'var(--border-width-thin) solid var(--color-border)',
      boxShadow: 'var(--box-shadow-sm)',
      transition: 'var(--transition-all)',
    };

    // Padding basé sur les tokens
    switch (padding) {
      case 'sm':
        styles.padding = 'var(--spacing-md)';
        break;
      case 'md':
        styles.padding = 'var(--spacing-lg)';
        break;
      case 'lg':
        styles.padding = 'var(--spacing-xl)';
        break;
      case 'none':
      default:
        styles.padding = '0';
        break;
    }

    return styles;
  };

  return (
    <div 
      className={clsx(
        "transition-all",
        hover && "hover:-translate-y-1",
        className
      )}
      style={getCardStyles()}
      onMouseEnter={hover ? (e) => {
        e.currentTarget.style.boxShadow = 'var(--box-shadow-lg)';
        e.currentTarget.style.borderColor = 'var(--color-primary-light)';
      } : undefined}
      onMouseLeave={hover ? (e) => {
        e.currentTarget.style.boxShadow = 'var(--box-shadow-sm)';
        e.currentTarget.style.borderColor = 'var(--color-border)';
      } : undefined}
    >
      {children}
    </div>
  );
};

export default Card;
