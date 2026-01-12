import React, { Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import AdminEcoleLayout from '../components/layout/AdminEcoleLayout';
import AdminEcoleProtectedRoute from '../components/admin-ecole/AdminEcoleProtectedRoute';

// Lazy loading des pages ADMIN_ECOLE
const AdminEcoleDashboard = React.lazy(() => import('../pages/admin-ecole/dashboard/AdminEcoleDashboard'));
const TestDashboard = React.lazy(() => import('../components/test/TestDashboard'));
const ElevesManagement = React.lazy(() => import('../pages/admin-ecole/eleves/ElevesManagement'));
const EleveDetails = React.lazy(() => import('../pages/admin-ecole/eleves/EleveDetails'));
const EleveForm = React.lazy(() => import('../pages/admin-ecole/eleves/EleveForm'));
const EnseignantsManagement = React.lazy(() => import('../pages/admin-ecole/enseignants/EnseignantsManagement'));
const EnseignantDetails = React.lazy(() => import('../pages/admin-ecole/enseignants/EnseignantDetails'));
const EnseignantForm = React.lazy(() => import('../pages/admin-ecole/enseignants/EnseignantForm'));
const ClassesManagement = React.lazy(() => import('../pages/admin-ecole/classes/ClassesManagement'));
const ClasseDetailsWrapper = React.lazy(() => import('../pages/admin-ecole/classes/ClasseDetailsWrapper'));
const ClasseFormWrapper = React.lazy(() => import('../pages/admin-ecole/classes/ClasseFormWrapper'));
const CoursManagement = React.lazy(() => import('../pages/admin-ecole/cours/CoursManagement'));
const EmploisTempsManagement = React.lazy(() => import('../pages/admin-ecole/emplois-temps/EmploisTempsManagement'));
const EvaluationsManagement = React.lazy(() => import('../pages/admin-ecole/evaluations/EvaluationsManagement'));
const NotesManagement = React.lazy(() => import('../pages/admin-ecole/evaluations/NotesManagement'));
const BulletinsManagement = React.lazy(() => import('../pages/admin-ecole/evaluations/BulletinsManagement'));
const PeriodesAcademiques = React.lazy(() => import('../pages/admin-ecole/evaluations/PeriodesAcademiques'));
const PresencesManagement = React.lazy(() => import('../pages/admin-ecole/presences/PresencesManagement'));
const ComptabiliteManagement = React.lazy(() => import('../pages/admin-ecole/comptabilite/ComptabiliteManagement'));
const CommunicationsManagement = React.lazy(() => import('../pages/admin-ecole/communications/CommunicationsManagement'));
const RessourcesManagement = React.lazy(() => import('../pages/admin-ecole/ressources/RessourcesManagement'));
const RapportsManagement = React.lazy(() => import('../pages/admin-ecole/rapports/RapportsManagement'));
const ParametresManagement = React.lazy(() => import('../pages/admin-ecole/parametres/ParametresManagement'));
const UsersManagement = React.lazy(() => import('../pages/admin-ecole/utilisateurs/UsersManagement'));

// Composant de chargement
const LoadingSpinner = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
  </div>
);

const AdminEcoleRoutes: React.FC = () => {
  return (
    <AdminEcoleProtectedRoute>
      <Routes>
        <Route path="/" element={<AdminEcoleLayout />}>
          <Route 
            index 
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <AdminEcoleDashboard />
              </Suspense>
            } 
          />
          <Route 
            path="dashboard" 
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <AdminEcoleDashboard />
              </Suspense>
            } 
          />
          <Route 
            path="test" 
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <TestDashboard />
              </Suspense>
            } 
          />
          <Route 
            path="eleves" 
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <ElevesManagement />
              </Suspense>
            } 
          />
          <Route 
            path="eleves/new" 
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <EleveForm 
                  onSubmit={() => {}}
                  onCancel={() => {}}
                />
              </Suspense>
            } 
          />
          <Route 
            path="eleves/:id" 
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <EleveDetails 
                  student={{
                    id: '1',
                    firstName: 'Test',
                    lastName: 'Student',
                    dateOfBirth: '2010-01-01',
                    gender: 'M',
                    address: 'Test Address',
                    phone: '123456789',
                    email: 'test@test.com',
                    parentName: 'Test Parent',
                    parentPhone: '987654321',
                    enrollmentDate: '2024-09-01',
                    status: 'active',
                    className: '6ème A',
                    studentNumber: '2024001'
                  }}
                  onEdit={() => {}}
                  onDelete={() => {}}
                  onBack={() => {}}
                />
              </Suspense>
            } 
          />
          <Route 
            path="eleves/:id/edit" 
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <EleveForm 
                  onSubmit={() => {}}
                  onCancel={() => {}}
                />
              </Suspense>
            } 
          />
          <Route 
            path="enseignants" 
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <EnseignantsManagement />
              </Suspense>
            } 
          />
          <Route 
            path="enseignants/new" 
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <EnseignantForm />
              </Suspense>
            } 
          />
          <Route 
            path="enseignants/:id" 
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <EnseignantDetails />
              </Suspense>
            } 
          />
          <Route 
            path="enseignants/:id/edit" 
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <EnseignantForm />
              </Suspense>
            } 
          />
          <Route 
            path="classes" 
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <ClassesManagement />
              </Suspense>
            } 
          />
          <Route 
            path="classes/new" 
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <ClasseFormWrapper />
              </Suspense>
            } 
          />
          <Route 
            path="classes/:id" 
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <ClasseDetailsWrapper />
              </Suspense>
            } 
          />
          <Route 
            path="classes/:id/edit" 
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <ClasseFormWrapper />
              </Suspense>
            } 
          />
          <Route 
            path="cours" 
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <CoursManagement />
              </Suspense>
            } 
          />
          <Route 
            path="emplois-temps" 
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <EmploisTempsManagement />
              </Suspense>
            } 
          />
          <Route 
            path="evaluations" 
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <EvaluationsManagement />
              </Suspense>
            } 
          />
          <Route 
            path="evaluations/notes" 
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <NotesManagement />
              </Suspense>
            } 
          />
          <Route 
            path="evaluations/bulletins" 
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <BulletinsManagement />
              </Suspense>
            } 
          />
          <Route 
            path="evaluations/periodes" 
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <PeriodesAcademiques />
              </Suspense>
            } 
          />
          <Route 
            path="presences" 
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <PresencesManagement />
              </Suspense>
            } 
          />
          <Route 
            path="comptabilite" 
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <ComptabiliteManagement />
              </Suspense>
            } 
          />
          <Route 
            path="communications" 
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <CommunicationsManagement />
              </Suspense>
            } 
          />
          <Route 
            path="ressources" 
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <RessourcesManagement />
              </Suspense>
            } 
          />
          <Route 
            path="rapports" 
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <RapportsManagement />
              </Suspense>
            } 
          />
          <Route 
            path="parametres" 
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <ParametresManagement />
              </Suspense>
            } 
          />
          <Route 
            path="utilisateurs" 
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <UsersManagement />
              </Suspense>
            } 
          />
        </Route>
      </Routes>
    </AdminEcoleProtectedRoute>
  );
};

export default AdminEcoleRoutes;
