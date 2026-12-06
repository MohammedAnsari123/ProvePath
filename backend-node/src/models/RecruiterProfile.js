import mongoose from 'mongoose';

const recruiterProfileSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    companyName: { type: String, required: true, trim: true },
    companyWebsite: { type: String, trim: true },
    roleTitle: { type: String, trim: true },
    preferredSkills: { type: [String], default: [] },
    savedCandidateIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    verified: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const RecruiterProfile = mongoose.model('RecruiterProfile', recruiterProfileSchema);
