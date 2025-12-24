import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import type { UserRoleType, User } from "../../types/auth";
import LoadingSpinner from "../ui/LoadingSpinner";

// ============================================
// MODE DEMO - Accès direct sans authentification
// ============================================
const DEMO_MODE = import.meta.env.VITE_DEMO_MODE === "true";

// Utilisateurs mock pour le mode démo
const DEMO_USERS: Record<number, User> = {
  12: {
    // SUPERADMIN
    id: 1,
    email: "superadmin@demo.com",
    role: 12,
    first_name: "Super",
    last_name: "Admin",
    is_active: true,
    tenant_id: "global",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    roles: [
      { id: 1, nom: "SUPERADMIN", niveau_hierarchique: 12, permissions: [] },
    ],
    ecoles: [],
  },
  11: {
    // ADMIN_ECOLE
    id: 2,
    email: "admin@ecole-demo.com",
    role: 11,
    first_name: "Admin",
    last_name: "École",
    is_active: true,
    tenant_id: "ecole-demo",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    roles: [
      { id: 2, nom: "ADMIN_ECOLE", niveau_hierarchique: 11, permissions: [] },
    ],
    ecoles: [
      {
        id: 1,
        user_id: 2,
        ecole_id: 1,
        role_id: 2,
        is_active: true,
        created_at: new Date().toISOString(),
      },
    ],
  },
  10: {
    // DIRECTEUR
    id: 3,
    email: "directeur@ecole-demo.com",
    role: 10,
    first_name: "Jean",
    last_name: "Directeur",
    is_active: true,
    tenant_id: "ecole-demo",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    roles: [
      { id: 3, nom: "DIRECTEUR", niveau_hierarchique: 10, permissions: [] },
    ],
    ecoles: [
      {
        id: 1,
        user_id: 3,
        ecole_id: 1,
        role_id: 3,
        is_active: true,
        created_at: new Date().toISOString(),
      },
    ],
  },
  3: {
    // ENSEIGNANT
    id: 4,
    email: "enseignant@ecole-demo.com",
    role: 3,
    first_name: "Marie",
    last_name: "Enseignante",
    is_active: true,
    tenant_id: "ecole-demo",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    roles: [
      { id: 4, nom: "ENSEIGNANT", niveau_hierarchique: 3, permissions: [] },
    ],
    ecoles: [
      {
        id: 1,
        user_id: 4,
        ecole_id: 1,
        role_id: 4,
        is_active: true,
        created_at: new Date().toISOString(),
      },
    ],
  },
};

// Fonction pour déterminer le rôle selon le chemin URL
const getRoleFromPath = (pathname: string): number => {
  if (pathname.startsWith("/superadmin")) return 12;
  if (pathname.startsWith("/admin-ecole")) return 11;
  if (pathname.startsWith("/directeur")) return 10;
  if (pathname.startsWith("/comptable")) return 9;
  if (pathname.startsWith("/secretaire")) return 8;
  if (pathname.startsWith("/discipline")) return 7;
  if (pathname.startsWith("/etudes")) return 6;
  if (pathname.startsWith("/prefet")) return 5;
  if (pathname.startsWith("/titulaire")) return 4;
  if (pathname.startsWith("/enseignant")) return 3;
  if (pathname.startsWith("/parent")) return 2;
  if (pathname.startsWith("/eleve")) return 1;
  return 12; // Par défaut SuperAdmin
};

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: UserRoleType;
  requiredRoles?: UserRoleType[];
  requiredPermission?: string;
  requiredSchoolAccess?: number;
  fallbackPath?: string;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requiredRole,
  requiredRoles,
  requiredPermission,
  requiredSchoolAccess,
  fallbackPath = "/unauthorized",
}) => {
  const { user, loading, isAuthenticated, hasRole, hasSchoolAccess } =
    useAuth();
  const location = useLocation();

  // ============================================
  // MODE DEMO - Bypass complet de l'authentification
  // ============================================
  if (DEMO_MODE) {
    console.log("🎮 MODE DEMO ACTIVÉ - Accès direct autorisé");
    return <>{children}</>;
  }

  // Afficher le loading pendant la vérification
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <LoadingSpinner size="lg" text="Vérification de vos accès..." />
      </div>
    );
  }

  // Si pas authentifié, rediriger vers login
  if (!isAuthenticated || !user) {
    console.log("🚫 ProtectedRoute: Utilisateur non authentifié");
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Vérifier le rôle requis (niveau hiérarchique)
  if (requiredRole !== undefined && user.role < requiredRole) {
    console.warn(
      `⚠️ ProtectedRoute: Rôle insuffisant. Requis: ${requiredRole}, Actuel: ${user.role}`
    );
    return <Navigate to={fallbackPath} replace />;
  }

  // Vérifier si l'utilisateur a l'un des rôles requis
  if (requiredRoles && requiredRoles.length > 0) {
    const hasRequiredRole = requiredRoles.some((role) => user.role >= role);
    if (!hasRequiredRole) {
      console.warn("⚠️ ProtectedRoute: Aucun des rôles requis");
      return <Navigate to={fallbackPath} replace />;
    }
  }

  // Vérifier la permission requise
  if (requiredPermission && !hasRole(requiredPermission)) {
    console.warn(
      `⚠️ ProtectedRoute: Permission manquante: ${requiredPermission}`
    );
    return <Navigate to={fallbackPath} replace />;
  }

  // Vérifier l'accès à l'école
  if (
    requiredSchoolAccess !== undefined &&
    !hasSchoolAccess(requiredSchoolAccess)
  ) {
    console.warn(
      `⚠️ ProtectedRoute: Accès école refusé: ${requiredSchoolAccess}`
    );
    return <Navigate to={fallbackPath} replace />;
  }

  // Utilisateur autorisé
  console.log("✅ ProtectedRoute: Accès autorisé");
  return <>{children}</>;
};

// Composant pour les routes SUPERADMIN uniquement
export const SuperAdminRoute: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return <ProtectedRoute requiredRole={12}>{children}</ProtectedRoute>;
};

// Composant pour les routes ADMIN+ (ADMIN_ECOLE et plus)
export const AdminRoute: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => <ProtectedRoute requiredRole={11}>{children}</ProtectedRoute>;

// Composant pour les routes DIRECTEUR+ (DIRECTEUR et plus)
export const DirecteurRoute: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => <ProtectedRoute requiredRole={10}>{children}</ProtectedRoute>;

// Composant pour les routes ENSEIGNANT+ (ENSEIGNANT et plus)
export const EnseignantRoute: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => <ProtectedRoute requiredRole={3}>{children}</ProtectedRoute>;

export default ProtectedRoute;
