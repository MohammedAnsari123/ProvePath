import mongoose from 'mongoose';

const roadmapTaskSchema = new mongoose.Schema(
  {
    topicId: { type: mongoose.Schema.Types.ObjectId, ref: 'Topic' },
    title: { type: String, required: true },
    status: { type: String, enum: ['pending', 'in_progress', 'completed'], default: 'pending' },
    dueDate: { type: Date },
  },
  { _id: true }
);

const learningRoadmapSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    skillId: { type: mongoose.Schema.Types.ObjectId, ref: 'Skill' },
    title: { type: String, required: true },
    estimatedHours: { type: Number, default: 10 },
    tasks: { type: [roadmapTaskSchema], default: [] },
  },
  { timestamps: true }
);

export const LearningRoadmap = mongoose.model('LearningRoadmap', learningRoadmapSchema);
