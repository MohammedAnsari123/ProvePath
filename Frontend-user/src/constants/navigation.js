export const STUDENT_NAV_SECTIONS = [
  {
    id: 'overview',
    label: 'OVERVIEW',
    items: [
      { label: 'Dashboard', to: '/dashboard', icon: 'LayoutDashboard' },
    ],
  },
  {
    id: 'assess-prove',
    label: 'ASSESS & PROVE',
    items: [
      { label: 'Assessments', to: '/assessments', icon: 'ClipboardCheck' },
      { label: 'Skill Details', to: '/skills/javascript', icon: 'Code2' },
      { label: 'Assessment History', to: '/history', icon: 'History' },
    ],
  },
  {
    id: 'understand-improve',
    label: 'UNDERSTAND & IMPROVE',
    items: [
      { label: 'Skill Intelligence', to: '/improvement', icon: 'Sparkles' },
      { label: 'Skill Gaps', to: '/skill-gaps', icon: 'Target' },
      { label: 'Learning Roadmap', to: '/roadmap', icon: 'Map' },
      { label: 'Practice Center', to: '/practice', icon: 'Zap' },
      { label: 'Progress Analytics', to: '/progress', icon: 'TrendingUp' },
    ],
  },
  {
    id: 'demonstrate',
    label: 'DEMONSTRATE',
    items: [
      { label: 'Credentials', to: '/credentials', icon: 'Award' },
      { label: 'Project Evidence', to: '/evidence', icon: 'FolderGit2' },
    ],
  },
  {
    id: 'personal',
    label: 'PERSONAL',
    items: [
      { label: 'My Profile', to: '/profile', icon: 'User' },
      { label: 'Settings', to: '/settings', icon: 'Settings' },
    ],
  },
];

export const STUDENT_MOBILE_TABS = [
  { label: 'Home', to: '/dashboard', icon: 'LayoutDashboard' },
  { label: 'Assess', to: '/assessments', icon: 'ClipboardCheck' },
  { label: 'Learn', to: '/practice', icon: 'Zap' },
  { label: 'Progress', to: '/progress', icon: 'TrendingUp' },
  { label: 'Profile', to: '/profile', icon: 'User' },
];

export const STUDENT_BREADCRUMB_LABELS = {
  dashboard: 'Dashboard',
  assessments: 'Assessments',
  skills: 'Skills',
  instructions: 'Instructions',
  attempt: 'Active Attempt',
  coding: 'Coding Challenge',
  result: 'Result',
  reports: 'Detailed Report',
  history: 'Assessment History',
  analytics: 'Analytics',
  improvement: 'Skill Intelligence',
  'skill-gaps': 'Skill Gaps',
  roadmap: 'Learning Roadmap',
  practice: 'Practice Center',
  progress: 'Progress Analytics',
  reassess: 'Reassessment',
  credentials: 'Credentials',
  evidence: 'Project Evidence',
  profile: 'My Profile',
  settings: 'Settings',
  onboarding: 'Onboarding',
};
