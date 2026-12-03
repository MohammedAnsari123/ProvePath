import mongoose from 'mongoose';

const studentProfileSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    college: { type: String, trim: true, default: '' },
    course: { type: String, trim: true, default: '' },
    degree: { type: String, trim: true, default: '' },
    semester: { type: Number, min: 1, max: 12 },
    currentYear: { type: Number, min: 1, max: 6 },
    graduationYear: { type: Number },
    technicalInterests: { type: [String], default: [] },
    existingSkills: { type: [String], default: [] },
    careerGoals: { type: String, trim: true, default: '' },
    onboardingCompleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const StudentProfile = mongoose.model('StudentProfile', studentProfileSchema);
