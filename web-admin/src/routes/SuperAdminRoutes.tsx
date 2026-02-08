import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import SuperAdminLayout from '../components/layout/SuperAdminLayout';
import { SuperAdminRoute } from '../components/auth/ProtectedRoute';
import { ProtectedSuperAdminPage } from '../components/auth/ProtectedSuperAdminPage';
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

// ============= NOUVELLES PAGES SUPERADMIN =============
// Dashboard amélioré
const GlobalDashboardV2 = lazy(() => import('../pages/superadmin/GlobalDashboardV2'));
// Abonnements & Paiements
const SubscriptionsManagement = lazy(() => import('../pages/superadmin/SubscriptionsManagement'));
const PaymentsHistory = lazy(() => import('../pages/superadmin/PaymentsHistory'));
// Audit & Broadcast
const AuditLogs = lazy(() => import('../pages/superadmin/AuditLogs'));
const BroadcastCenter = lazy(() => import('../pages/superadmin/BroadcastCenter'));
// Gestion de l'équipe SuperAdmin
const TeamManagement = lazy(() => import('../pages/superadmin/TeamManagement'));


const SuperAdminRoutes: React.FC = () => {
  return (
    <SuperAdminRoute>
      <SuperAdminLayout>
        <Suspense fallback={<LoadingSpinner size="lg" text="Chargement de l'interface SUPERADMIN..." />}>
          <Routes>
            {/* ============= PAGES ACCESSIBLES À TOUS LES NIVEAUX ============= */}
            {/* Dashboard Global */}
            <Route path="/dashboard/global" element={<GlobalDashboard />} />
            <Route path="/dashboard/v2" element={<GlobalDashboardV2 />} />
            
            {/* Gestion des Écoles - Liste (lecture seule pour tous) */}
            <Route path="/ecoles" element={<SchoolsManagement />} />
            <Route path="/ecoles/:id" element={<SchoolDetails />} />
            <Route path="/ecoles/stats" element={<SchoolStats />} />
            
            {/* Rapports */}
            <Route path="/rapports" element={<ConsolidatedReports />} />
            <Route path="/rapports/analytics" element={<AnalyticsReports />} />
            
            {/* Audit Logs (tous peuvent lire) */}
            <Route path="/audit-logs" element={<AuditLogs />} />
            
            {/* Profil */}
            <Route path="/profil" element={<Profile />} />

            {/* ============= PAGES PROTÉGÉES PAR PERMISSION ============= */}
            
            {/* Création d'école - BACKEND, CTO, MASTER */}
            <Route path="/ecoles/create" element={
              <ProtectedSuperAdminPage requiredPermission="ecoles_create" pageTitle="la création d'école">
                <SchoolCreate />
              </ProtectedSuperAdminPage>
            } />
            
            {/* Gestion des Admins - DEVOPS, BACKEND, CTO, MASTER */}
            <Route path="/admins-ecoles" element={
              <ProtectedSuperAdminPage requiredPermission="admins_list" pageTitle="la liste des admins">
                <AdminsManagement />
              </ProtectedSuperAdminPage>
            } />
            <Route path="/admins-ecoles/create" element={
              <ProtectedSuperAdminPage requiredPermission="admins_create" pageTitle="la création d'admin">
                <AdminCreate />
              </ProtectedSuperAdminPage>
            } />
            <Route path="/admins-ecoles/permissions" element={
              <ProtectedSuperAdminPage requiredPermission="admins_permissions" pageTitle="les permissions admins">
                <AdminsPermissions />
              </ProtectedSuperAdminPage>
            } />
            
            {/* Monitoring - DEVOPS, BACKEND, CTO, MASTER */}
            <Route path="/monitoring" element={
              <ProtectedSuperAdminPage requiredPermission="monitoring" pageTitle="le monitoring">
                <SystemMonitoring />
              </ProtectedSuperAdminPage>
            } />
            <Route path="/monitoring/logs" element={
              <ProtectedSuperAdminPage requiredPermission="monitoring" pageTitle="les logs système">
                <SystemLogs />
              </ProtectedSuperAdminPage>
            } />
            <Route path="/monitoring/performance" element={
              <ProtectedSuperAdminPage requiredPermission="monitoring" pageTitle="les performances">
                <SystemPerformance />
              </ProtectedSuperAdminPage>
            } />
            
            {/* Maintenance - MASTER uniquement */}
            <Route path="/maintenance" element={
              <ProtectedSuperAdminPage requiredPermission="system_maintenance" pageTitle="la maintenance système">
                <SystemMaintenancePage />
              </ProtectedSuperAdminPage>
            } />
            <Route path="/maintenance/backups" element={
              <ProtectedSuperAdminPage requiredPermission="system_maintenance" pageTitle="les sauvegardes">
                <BackupManager />
              </ProtectedSuperAdminPage>
            } />
            <Route path="/maintenance/updates" element={
              <ProtectedSuperAdminPage requiredPermission="system_maintenance" pageTitle="les mises à jour">
                <UpdateManager />
              </ProtectedSuperAdminPage>
            } />
            <Route path="/maintenance/notifications" element={
              <ProtectedSuperAdminPage requiredPermission="system_maintenance" pageTitle="les notifications de maintenance">
                <MaintenanceNotifications />
              </ProtectedSuperAdminPage>
            } />
            
            {/* Configuration - CTO, MASTER */}
            <Route path="/configuration" element={
              <ProtectedSuperAdminPage requiredPermission="configuration" pageTitle="la configuration">
                <GlobalConfiguration />
              </ProtectedSuperAdminPage>
            } />
            <Route path="/configuration/global" element={
              <ProtectedSuperAdminPage requiredPermission="configuration" pageTitle="la configuration globale">
                <GlobalConfiguration />
              </ProtectedSuperAdminPage>
            } />
            <Route path="/configuration/services" element={
              <ProtectedSuperAdminPage requiredPermission="configuration" pageTitle="les services externes">
                <ExternalServices />
              </ProtectedSuperAdminPage>
            } />
            <Route path="/configuration/templates" element={
              <ProtectedSuperAdminPage requiredPermission="configuration" pageTitle="les templates">
                <CommunicationTemplates />
              </ProtectedSuperAdminPage>
            } />
            
            {/* Paramètres - CTO, MASTER */}
            <Route path="/settings" element={
              <ProtectedSuperAdminPage requiredPermission="configuration" pageTitle="les paramètres">
                <GlobalSettings />
              </ProtectedSuperAdminPage>
            } />
            
            {/* Abonnements & Paiements - DEVOPS, BACKEND, CTO, MASTER */}
            <Route path="/subscriptions" element={
              <ProtectedSuperAdminPage requiredPermission="abonnements" pageTitle="les abonnements">
                <SubscriptionsManagement />
              </ProtectedSuperAdminPage>
            } />
            <Route path="/payments" element={
              <ProtectedSuperAdminPage requiredPermission="paiements" pageTitle="les paiements">
                <PaymentsHistory />
              </ProtectedSuperAdminPage>
            } />
            
            {/* Broadcast - CTO, MASTER */}
            <Route path="/broadcast" element={
              <ProtectedSuperAdminPage requiredPermission="broadcast" pageTitle="le centre de broadcast">
                <BroadcastCenter />
              </ProtectedSuperAdminPage>
            } />
            
            {/* Gestion de l'équipe SuperAdmin - CTO, MASTER UNIQUEMENT */}
            <Route path="/team" element={
              <ProtectedSuperAdminPage requiredPermission="team_management" pageTitle="la gestion de l'équipe">
                <TeamManagement />
              </ProtectedSuperAdminPage>
            } />
            
            {/* ============= REDIRECTIONS ============= */}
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
