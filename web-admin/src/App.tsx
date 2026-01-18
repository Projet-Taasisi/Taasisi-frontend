import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { Suspense, lazy } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { NotificationProvider } from './contexts/NotificationContext';
import { ErrorProvider } from './contexts/ErrorContext';
import ErrorBoundary from './components/ErrorBoundary';

// Layout components
import { LoadingSpinner } from './components/ui/LoadingSpinner';
import { NotificationContainer } from './components/ui/NotificationContainer';
import { OfflineBanner } from './components/ui/OfflineBanner';
import RoleBasedNavigator from './components/auth/RoleBasedNavigator';

// Pages
import LoginPage from './pages/LoginPage';

// Lazy load route components
const SuperAdminRoutes = lazy(() => import('./routes/SuperAdminRoutes'));
const AdminEcoleRoutes = lazy(() => import('./routes/AdminEcoleRoutes'));


// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});


function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <NotificationProvider>
          <ErrorProvider>
            <ThemeProvider>
              <AuthProvider>
                <Router>
                  <OfflineBanner />
                  <RoleBasedNavigator>
                    <div className="App min-h-screen bg-gray-50 dark:bg-gray-900 pt-0">
                      <Routes>
                        {/* Login Page */}
                        <Route path="/login" element={<LoginPage />} />
                        
                        {/* Root redirect - sera géré par RoleBasedNavigator */}
                        <Route path="/" element={<Navigate to="/login" replace />} />
                      
                      {/* Test Simple Route */}
                      <Route 
                        path="/test-simple" 
                        element={
                          <Suspense fallback={<LoadingSpinner size="lg" text="Chargement test..." />}>
                            {React.createElement(React.lazy(() => import('./pages/admin-ecole/dashboard/TestSimple')))}
                          </Suspense>
                        } 
                      />
                      
                      {/* SuperAdmin Routes */}
                      <Route 
                        path="/superadmin/*" 
                        element={
                          <Suspense fallback={<LoadingSpinner size="lg" text="Chargement interface SuperAdmin..." />}>
                            <SuperAdminRoutes />
                          </Suspense>
                        } 
                      />

                      {/* AdminEcole Routes */}
                      <Route 
                        path="/admin-ecole/*" 
                        element={
                          <Suspense fallback={<LoadingSpinner size="lg" text="Chargement interface Admin École..." />}>
                            <AdminEcoleRoutes />
                          </Suspense>
                        } 
                      />

                      {/* Catch all */}
                      <Route path="*" element={<Navigate to="/login" replace />} />
                    </Routes>
                    <NotificationContainer />
                  </div>
                  </RoleBasedNavigator>
                </Router>
                
                {/* React Query Devtools - only in development */}
                {import.meta.env.DEV && <ReactQueryDevtools initialIsOpen={false} />}
              </AuthProvider>
            </ThemeProvider>
          </ErrorProvider>
        </NotificationProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;

