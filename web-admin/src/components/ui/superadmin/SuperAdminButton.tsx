import React from 'react';
import { clsx } from 'clsx';
import { superAdminClasses } from '../../../styles/superadmin-theme';

interface SuperAdminButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'crown' | 'accent' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  icon?: React.ComponentType<{ className?: string }>;
  fullWidth?: boolean;
}

export const SuperAdminButton: React.FC<SuperAdminButtonProps> = ({
  variant = 'primary',
  size = 'md',
  loading = false,
  icon,
  children,
  className,
  disabled,
  fullWidth = false,
  ...props
}) => {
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
    outline: superAdminClasses.button.outline,
    ghost: superAdminClasses.button.ghost,
  };

  return (
    <button
      className={clsx(
        superAdminClasses.button.base,
        buttonVariants[variant],
        sizeClasses[size],
        fullWidth && 'w-full',
        loading && 'opacity-75 cursor-not-allowed',
        disabled && 'opacity-50 cursor-not-allowed',
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <svg className="animate-spin -ml-1 mr-2 h-5 w-5" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      )}
      {!loading && icon && React.createElement(icon, { className: "w-5 h-5 mr-2" })}
      {children}
    </button>
  );
};
