import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import AdminEcoleSidebar from './AdminEcoleSidebar';
import AdminEcoleHeader from './AdminEcoleHeader';

const AdminEcoleLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const toggleSidebarCollapse = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
      {/* Sidebar */}
      <AdminEcoleSidebar 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)}
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={toggleSidebarCollapse}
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
        <AdminEcoleHeader 
          onMenuClick={() => setSidebarOpen(true)}
        />
        
        <main 
          className="flex-1 overflow-x-hidden overflow-y-auto bg-white/50 dark:bg-slate-900/50" 
          role="main" 
          aria-label="Interface Admin École"
        >
          <div className="container mx-auto px-6 py-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminEcoleLayout;
