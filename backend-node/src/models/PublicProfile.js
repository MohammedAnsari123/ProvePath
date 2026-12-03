import mongoose from 'mongoose';

const publicProfileSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    username: { type: String, required: true, unique: true, lowercase: true, trim: true },
    isPublic: { type: Boolean, default: false },
    headline: { type: String, trim: true },
    bio: { type: String, trim: true },
  },
  { timestamps: true }
);

export default mongoose.model('PublicProfile', publicProfileSchema);
