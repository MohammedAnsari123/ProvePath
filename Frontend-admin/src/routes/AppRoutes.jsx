import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import useAdminAuthStore from '../store/adminAuthStore.js';
import AdminLoginPage from '../pages/auth/AdminLoginPage.jsx';
import AdminDashboardPage from '../pages/dashboard/AdminDashboardPage.jsx';
import StudentsPage from '../pages/students/StudentsPage.jsx';
import StudentDetailsPage from '../pages/students/StudentDetailsPage.jsx';
import SkillsPage from '../pages/skills/SkillsPage.jsx';
import TopicsPage from '../pages/topics/TopicsPage.jsx';
import QuestionBankPage from '../pages/questions/QuestionBankPage.jsx';
import AssessmentsManagementPage from '../pages/assessments/AssessmentsManagementPage.jsx';
import ReportsPage from '../pages/reports/ReportsPage.jsx';
import AdminSettingsPage from '../pages/settings/AdminSettingsPage.jsx';

function AdminProtectedRoute({ children }) {
  const { isAuthenticated, user } = useAdminAuthStore();
  return isAuthenticated && (user?.role === 'admin' || user?.role === 'super_admin') ? (
    children
  ) : (
    <Navigate to="/admin/login" replace />
  );
}

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route
          path="/admin/dashboard"
          element={
            <AdminProtectedRoute>
              <AdminDashboardPage />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/admin/students"
          element={
            <AdminProtectedRoute>
              <StudentsPage />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/admin/students/:id"
          element={
            <AdminProtectedRoute>
              <StudentDetailsPage />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/admin/skills"
          element={
            <AdminProtectedRoute>
              <SkillsPage />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/admin/topics"
          element={
            <AdminProtectedRoute>
              <TopicsPage />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/admin/questions"
          element={
            <AdminProtectedRoute>
              <QuestionBankPage />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/admin/assessments"
          element={
            <AdminProtectedRoute>
              <AssessmentsManagementPage />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/admin/reports"
          element={
            <AdminProtectedRoute>
              <ReportsPage />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/admin/settings"
          element={
            <AdminProtectedRoute>
              <AdminSettingsPage />
            </AdminProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
