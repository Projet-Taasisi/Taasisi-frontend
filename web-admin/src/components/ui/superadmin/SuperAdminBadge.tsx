import React from 'react';
import { clsx } from 'clsx';
import { superAdminClasses } from '../../../styles/superadmin-theme';

interface SuperAdminBadgeProps {
  variant?: 'primary' | 'success' | 'warning' | 'error' | 'crown' | 'neutral' | 'info' | 'default' | 'accent';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  className?: string;
  icon?: React.ComponentType<{ className?: string }>;
}

export const SuperAdminBadge: React.FC<SuperAdminBadgeProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  className,
  icon: Icon,
}) => {
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-0.5 text-xs',
    lg: 'px-3 py-1 text-sm',
  };

  return (
    <span
      className={clsx(
        superAdminClasses.badge.base,
        superAdminClasses.badge[variant],
        sizeClasses[size],
        className
      )}
    >
      {Icon && <Icon className="w-3.5 h-3.5 mr-1" />}
      {children}
    </span>
  );
};
