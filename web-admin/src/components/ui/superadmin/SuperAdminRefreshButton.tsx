import React, { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { clsx } from 'clsx';
import { superAdminClasses } from '../../../styles/superadmin-theme';

interface SuperAdminRefreshButtonProps {
  children?: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'crown' | 'accent' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void | Promise<void>;
  className?: string;
  refreshAction?: () => Promise<void> | void;
}

const SuperAdminRefreshButton: React.FC<SuperAdminRefreshButtonProps> = ({
  variant = 'outline',
  size = 'md',
  loading: externalLoading = false,
  children = 'Actualiser',
  className,
  disabled,
  onClick,
  refreshAction,
  ...props
}) => {
  const [isRefreshing, setIsRefreshing] = useState(false);

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  const buttonVariants = {
    primary: superAdminClasses.button.primary,
    secondary: superAdminClasses.button.secondary,
    success: 'bg-green-600 hover:bg-green-700 text-white',
    warning: 'bg-yellow-600 hover:bg-yellow-700 text-white',
    error: 'bg-red-600 hover:bg-red-700 text-white',
    crown: superAdminClasses.button.crown,
    accent: superAdminClasses.button.accent,
    outline: 'border border-gray-300 bg-white hover:bg-gray-50 text-gray-700',
  };

  const isLoading = isRefreshing || externalLoading;

  const handleClick = async () => {
    if (isLoading || disabled) return;

    setIsRefreshing(true);
    
    try {
      if (refreshAction) {
        await refreshAction();
      } else if (onClick) {
        await onClick();
      } else {
        // Default behavior: reload page
        window.location.reload();
      }
    } catch (error) {
      console.error('Erreur lors du rafraîchissement:', error);
    } finally {
      setIsRefreshing(false);
    }
  };

  return (
    <button
      className={clsx(
        superAdminClasses.button.base,
        buttonVariants[variant],
        sizeClasses[size],
        isLoading && 'opacity-75 cursor-not-allowed',
        disabled && 'opacity-50 cursor-not-allowed',
        className
      )}
      disabled={isLoading || disabled}
      onClick={handleClick}
      {...props}
    >
      <RefreshCw 
        className={clsx(
          'w-5 h-5 mr-2',
          isLoading && 'animate-spin'
        )} 
      />
      {children}
    </button>
  );
};

export { SuperAdminRefreshButton };
export default SuperAdminRefreshButton;
