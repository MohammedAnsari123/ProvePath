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

const adminPageModules = [
  ['src/pages/auth/AdminLoginPage.jsx', 'Admin'],
  ['src/pages/dashboard/AdminDashboardPage.jsx', 'Admin Dashboard'],
  ['src/pages/students/StudentsPage.jsx', 'Students'],
  ['src/pages/students/StudentDetailsPage.jsx', 'Back to Students'],
  ['src/pages/skills/SkillsPage.jsx', 'Skills'],
  ['src/pages/topics/TopicsPage.jsx', 'Topics'],
  ['src/pages/questions/QuestionBankPage.jsx', 'Question Bank'],
  ['src/pages/assessments/AssessmentsManagementPage.jsx', 'Assessments'],
  ['src/pages/reports/ReportsPage.jsx', 'Reports'],
  ['src/pages/settings/AdminSettingsPage.jsx', 'Admin Settings'],
];

before(() => {
  tmpDir = mkdtempSync(join(resolve('tests'), '.tmp-'));
});

after(() => {
  if (tmpDir) rmSync(tmpDir, { recursive: true, force: true });
});

test('All 10 Frontend-admin pages compile and SSR-render without errors', async () => {
  for (let i = 0; i < adminPageModules.length; i += 1) {
    const [relPath, expectedText] = adminPageModules[i];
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
    const outFile = join(tmpDir, `admin-page-${i}.mjs`);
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

test('Frontend-admin AppRoutes.jsx defines all 10 /admin/* route patterns', () => {
  const content = readFileSync('src/routes/AppRoutes.jsx', 'utf-8');
  const expectedPaths = [
    'path="/admin/login"',
    'path="/admin/dashboard"',
    'path="/admin/students"',
    'path="/admin/students/:id"',
    'path="/admin/skills"',
    'path="/admin/topics"',
    'path="/admin/questions"',
    'path="/admin/assessments"',
    'path="/admin/reports"',
    'path="/admin/settings"',
  ];
  for (const routePath of expectedPaths) {
    assert.ok(content.includes(routePath), `AppRoutes.jsx missing ${routePath}`);
  }
});
