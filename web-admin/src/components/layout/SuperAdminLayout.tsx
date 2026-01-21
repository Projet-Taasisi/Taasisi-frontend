import React, { useState } from 'react';
import SuperAdminSidebar from './SuperAdminSidebar';
import SuperAdminHeader from './SuperAdminHeader';
// Banner d'impersonnalisation
import { ImpersonationBanner } from '../superadmin';

interface SuperAdminLayoutProps {
  children: React.ReactNode;
}

const SuperAdminLayout: React.FC<SuperAdminLayoutProps> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // TEMPORAIRE: Désactiver les vérifications d'authentification pour le développement
  // if (!isAuthenticated || !user) {
  //   return <Navigate to="/login" replace />;
  // }

  // if (!isSuperAdmin) {
  //   return <Navigate to="/unauthorized" replace />;
  // }

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
      {/* Banner d'impersonnalisation - s'affiche si session active */}
      <ImpersonationBanner />
      
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar SUPERADMIN */}
        <SuperAdminSidebar 
          isOpen={sidebarOpen} 
          onClose={() => setSidebarOpen(false)}
          isCollapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        />
        
        {/* Overlay mobile */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 z-20 bg-black bg-opacity-50 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
        
        {/* Contenu principal */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <SuperAdminHeader 
            onMenuClick={() => setSidebarOpen(true)}
            sidebarCollapsed={sidebarCollapsed}
            onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)}
          />
          
          <main 
            className="flex-1 overflow-x-hidden overflow-y-auto bg-white/50 dark:bg-slate-900/50" 
            role="main" 
            aria-label="Interface SUPERADMIN"
          >
            <div className="container mx-auto px-6 py-8">
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default SuperAdminLayout;

