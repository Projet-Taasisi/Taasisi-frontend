import React from 'react';
import { clsx } from 'clsx';
import { AlertTriangle, CheckCircle, Info, X, XCircle } from 'lucide-react';
import { superAdminClasses } from '../../../styles/superadmin-theme';

interface SuperAdminAlertProps {
  variant?: 'info' | 'success' | 'warning' | 'error';
  title?: string;
  children: React.ReactNode;
  className?: string;
  dismissible?: boolean;
  onDismiss?: () => void;
  icon?: React.ComponentType<{ className?: string }>;
}

export const SuperAdminAlert: React.FC<SuperAdminAlertProps> = ({
  variant = 'info',
  title,
  children,
  className,
  dismissible = false,
  onDismiss,
  icon: customIcon,
}) => {
  const icons = {
    info: Info,
    success: CheckCircle,
    warning: AlertTriangle,
    error: XCircle,
  };

  const Icon = customIcon || icons[variant];

  return (
    <div
      className={clsx(
        superAdminClasses.alert.base,
        superAdminClasses.alert[variant],
        className
      )}
    >
      <div className="flex items-start">
        <Icon className="w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
        <div className="flex-1">
          {title && (
            <h4 className="font-medium mb-1">
              {title}
            </h4>
          )}
          <div className="text-sm">
            {children}
          </div>
        </div>
        {dismissible && (
          <button
            onClick={onDismiss}
            className="ml-3 flex-shrink-0 p-1 rounded-md hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  );
};



