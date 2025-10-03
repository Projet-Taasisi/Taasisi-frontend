import React, { useEffect } from 'react';
import { clsx } from 'clsx';
import { X } from 'lucide-react';
import Button from './Button';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  children: React.ReactNode;
  footer?: React.ReactNode;
  closeOnOverlayClick?: boolean;
}

const Modal: React.FC<ModalProps> = ({ 
  isOpen, 
  onClose, 
  title, 
  size = 'md', 
  children, 
  footer,
  closeOnOverlayClick = true 
}) => {
  // Gestion de l'échappement
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;
  
  // Styles basés sur les design tokens
  const getModalStyles = (): React.CSSProperties => {
    const styles: React.CSSProperties = {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 'var(--z-modal)',
      overflowY: 'auto',
    };
    return styles;
  };

  const getOverlayStyles = (): React.CSSProperties => ({
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    transition: 'var(--transition-normal)',
    zIndex: 'var(--z-modal-backdrop)',
  });

  const getContentStyles = (): React.CSSProperties => {
    const baseStyles: React.CSSProperties = {
      position: 'relative',
      backgroundColor: 'var(--color-surface)',
      borderRadius: 'var(--border-radius-lg)',
      boxShadow: 'var(--box-shadow-2xl)',
      width: '100%',
      transform: 'scale(1)',
      transition: 'var(--transition-all)',
      zIndex: 'var(--z-modal)',
    };

    // Tailles basées sur les tokens
    switch (size) {
      case 'sm':
        baseStyles.maxWidth = '28rem'; // 448px
        break;
      case 'lg':
        baseStyles.maxWidth = '42rem'; // 672px
        break;
      case 'xl':
        baseStyles.maxWidth = '56rem'; // 896px
        break;
      case 'md':
      default:
        baseStyles.maxWidth = '32rem'; // 512px
        break;
    }

    return baseStyles;
  };

  const getHeaderStyles = (): React.CSSProperties => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 'var(--spacing-lg)',
    borderBottom: 'var(--border-width-thin) solid var(--color-border)',
  });

  const getTitleStyles = (): React.CSSProperties => ({
    fontSize: 'var(--font-size-lg)',
    fontWeight: 'var(--font-weight-semibold)',
    color: 'var(--color-text)',
    fontFamily: 'var(--font-family-display)',
  });

  const getContentBodyStyles = (): React.CSSProperties => ({
    padding: 'var(--spacing-lg)',
  });

  const getFooterStyles = (): React.CSSProperties => ({
    padding: `var(--spacing-md) var(--spacing-lg)`,
    borderTop: 'var(--border-width-thin) solid var(--color-border)',
    backgroundColor: 'var(--color-background)',
    borderBottomLeftRadius: 'var(--border-radius-lg)',
    borderBottomRightRadius: 'var(--border-radius-lg)',
  });
  
  const handleOverlayClick = (event: React.MouseEvent) => {
    if (event.target === event.currentTarget && closeOnOverlayClick) {
      onClose();
    }
  };
  
  return (
    <div 
      style={getModalStyles()}
      role="dialog" 
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div 
        className="flex min-h-screen items-center justify-center"
        style={{ padding: 'var(--spacing-md)' }}
        onClick={handleOverlayClick}
      >
        <div style={getOverlayStyles()} />
        
        <div style={getContentStyles()}>
          {/* Header */}
          <div style={getHeaderStyles()}>
            <h3 
              id="modal-title"
              style={getTitleStyles()}
            >
              {title}
            </h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              aria-label="Fermer la modal"
            >
              <X style={{ width: '20px', height: '20px' }} />
            </Button>
          </div>
          
          {/* Content */}
          <div style={getContentBodyStyles()}>
            {children}
          </div>
          
          {/* Footer */}
          {footer && (
            <div style={getFooterStyles()}>
              {footer}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Modal;
