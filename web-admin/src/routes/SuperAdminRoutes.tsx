import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import SuperAdminLayout from '../components/layout/SuperAdminLayout';
import { SuperAdminRoute } from '../components/auth/ProtectedRoute';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';

// Lazy loading des composants SUPERADMIN
const GlobalDashboard = lazy(() => import('../pages/superadmin/GlobalDashboard'));
const SchoolsManagement = lazy(() => import('../pages/superadmin/SchoolsManagement'));
// Pages existantes
const SchoolDetails = lazy(() => import('../pages/superadmin/SchoolDetails'));
const SchoolStats = lazy(() => import('../pages/superadmin/SchoolStats'));
const AdminsManagement = lazy(() => import('../pages/superadmin/AdminsManagement'));
const AdminCreate = lazy(() => import('../pages/superadmin/AdminCreate'));
const SystemMonitoring = lazy(() => import('../pages/superadmin/SystemMonitoring'));
const SystemLogs = lazy(() => import('../pages/superadmin/SystemLogs'));

// Pages nouvellement créées
const SystemPerformance = lazy(() => import('../pages/superadmin/SystemPerformance'));
const GlobalConfiguration = lazy(() => import('../pages/superadmin/GlobalConfiguration'));
const ExternalServices = lazy(() => import('../pages/superadmin/ExternalServices'));
const CommunicationTemplates = lazy(() => import('../pages/superadmin/CommunicationTemplates'));

// Pages de maintenance système
const BackupManager = lazy(() => import('../pages/superadmin/BackupManager'));
const UpdateManager = lazy(() => import('../pages/superadmin/UpdateManager'));
const MaintenanceNotifications = lazy(() => import('../pages/superadmin/MaintenanceNotifications'));
const SystemMaintenancePage = lazy(() => import('../pages/superadmin/SystemMaintenancePage'));

// Pages à créer plus tard
const SchoolCreate = lazy(() => import('../pages/superadmin/SchoolCreate'));
// const SchoolEdit = lazy(() => import('../pages/superladmin/SchoolEdit'));
// const AdminEdit = lazy(() => import('../pages/superadmin/AdminEdit'));
const AdminsPermissions = lazy(() => import('../pages/superadmin/AdminsPermissions'));
const ConsolidatedReports = lazy(() => import('../pages/superadmin/ConsolidatedReports'));
const AnalyticsReports = lazy(() => import('../pages/superadmin/AnalyticsReports'));
const GlobalSettings = lazy(() => import('../pages/superadmin/GlobalSettings'));

// Pages de profil
const Profile = lazy(() => import('../pages/superadmin/Profile'));


const SuperAdminRoutes: React.FC = () => {
  return (
    <SuperAdminRoute>
      <SuperAdminLayout>
        <Suspense fallback={<LoadingSpinner size="lg" text="Chargement de l'interface SUPERADMIN..." />}>
          <Routes>
            {/* Dashboard Global */}
            <Route path="/dashboard/global" element={<GlobalDashboard />} />
            
            {/* Gestion des Écoles */}
            <Route path="/ecoles" element={<SchoolsManagement />} />
            <Route path="/ecoles/:id" element={<SchoolDetails />} />
            <Route path="/ecoles/stats" element={<SchoolStats />} />
            {/* Routes temporairement désactivées */}
            <Route path="/ecoles/create" element={<SchoolCreate />} />
            {/* <Route path="/ecoles/:id/edit" element={<SchoolEdit />} /> */}
            
            {/* Gestion des Admins École */}
            <Route path="/admins-ecoles" element={<AdminsManagement />} />
            <Route path="/admins-ecoles/create" element={<AdminCreate />} />
            {/* Routes temporairement désactivées */}
            {/* <Route path="/admins-ecoles/:id/edit" element={<AdminEdit />} /> */}
            <Route path="/admins-ecoles/permissions" element={<AdminsPermissions />} />
            
            {/* Monitoring Système */}
            <Route path="/monitoring" element={<SystemMonitoring />} />
            <Route path="/monitoring/logs" element={<SystemLogs />} />
            <Route path="/monitoring/performance" element={<SystemPerformance />} />
            
            {/* Maintenance Système */}
            <Route path="/maintenance" element={<SystemMaintenancePage />} />
            <Route path="/maintenance/backups" element={<BackupManager />} />
            <Route path="/maintenance/updates" element={<UpdateManager />} />
            <Route path="/maintenance/notifications" element={<MaintenanceNotifications />} />
            
            {/* Configuration Globale */}
            <Route path="/configuration" element={<GlobalConfiguration />} />
            <Route path="/configuration/global" element={<GlobalConfiguration />} />
            <Route path="/configuration/services" element={<ExternalServices />} />
            <Route path="/configuration/templates" element={<CommunicationTemplates />} />
            
            {/* Rapports Consolidés */}
            <Route path="/rapports" element={<ConsolidatedReports />} />
            <Route path="/rapports/analytics" element={<AnalyticsReports />} />
            
            {/* Configuration Globale */}
            <Route path="/settings" element={<GlobalSettings />} />
            
            {/* Profil Utilisateur */}
            <Route path="/profil" element={<Profile />} />
            
            {/* Redirection par défaut vers le dashboard */}
            <Route path="/" element={<Navigate to="dashboard/global" replace />} />
            
            {/* Page d'erreur pour routes non trouvées */}
            <Route path="*" element={<Navigate to="dashboard/global" replace />} />
          </Routes>
        </Suspense>
      </SuperAdminLayout>
    </SuperAdminRoute>
  );
};

export default SuperAdminRoutes;
