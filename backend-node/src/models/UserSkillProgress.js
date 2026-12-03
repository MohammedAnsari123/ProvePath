import mongoose from 'mongoose';

const userSkillProgressSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    skillId: { type: mongoose.Schema.Types.ObjectId, ref: 'Skill', required: true },
    latestScore: { type: Number, default: 0 },
    bestScore: { type: Number, default: 0 },
    attemptsCount: { type: Number, default: 0 },
    lastAttemptAt: { type: Date },
  },
  { timestamps: true }
);

userSkillProgressSchema.index({ userId: 1, skillId: 1 }, { unique: true });

export const UserSkillProgress = mongoose.model('UserSkillProgress', userSkillProgressSchema);
