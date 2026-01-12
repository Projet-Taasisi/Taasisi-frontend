import React from 'react';
import { adminEcoleClasses } from '../../../styles/admin-ecole-theme';

interface AdminEcoleBadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'success' | 'warning' | 'error' | 'info' | 'school' | 'neutral';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ComponentType<{ className?: string }>;
  className?: string;
}

export const AdminEcoleBadge: React.FC<AdminEcoleBadgeProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  className = '',
}) => {
  const baseClasses = adminEcoleClasses.badge.base;
  
  const variantClasses = {
    primary: adminEcoleClasses.badge.primary,
    success: adminEcoleClasses.badge.success,
    warning: adminEcoleClasses.badge.warning,
    error: adminEcoleClasses.badge.error,
    info: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300',
    school: adminEcoleClasses.badge.school,
    neutral: 'bg-slate-100 text-slate-800 dark:bg-slate-900/20 dark:text-slate-300',
  };
  
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-0.5 text-sm',
    lg: 'px-3 py-1 text-base',
  };

  return (
    <span className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}>
      {Icon && <Icon className="w-3 h-3 mr-1" />}
      {children}
    </span>
  );
};


