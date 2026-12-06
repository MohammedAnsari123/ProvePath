export const ADMIN_NAV_SECTIONS = [
  {
    id: 'platform-overview',
    label: 'PLATFORM OVERVIEW',
    items: [
      {
        label: 'Overview',
        to: '/admin/dashboard',
        icon: 'LayoutDashboard',
        roles: ['admin', 'super_admin'],
      },
      {
        label: 'Reports & Analytics',
        to: '/admin/reports',
        icon: 'BarChart3',
        roles: ['admin', 'super_admin'],
      },
    ],
  },
  {
    id: 'user-management',
    label: 'USER MANAGEMENT',
    items: [
      {
        label: 'Students',
        to: '/admin/students',
        icon: 'Users',
        roles: ['admin', 'super_admin'],
      },
    ],
  },
  {
    id: 'assessment-management',
    label: 'ASSESSMENT MANAGEMENT',
    items: [
      {
        label: 'Assessments',
        to: '/admin/assessments',
        icon: 'ClipboardList',
        roles: ['admin', 'super_admin'],
      },
      {
        label: 'Question Bank',
        to: '/admin/questions',
        icon: 'HelpCircle',
        roles: ['admin', 'super_admin'],
      },
      {
        label: 'Skills & Categories',
        to: '/admin/skills',
        icon: 'Layers',
        roles: ['admin', 'super_admin'],
      },
      {
        label: 'Topics',
        to: '/admin/topics',
        icon: 'BookOpen',
        roles: ['admin', 'super_admin'],
      },
    ],
  },
  {
    id: 'configuration',
    label: 'CONFIGURATION',
    items: [
      {
        label: 'System Settings',
        to: '/admin/settings',
        icon: 'Settings',
        roles: ['admin', 'super_admin'],
      },
    ],
  },
];

export const ADMIN_BREADCRUMB_LABELS = {
  admin: 'Admin',
  dashboard: 'Overview',
  students: 'Students',
  skills: 'Skills',
  topics: 'Topics',
  questions: 'Question Bank',
  assessments: 'Assessments',
  reports: 'Reports & Analytics',
  settings: 'Settings',
};
