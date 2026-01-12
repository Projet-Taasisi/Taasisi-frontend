import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import type { UserRoleType } from "../../types/auth";
import { LoadingSpinner } from "../ui/LoadingSpinner";

// ============================================
// MODE DEMO - Accès direct sans authentification
// ============================================
const DEMO_MODE = import.meta.env.VITE_DEMO_MODE === "true";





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
