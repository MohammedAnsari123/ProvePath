import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import test, { after, before } from 'node:test';
import { build } from 'esbuild';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';

let tmpDir;

const pageModules = [
  ['src/pages/public/LandingPage.jsx', 'Prove'],
  ['src/pages/auth/LoginPage.jsx', 'Welcome back'],
  ['src/pages/auth/RegisterPage.jsx', 'Create account'],
  ['src/pages/auth/ForgotPasswordPage.jsx', 'Reset Password'],
  ['src/pages/onboarding/OnboardingPage.jsx', 'Set up your profile'],
  ['src/pages/dashboard/DashboardPage.jsx', 'Welcome back'],
  ['src/pages/assessments/AssessmentsPage.jsx', 'Assessments'],
  ['src/pages/skills/SkillDetailsPage.jsx', 'Prove'],
  ['src/pages/assessments/AssessmentInstructionsPage.jsx', 'Prove'],
  ['src/pages/assessments/AssessmentAttemptPage.jsx', 'Prove'],
  ['src/pages/assessments/CodingChallengePage.jsx', 'Coding Challenge'],
  ['src/pages/assessments/AssessmentResultPage.jsx', 'Prove'],
  ['src/pages/reports/DetailedReportPage.jsx', 'Prove'],
  ['src/pages/reports/AssessmentHistoryPage.jsx', 'Assessment History'],
  ['src/pages/profile/ProfilePage.jsx', 'My Profile'],
  ['src/pages/profile/SettingsPage.jsx', 'Settings'],
  ['src/pages/improvement/ImprovementPage.jsx', 'AI Improvement Center'],
  ['src/pages/improvement/SkillGapsPage.jsx', 'Skill Gap Analysis'],
  ['src/pages/improvement/RoadmapPage.jsx', 'Personalized Learning Roadmap'],
  ['src/pages/practice/PracticeCenterPage.jsx', 'Practice Center'],
  ['src/pages/practice/PracticeTopicPage.jsx', 'Topic Practice'],
  ['src/pages/analytics/ProgressAnalyticsPage.jsx', 'Progress Analytics'],
  ['src/pages/assessments/ReassessPage.jsx', 'Reassess'],
  ['src/pages/public/PublicProfilePage.jsx', 'Prove'],
  ['src/pages/public/PublicAttemptEvidencePage.jsx', 'Back to'],
  ['src/pages/credentials/CredentialsPage.jsx', 'My Credentials'],
  ['src/pages/credentials/EvidencePage.jsx', 'Project Evidence'],
  ['src/pages/credentials/CredentialVerificationPage.jsx', 'Prove'],
];

before(() => {
  tmpDir = mkdtempSync(join(resolve('tests'), '.tmp-'));
});

after(() => {
  if (tmpDir) rmSync(tmpDir, { recursive: true, force: true });
});

test('All Frontend-user pages (MVP1 + MVP2 + MVP3) compile and SSR-render without errors', async () => {
  for (let i = 0; i < pageModules.length; i += 1) {
    const [relPath, expectedText] = pageModules[i];
    const result = await build({
      entryPoints: [resolve(relPath)],
      bundle: true,
      platform: 'node',
      format: 'esm',
      packages: 'external',
      jsx: 'automatic',
      define: {
        'import.meta.env': JSON.stringify({ VITE_API_URL: 'http://localhost:4000/api/v1' }),
      },
      write: false,
    });
    const outFile = join(tmpDir, `page-${i}.mjs`);
    writeFileSync(outFile, result.outputFiles[0].text, 'utf8');
    const mod = await import(pathToFileURL(outFile).href);
    const Component = mod.default;
    assert.equal(typeof Component, 'function', `${relPath} should export default component`);

    const html = renderToString(
      React.createElement(MemoryRouter, null, React.createElement(Component))
    );
    assert.ok(
      html.includes(expectedText),
      `${relPath} rendered HTML should contain "${expectedText}"`
    );
  }
});

test('Frontend-user AppRoutes.jsx defines all 26 student route patterns', () => {
  const content = readFileSync('src/routes/AppRoutes.jsx', 'utf-8');
  const expectedPaths = [
    'path="/"',
    'path="/register"',
    'path="/login"',
    'path="/onboarding"',
    'path="/dashboard"',
    'path="/assessments"',
    'path="/skills/:skillSlug"',
    'path="/assessments/:id/instructions"',
    'path="/assessments/:id/attempt"',
    'path="/assessments/:id/coding"',
    'path="/assessments/:id/result/:attemptId"',
    'path="/reports/:attemptId"',
    'path="/history"',
    'path="/profile"',
    'path="/improvement"',
    'path="/skill-gaps"',
    'path="/roadmap"',
    'path="/practice"',
    'path="/practice/:topicId"',
    'path="/progress"',
    'path="/reassess/:skillSlug"',
    'path="/u/:username"',
    'path="/u/:username/assessments/:attemptId"',
    'path="/credentials"',
    'path="/evidence"',
    'path="/verification/:credentialId"',
  ];
  for (const routePath of expectedPaths) {
    assert.ok(content.includes(routePath), `AppRoutes.jsx missing ${routePath}`);
  }
});
