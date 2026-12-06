import mongoose from 'mongoose';

const achievementSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    icon: { type: String, default: 'award' },
    category: {
      type: String,
      enum: ['assessment', 'streak', 'improvement', 'coding', 'evidence'],
      default: 'assessment',
    },
    points: { type: Number, default: 50 },
    criteria: { type: mongoose.Schema.Types.Mixed, default: {} },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Achievement = mongoose.model('Achievement', achievementSchema);
