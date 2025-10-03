import React from 'react';
import { adminEcoleClasses } from '../../../styles/admin-ecole-theme';

interface AdminEcoleStatsProps {
  title: string;
  value: string | number;
  icon: React.ComponentType<{ className?: string }>;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  className?: string;
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'error';
}

export const AdminEcoleStats: React.FC<AdminEcoleStatsProps> = ({
  title,
  value,
  icon: Icon,
  trend,
  className = '',
  variant = 'default',
}) => {
  const iconBgClasses = {
    default: 'bg-blue-100 text-blue-600',
    primary: 'bg-blue-100 text-blue-600',
    success: 'bg-green-100 text-green-600',
    warning: 'bg-orange-100 text-orange-600',
    error: 'bg-red-100 text-red-600',
  };

  return (
    <div className={`${adminEcoleClasses.card.elevated} p-6 ${className}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-600 dark:text-slate-400">{title}</p>
          <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{value}</p>
          {trend && (
            <p className={`text-sm mt-1 ${
              trend.isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
            }`}>
              {trend.isPositive ? '+' : ''}{trend.value}%
            </p>
          )}
        </div>
        <div className={`p-3 rounded-lg ${iconBgClasses[variant]}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
};

export default AdminEcoleStats;
