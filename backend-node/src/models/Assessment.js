import mongoose from 'mongoose';

const assessmentSchema = new mongoose.Schema(
  {
    skillId: { type: mongoose.Schema.Types.ObjectId, ref: 'Skill', required: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    difficulty: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced'],
      default: 'beginner',
    },
    durationMinutes: { type: Number, required: true, min: 5 },
    passingPercentage: { type: Number, default: 60 },
    questionIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Question' }],
    isPublished: { type: Boolean, default: false },
  },
  { timestamps: true },
);

export const Assessment = mongoose.model('Assessment', assessmentSchema);
