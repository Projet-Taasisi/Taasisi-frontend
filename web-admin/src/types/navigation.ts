import type { UserRoleType } from './auth';
import type { LucideProps } from 'lucide-react';

export interface NavigationItem {
  id: string;
  label: string;
  path: string;
  icon: React.ComponentType<LucideProps>;
  requiredRoles: UserRoleType[];
  children?: NavigationItem[];
  badge?: string | number;
  description?: string;
}

export interface NavigationSection {
  id: string;
  label: string;
  items: NavigationItem[];
  requiredRoles?: UserRoleType[];
}

export interface NavigationConfig {
  sections: NavigationSection[];
}

// Fonction utilitaire pour filtrer les éléments de navigation selon le rôle
export const filterNavigationByRole = (
  config: NavigationConfig,
  userRole: UserRoleType,
  userRoles: string[] = []
): NavigationConfig => {
  // Fonction pour vérifier si l'utilisateur a accès à un élément
  const hasAccess = (requiredRoles: UserRoleType[]): boolean => {
    if (!requiredRoles || requiredRoles.length === 0) return true;
    
    // Vérifier si le rôle utilisateur correspond à l'un des rôles requis
    return requiredRoles.some(role => 
      role === userRole || userRoles.includes(role.toString())
    );
  };

  return {
    sections: config.sections
      .filter(section => 
        !section.requiredRoles || hasAccess(section.requiredRoles)
      )
      .map(section => ({
        ...section,
        items: section.items.filter(item => 
          hasAccess(item.requiredRoles)
        )
      }))
      .filter(section => section.items.length > 0)
  };
};
