import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import useAuthStore from '../store/authStore.js';
import LandingPage from '../pages/public/LandingPage.jsx';
import LoginPage from '../pages/auth/LoginPage.jsx';
import RegisterPage from '../pages/auth/RegisterPage.jsx';
import ForgotPasswordPage from '../pages/auth/ForgotPasswordPage.jsx';
import OnboardingPage from '../pages/onboarding/OnboardingPage.jsx';
import DashboardPage from '../pages/dashboard/DashboardPage.jsx';
import AssessmentsPage from '../pages/assessments/AssessmentsPage.jsx';
import AssessmentInstructionsPage from '../pages/assessments/AssessmentInstructionsPage.jsx';
import AssessmentAttemptPage from '../pages/assessments/AssessmentAttemptPage.jsx';
import AssessmentResultPage from '../pages/assessments/AssessmentResultPage.jsx';
import DetailedReportPage from '../pages/reports/DetailedReportPage.jsx';
import AssessmentHistoryPage from '../pages/reports/AssessmentHistoryPage.jsx';
import ProfilePage from '../pages/profile/ProfilePage.jsx';
import SettingsPage from '../pages/profile/SettingsPage.jsx';

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuthStore();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

function PublicRoute({ children }) {
  const { isAuthenticated, needsOnboarding } = useAuthStore();
  if (!isAuthenticated) return children;
  return <Navigate to={needsOnboarding ? '/onboarding' : '/dashboard'} replace />;
}

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route
          path="/login"
          element={
            <PublicRoute>
              <LoginPage />
            </PublicRoute>
          }
        />
        <Route
          path="/register"
          element={
            <PublicRoute>
              <RegisterPage />
            </PublicRoute>
          }
        />
        <Route
          path="/forgot-password"
          element={
            <PublicRoute>
              <ForgotPasswordPage />
            </PublicRoute>
          }
        />

        <Route
          path="/onboarding"
          element={
            <ProtectedRoute>
              <OnboardingPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/assessments"
          element={
            <ProtectedRoute>
              <AssessmentsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/assessments/:id/instructions"
          element={
            <ProtectedRoute>
              <AssessmentInstructionsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/assessments/:id/attempt"
          element={
            <ProtectedRoute>
              <AssessmentAttemptPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/assessments/:id/result/:attemptId"
          element={
            <ProtectedRoute>
              <AssessmentResultPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/reports/:attemptId"
          element={
            <ProtectedRoute>
              <DetailedReportPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/analytics/history"
          element={
            <ProtectedRoute>
              <AssessmentHistoryPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <SettingsPage />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
