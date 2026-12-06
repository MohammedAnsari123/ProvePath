import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    categoryId: { type: mongoose.Schema.Types.ObjectId, ref: 'SkillCategory', default: null },
    levels: { type: [String], default: ['beginner', 'intermediate', 'advanced'] },
    assessmentAvailable: { type: Boolean, default: false },
    resourceAvailable: { type: Boolean, default: false },
    status: { type: String, enum: ['active', 'upcoming', 'archived'], default: 'active' },
    displayOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Skill = mongoose.model('Skill', skillSchema);
