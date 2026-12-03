import mongoose from 'mongoose';

const aiFeedbackSchema = new mongoose.Schema(
  {
    attemptId: { type: mongoose.Schema.Types.ObjectId, ref: 'AssessmentAttempt', required: true, index: true },
    questionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Question', required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    provider: { type: String, default: 'gemini' },
    explanation: { type: String, required: true },
    keyTakeaway: { type: String, default: '' },
    recommendedFocus: { type: String, default: '' },
  },
  { timestamps: true }
);

export const AIFeedback = mongoose.model('AIFeedback', aiFeedbackSchema);
