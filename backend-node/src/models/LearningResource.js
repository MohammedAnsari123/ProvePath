import mongoose from 'mongoose';

const learningResourceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    url: { type: String, required: true, unique: true, trim: true },
    resourceType: {
      type: String,
      enum: ['article', 'documentation', 'tutorial', 'video', 'course', 'practice', 'project', 'book'],
      required: true,
    },
    skillId: { type: mongoose.Schema.Types.ObjectId, ref: 'Skill', required: true },
    topicId: { type: mongoose.Schema.Types.ObjectId, ref: 'Topic', required: true },
    difficulty: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced'],
      default: 'beginner',
    },
    estimatedMinutes: { type: Number, default: 20 },
    isFree: { type: Boolean, default: true },
    provider: { type: String, required: true },
    tags: { type: [String], default: [] },
    status: { type: String, enum: ['published', 'draft', 'archived'], default: 'published' },
    verified: { type: Boolean, default: true },
  },
  { timestamps: true }
);

learningResourceSchema.index({ skillId: 1, topicId: 1 });

export const LearningResource = mongoose.model('LearningResource', learningResourceSchema);
