import { User } from '../models/User.js';
import { AssessmentAttempt } from '../models/AssessmentAttempt.js';
import { Assessment } from '../models/Assessment.js';
import { Skill } from '../models/Skill.js';

export async function getDashboardStats() {
  const [totalStudents, totalAttempts, totalAssessments, totalSkills] = await Promise.all([
    User.countDocuments({ role: 'student' }),
    AssessmentAttempt.countDocuments(),
    Assessment.countDocuments({ isPublished: true }),
    Skill.countDocuments({ status: 'active' }),
  ]);
  return { totalStudents, totalAttempts, totalAssessments, totalSkills };
}

export async function getStudents({ page = 1, limit = 20, search = '' } = {}) {
  const query = { role: 'student' };
  if (search) query.$or = [{ name: new RegExp(search, 'i') }, { email: new RegExp(search, 'i') }];
  const skip = (page - 1) * limit;
  const [students, total] = await Promise.all([
    User.find(query).select('-passwordHash').sort({ createdAt: -1 }).skip(skip).limit(limit),
    User.countDocuments(query),
  ]);
  return { students, total, page, limit, pages: Math.ceil(total / limit) };
}

export async function getStudentDetails(userId) {
  const user = await User.findById(userId).select('-passwordHash');
  const attempts = await AssessmentAttempt.find({ userId, status: 'evaluated' })
    .populate('assessmentId', 'title')
    .sort({ createdAt: -1 })
    .limit(10);
  return { user, attempts };
}

export async function getAllAttempts({ page = 1, limit = 20 } = {}) {
  const skip = (page - 1) * limit;
  const [attempts, total] = await Promise.all([
    AssessmentAttempt.find()
      .populate('userId', 'name email')
      .populate('assessmentId', 'title')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    AssessmentAttempt.countDocuments(),
  ]);
  return { attempts, total, page, limit, pages: Math.ceil(total / limit) };
}
