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
    <Navigate to="/login" replace />
  );
}

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<AdminLoginPage />} />
        <Route
          path="/dashboard"
          element={
            <AdminProtectedRoute>
              <AdminDashboardPage />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/students"
          element={
            <AdminProtectedRoute>
              <StudentsPage />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/students/:userId"
          element={
            <AdminProtectedRoute>
              <StudentDetailsPage />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/skills"
          element={
            <AdminProtectedRoute>
              <SkillsPage />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/topics"
          element={
            <AdminProtectedRoute>
              <TopicsPage />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/questions"
          element={
            <AdminProtectedRoute>
              <QuestionBankPage />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/assessments"
          element={
            <AdminProtectedRoute>
              <AssessmentsManagementPage />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/reports"
          element={
            <AdminProtectedRoute>
              <ReportsPage />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/settings"
          element={
            <AdminProtectedRoute>
              <AdminSettingsPage />
            </AdminProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
