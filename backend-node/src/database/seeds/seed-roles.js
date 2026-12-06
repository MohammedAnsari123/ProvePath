import { Role } from '../../models/Role.js';

const ROLES = [
  {
    name: 'student',
    displayName: 'Student',
    scope: 'student',
    permissions: ['assessments:attempt', 'results:read_own', 'evidence:manage_own', 'roadmap:read'],
    description: 'Standard student learner account.',
  },
  {
    name: 'super_admin',
    displayName: 'Super Admin',
    scope: 'admin',
    permissions: ['*'],
    description: 'Full platform control including roles, settings, and moderation.',
  },
  {
    name: 'content_admin',
    displayName: 'Content Admin',
    scope: 'admin',
    permissions: ['skills:manage', 'topics:manage', 'resources:manage', 'roadmaps:manage'],
    description: 'Manages skills, topics, learning resources, and roadmaps.',
  },
  {
    name: 'assessment_manager',
    displayName: 'Assessment Manager',
    scope: 'admin',
    permissions: ['questions:manage', 'challenges:manage', 'assessments:manage', 'reports:read'],
    description: 'Manages question banks, coding challenges, and assessments.',
  },
  {
    name: 'support_admin',
    displayName: 'Support Admin',
    scope: 'admin',
    permissions: ['students:read', 'students:support', 'attempts:read', 'notifications:send'],
    description: 'Handles student support, account status, and attempt reviews.',
  },
  {
    name: 'recruiter',
    displayName: 'Recruiter',
    scope: 'partner',
    permissions: ['candidates:discover_public', 'credentials:verify'],
    description: 'External recruiter viewing explicitly shared student skill profiles.',
  },
  {
    name: 'institution_admin',
    displayName: 'Institution Admin',
    scope: 'partner',
    permissions: ['institution:read', 'institution:students_read'],
    description: 'College/institution administrator.',
  },
];

export async function seedRoles() {
  let inserted = 0;
  let skipped = 0;
  for (const role of ROLES) {
    const res = await Role.updateOne({ name: role.name }, { $setOnInsert: role }, { upsert: true });
    if (res.upsertedCount > 0) inserted += 1;
    else skipped += 1;
  }
  return { entity: 'roles', inserted, skipped, total: await Role.countDocuments() };
}
