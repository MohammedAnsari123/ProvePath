import bcrypt from 'bcryptjs';
import { env } from '../../config/env.js';
import { Admin } from '../../models/Admin.js';
import { StudentProfile } from '../../models/StudentProfile.js';
import { User } from '../../models/User.js';

export async function seedDevAccounts() {
  if (env.NODE_ENV === 'production') {
    return { entity: 'dev_accounts', inserted: 0, skipped: 0, note: 'Skipped in production' };
  }

  const adminAccounts = [
    { name: 'Super Admin', email: 'superadmin@provepath.dev', pass: 'SuperAdmin@1234', role: 'super_admin' },
    { name: 'Content Admin', email: 'content@provepath.dev', pass: 'Content@1234', role: 'content_admin' },
    { name: 'Assessment Manager', email: 'assessments@provepath.dev', pass: 'Assess@1234', role: 'assessment_manager' },
    { name: 'Support Admin', email: 'support@provepath.dev', pass: 'Support@1234', role: 'support_admin' },
    { name: 'ProvePath Admin', email: 'admin@provepath.dev', pass: 'Admin@1234', role: 'admin' },
  ];

  let adminInserted = 0;
  for (const a of adminAccounts) {
    const passwordHash = await bcrypt.hash(a.pass, 12);
    const res = await Admin.updateOne(
      { email: a.email },
      {
        $setOnInsert: {
          name: a.name,
          email: a.email,
          passwordHash,
          role: a.role,
          isActive: true,
        },
      },
      { upsert: true }
    );
    if (res.upsertedCount > 0) adminInserted += 1;
  }

  const studentAccounts = [
    { name: 'Demo Student 1', email: 'student@provepath.dev', pass: 'Student@1234' },
    { name: 'Demo Student 2', email: 'student2@provepath.dev', pass: 'Student@1234' },
    { name: 'Demo Student 3', email: 'student3@provepath.dev', pass: 'Student@1234' },
  ];

  let studentInserted = 0;
  for (const s of studentAccounts) {
    const passwordHash = await bcrypt.hash(s.pass, 12);
    let user = await User.findOne({ email: s.email });
    if (!user) {
      user = await User.create({
        name: s.name,
        email: s.email,
        passwordHash,
        role: 'student',
        status: 'active',
        emailVerified: false,
      });
      studentInserted += 1;
    }
    await StudentProfile.updateOne(
      { userId: user._id },
      { $setOnInsert: { userId: user._id, onboardingCompleted: false } },
      { upsert: true }
    );
  }

  return {
    entity: 'dev_accounts',
    adminsInserted: adminInserted,
    studentsInserted: studentInserted,
    totalAdmins: await Admin.countDocuments(),
    totalStudents: await User.countDocuments(),
  };
}
