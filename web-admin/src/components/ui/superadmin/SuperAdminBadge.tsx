import React from 'react';
import { clsx } from 'clsx';
import { superAdminClasses } from '../../../styles/superadmin-theme';

interface SuperAdminBadgeProps {
  variant?: 'primary' | 'success' | 'warning' | 'error' | 'crown';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  className?: string;
  icon?: React.ReactNode;
}

const SuperAdminBadge: React.FC<SuperAdminBadgeProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  className,
  icon,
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
      {icon && <span className="mr-1">{icon}</span>}
      {children}
    </span>
  );
};

export { SuperAdminBadge };
export default SuperAdminBadge;
