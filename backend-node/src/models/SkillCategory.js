import mongoose from 'mongoose';

const skillCategorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String, required: true },
    icon: { type: String, default: 'code' },
    parentCategoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'SkillCategory',
      default: null,
    },
    subcategories: { type: [String], default: [] },
    displayOrder: { type: Number, default: 0 },
    status: { type: String, enum: ['active', 'upcoming', 'archived'], default: 'active' },
  },
  { timestamps: true }
);

export const SkillCategory = mongoose.model('SkillCategory', skillCategorySchema);
