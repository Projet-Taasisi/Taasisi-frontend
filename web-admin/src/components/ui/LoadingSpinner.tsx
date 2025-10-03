import React from 'react';
import { clsx } from 'clsx';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  color?: 'primary' | 'secondary' | 'white';
  className?: string;
  text?: string;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ 
  size = 'md', 
  color = 'primary',
  className = '',
  text = 'Chargement...'
}) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
    xl: 'w-12 h-12'
  };

  const colorClasses = {
    primary: 'text-blue-600',
    secondary: 'text-gray-600',
    white: 'text-white'
  };

  return (
    <div className={clsx('flex flex-col items-center justify-center p-8', className)}>
      <div className="relative">
        <div 
          className={clsx(
            'animate-spin rounded-full border-2 border-transparent',
            sizeClasses[size],
            colorClasses[color]
          )}
          style={{
            borderTopColor: 'currentColor',
            borderRightColor: 'currentColor'
          }}
        />
        <div 
          className={clsx(
            'absolute inset-0 animate-ping rounded-full border-2 border-transparent opacity-20',
            sizeClasses[size],
            colorClasses[color]
          )}
          style={{
            borderTopColor: 'currentColor',
            borderRightColor: 'currentColor'
          }}
        />
      </div>
      {text && (
        <p className={clsx(
          'mt-4 text-sm font-medium animate-pulse',
          colorClasses[color]
        )}>
          {text}
        </p>
      )}
    </div>
  );
};

export default LoadingSpinner;
