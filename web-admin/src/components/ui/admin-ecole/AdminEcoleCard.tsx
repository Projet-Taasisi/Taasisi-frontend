import React from 'react';
import { adminEcoleClasses } from '../../../styles/admin-ecole-theme';

interface AdminEcoleCardProps {
  children: React.ReactNode;
  title?: string;
  icon?: React.ComponentType<{ className?: string }>;
  className?: string;
  onClick?: () => void;
  variant?: 'base' | 'elevated' | 'interactive';
}

export const AdminEcoleCard: React.FC<AdminEcoleCardProps> = ({
  children,
  title,
  icon: Icon,
  className = '',
  onClick,
  variant = 'base',
}) => {
  const variantClasses = {
    base: adminEcoleClasses.card.base,
    elevated: adminEcoleClasses.card.elevated,
    interactive: adminEcoleClasses.card.interactive,
  };

  const cardClasses = onClick ? variantClasses.interactive : variantClasses[variant];

  return (
    <div
      className={`${cardClasses} p-6 ${className}`}
      onClick={onClick}
    >
      {(title || Icon) && (
        <div className="flex items-center mb-4">
          {Icon && <Icon className="w-5 h-5 text-blue-600 mr-2" />}
          {title && <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>}
        </div>
      )}
      {children}
    </div>
  );
};

export default AdminEcoleCard;
