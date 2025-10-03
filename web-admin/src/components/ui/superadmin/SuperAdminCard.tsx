import React from 'react';
import { clsx } from 'clsx';
import { superAdminClasses } from '../../../styles/superadmin-theme';

interface SuperAdminCardProps {
  variant?: 'base' | 'elevated' | 'interactive';
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

const SuperAdminCard: React.FC<SuperAdminCardProps> = ({
  variant = 'base',
  children,
  className,
  onClick,
}) => {
  return (
    <div
      className={clsx(
        superAdminClasses.card[variant],
        'p-6',
        onClick && 'cursor-pointer',
        className
      )}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export { SuperAdminCard };
export default SuperAdminCard;
