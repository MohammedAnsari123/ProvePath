import mongoose from 'mongoose';

const topicSchema = new mongoose.Schema(
  {
    skillId: { type: mongoose.Schema.Types.ObjectId, ref: 'Skill', required: true },
    slug: { type: String, required: true, lowercase: true, trim: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    displayOrder: { type: Number, default: 0 },
  },
  { timestamps: true },
);

topicSchema.index({ skillId: 1, slug: 1 }, { unique: true });

export const Topic = mongoose.model('Topic', topicSchema);
