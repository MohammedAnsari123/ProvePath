import mongoose from 'mongoose';

const roadmapStageSchema = new mongoose.Schema(
  {
    stageNumber: { type: Number, required: true },
    title: { type: String, required: true },
    description: { type: String, default: '' },
    topicSlugs: { type: [String], default: [] },
    tasks: { type: [String], default: [] },
    estimatedHours: { type: Number, default: 4 },
    completionCriteria: { type: String, default: '' },
  },
  { _id: false }
);

const roadmapTemplateSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    skillId: { type: mongoose.Schema.Types.ObjectId, ref: 'Skill', required: true },
    stages: { type: [roadmapStageSchema], default: [] },
    estimatedHours: { type: Number, default: 40 },
    prerequisites: { type: [String], default: [] },
    status: { type: String, enum: ['published', 'draft'], default: 'published' },
  },
  { timestamps: true }
);

export const RoadmapTemplate = mongoose.model('RoadmapTemplate', roadmapTemplateSchema);
