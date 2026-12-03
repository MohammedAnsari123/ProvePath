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
  ['src/pages/assessments/AssessmentsPage.jsx', 'JavaScript Assessments'],
  ['src/pages/assessments/AssessmentInstructionsPage.jsx', 'Prove'],
  ['src/pages/assessments/AssessmentAttemptPage.jsx', 'Prove'],
  ['src/pages/assessments/AssessmentResultPage.jsx', 'Prove'],
  ['src/pages/reports/DetailedReportPage.jsx', 'Prove'],
  ['src/pages/reports/AssessmentHistoryPage.jsx', 'Assessment History'],
  ['src/pages/profile/ProfilePage.jsx', 'My Profile'],
  ['src/pages/profile/SettingsPage.jsx', 'Settings'],
];

before(() => {
  tmpDir = mkdtempSync(join(resolve('tests'), '.tmp-'));
});

after(() => {
  if (tmpDir) rmSync(tmpDir, { recursive: true, force: true });
});

test('All 14 Frontend-user MVP1 pages compile and SSR-render without errors', async () => {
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

test('Frontend-user AppRoutes.jsx defines all 14 MVP1 route paths', () => {
  const content = readFileSync('src/routes/AppRoutes.jsx', 'utf-8');
  const expectedPaths = [
    'path="/"',
    'path="/login"',
    'path="/register"',
    'path="/forgot-password"',
    'path="/onboarding"',
    'path="/dashboard"',
    'path="/assessments"',
    'path="/assessments/:id/instructions"',
    'path="/assessments/:id/attempt"',
    'path="/assessments/:id/result/:attemptId"',
    'path="/reports/:attemptId"',
    'path="/analytics/history"',
    'path="/profile"',
    'path="/settings"',
  ];
  for (const routePath of expectedPaths) {
    assert.ok(content.includes(routePath), `AppRoutes.jsx missing ${routePath}`);
  }
});
