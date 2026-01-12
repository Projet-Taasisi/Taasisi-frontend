import React from 'react';
import { clsx } from 'clsx';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface SuperAdminStatsProps {
  title: string;
  value: string | number;
  change?: {
    value: number;
    type: 'increase' | 'decrease' | 'neutral';
    period?: string;
  };
  icon?: React.ComponentType<{ className?: string }>;
  className?: string;
  variant?: 'default' | 'crown' | 'success' | 'warning' | 'error' | 'info' | 'accent';
  subtitle?: string;
}

export const SuperAdminStats: React.FC<SuperAdminStatsProps> = ({
  title,
  value,
  change,
  icon: Icon,
  className,
  variant = 'default',
  subtitle,
}) => {
  const variantClasses = {
    default: 'bg-blue-50 dark:bg-blue-900/20',
    crown: 'bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20',
    success: 'bg-green-50 dark:bg-green-900/20',
    warning: 'bg-orange-50 dark:bg-orange-900/20',
    error: 'bg-red-50 dark:bg-red-900/20',
    info: 'bg-blue-50 dark:bg-blue-900/20',
    accent: 'bg-purple-50 dark:bg-purple-900/20',
  };

  const iconClasses = {
    default: 'text-blue-600 dark:text-blue-400',
    crown: 'text-orange-600 dark:text-orange-400',
    success: 'text-green-600 dark:text-green-400',
    warning: 'text-orange-600 dark:text-orange-400',
    error: 'text-red-600 dark:text-red-400',
    info: 'text-blue-600 dark:text-blue-400',
    accent: 'text-purple-600 dark:text-purple-400',
  };

  const getTrendIcon = () => {
    if (!change) return null;
    
    switch (change.type) {
      case 'increase':
        return <TrendingUp className="w-5 h-5" />;
      case 'decrease':
        return <TrendingDown className="w-5 h-5" />;
      default:
        return <Minus className="w-5 h-5" />;
    }
  };

  const getTrendColor = () => {
    if (!change) return '';
    
    switch (change.type) {
      case 'increase':
        return 'text-green-600 dark:text-green-400';
      case 'decrease':
        return 'text-red-600 dark:text-red-400';
      default:
        return 'text-slate-500 dark:text-slate-400';
    }
  };

  return (
    <div className={clsx(
      'bg-white dark:bg-slate-800 rounded-xl shadow-sm p-6 border border-slate-200 dark:border-slate-700',
      className
    )}>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">
            {title}
          </p>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">
            {value}
          </p>
          {change && (
            <div className={clsx(
              'flex items-center space-x-1 mt-2 text-sm',
              getTrendColor()
            )}>
              {getTrendIcon()}
              <span>
                {change.value > 0 ? '+' : ''}{change.value}%
              </span>
              {change.period && (
                <span className="text-slate-500 dark:text-slate-400">
                  {change.period}
                </span>
              )}
            </div>
          )}
          {subtitle && (
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              {subtitle}
            </p>
          )}
        </div>
        
        {Icon && (
          <div className={clsx(
            'p-3 rounded-lg',
            variantClasses[variant]
          )}>
            <div className={iconClasses[variant]}>
              <Icon className="w-6 h-6" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};



