import { User } from '../models/User.js';
import { StudentProfile } from '../models/StudentProfile.js';
import { AppError } from '../utils/response.js';

export async function getProfile(userId) {
  const user = await User.findById(userId).select('-passwordHash');
  if (!user) throw new AppError('User not found', 404, 'NOT_FOUND');
  const profile = await StudentProfile.findOne({ userId });
  return { user, profile };
}

export async function updateProfile(userId, data) {
  const { name, ...profileData } = data;
  if (name) await User.findByIdAndUpdate(userId, { name });
  const profile = await StudentProfile.findOneAndUpdate(
    { userId },
    { $set: profileData },
    { new: true, upsert: true }
  );
  return profile;
}

export async function updateOnboarding(userId, data) {
  const { college, course, currentYear, graduationYear } = data;
  const profile = await StudentProfile.findOneAndUpdate(
    { userId },
    { $set: { college, course, currentYear, graduationYear, onboardingCompleted: true } },
    { new: true, upsert: true }
  );
  return profile;
}
