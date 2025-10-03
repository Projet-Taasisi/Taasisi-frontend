import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import type { UserRoleType } from '../../types/auth';

interface PermissionGuardProps {
  children: React.ReactNode;
  requiredRoles?: UserRoleType[];
  requiredPermissions?: string[];
  fallback?: React.ReactNode;
  showFallback?: boolean;
}

const PermissionGuard: React.FC<PermissionGuardProps> = ({
  children,
  requiredRoles = [],
  requiredPermissions = [],
  fallback = null,
  showFallback = true
}) => {
  const { user } = useAuth();

  if (!user) {
    return showFallback ? fallback : null;
  }

  // Check role-based permissions
  const hasRoleAccess = requiredRoles.length === 0 || requiredRoles.includes(user.role);

  // Check specific permissions
  const hasPermissionAccess = requiredPermissions.length === 0 || 
    requiredPermissions.every(permission => 
      user.permissions?.includes(permission) || false
    );

  if (hasRoleAccess && hasPermissionAccess) {
    return <>{children}</>;
  }

  return showFallback ? fallback : null;
};

export default PermissionGuard;
