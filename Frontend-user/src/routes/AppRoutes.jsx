import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import useAuthStore from '../store/authStore.js';
import LandingPage from '../pages/public/LandingPage.jsx';
import PublicProfilePage from '../pages/public/PublicProfilePage.jsx';
import PublicAttemptEvidencePage from '../pages/public/PublicAttemptEvidencePage.jsx';
import LoginPage from '../pages/auth/LoginPage.jsx';
import RegisterPage from '../pages/auth/RegisterPage.jsx';
import ForgotPasswordPage from '../pages/auth/ForgotPasswordPage.jsx';
import OnboardingPage from '../pages/onboarding/OnboardingPage.jsx';
import DashboardPage from '../pages/dashboard/DashboardPage.jsx';
import AssessmentsPage from '../pages/assessments/AssessmentsPage.jsx';
import SkillDetailsPage from '../pages/skills/SkillDetailsPage.jsx';
import AssessmentInstructionsPage from '../pages/assessments/AssessmentInstructionsPage.jsx';
import AssessmentAttemptPage from '../pages/assessments/AssessmentAttemptPage.jsx';
import CodingChallengePage from '../pages/assessments/CodingChallengePage.jsx';
import AssessmentResultPage from '../pages/assessments/AssessmentResultPage.jsx';
import ReassessPage from '../pages/assessments/ReassessPage.jsx';
import DetailedReportPage from '../pages/reports/DetailedReportPage.jsx';
import AssessmentHistoryPage from '../pages/reports/AssessmentHistoryPage.jsx';
import ImprovementPage from '../pages/improvement/ImprovementPage.jsx';
import SkillGapsPage from '../pages/improvement/SkillGapsPage.jsx';
import RoadmapPage from '../pages/improvement/RoadmapPage.jsx';
import PracticeCenterPage from '../pages/practice/PracticeCenterPage.jsx';
import PracticeTopicPage from '../pages/practice/PracticeTopicPage.jsx';
import ProgressAnalyticsPage from '../pages/analytics/ProgressAnalyticsPage.jsx';
import CredentialsPage from '../pages/credentials/CredentialsPage.jsx';
import EvidencePage from '../pages/credentials/EvidencePage.jsx';
import CredentialVerificationPage from '../pages/credentials/CredentialVerificationPage.jsx';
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
        {/* Public & Verification */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/u/:username" element={<PublicProfilePage />} />
        <Route path="/u/:username/assessments/:attemptId" element={<PublicAttemptEvidencePage />} />
        <Route path="/verification/:credentialId" element={<CredentialVerificationPage />} />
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

        {/* MVP 1: Core Assessment */}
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
          path="/skills/:skillSlug"
          element={
            <ProtectedRoute>
              <SkillDetailsPage />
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
          path="/assessments/:id/coding"
          element={
            <ProtectedRoute>
              <CodingChallengePage />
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
          path="/history"
          element={
            <ProtectedRoute>
              <AssessmentHistoryPage />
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

        {/* MVP 2: AI Improvement */}
        <Route
          path="/improvement"
          element={
            <ProtectedRoute>
              <ImprovementPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/skill-gaps"
          element={
            <ProtectedRoute>
              <SkillGapsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/roadmap"
          element={
            <ProtectedRoute>
              <RoadmapPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/practice"
          element={
            <ProtectedRoute>
              <PracticeCenterPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/practice/:topicId"
          element={
            <ProtectedRoute>
              <PracticeTopicPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/progress"
          element={
            <ProtectedRoute>
              <ProgressAnalyticsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/reassess/:skillSlug"
          element={
            <ProtectedRoute>
              <ReassessPage />
            </ProtectedRoute>
          }
        />

        {/* MVP 3: Credentials & Evidence */}
        <Route
          path="/credentials"
          element={
            <ProtectedRoute>
              <CredentialsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/evidence"
          element={
            <ProtectedRoute>
              <EvidencePage />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
