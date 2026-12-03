import mongoose from 'mongoose';

const credentialSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    skillId: { type: mongoose.Schema.Types.ObjectId, ref: 'Skill', required: true },
    attemptId: { type: mongoose.Schema.Types.ObjectId, ref: 'AssessmentAttempt', required: true },
    verificationCode: { type: String, required: true, unique: true },
    title: { type: String, required: true, trim: true },
    scorePercentage: { type: Number, required: true },
    issuedAt: { type: Date, default: Date.now },
    revokedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

export const Credential = mongoose.model('Credential', credentialSchema);
