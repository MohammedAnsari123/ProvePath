import mongoose from 'mongoose';

const answerSchema = new mongoose.Schema({
  questionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Question', required: true },
  selectedOptionId: { type: mongoose.Schema.Types.ObjectId },
  textResponse: { type: String },
  codeResponse: { type: String },
  isMarkedForReview: { type: Boolean, default: false },
  isCorrect: { type: Boolean },
  awardedMarks: { type: Number, default: 0 },
  executionResult: { type: mongoose.Schema.Types.Mixed },
});

const topicResultSchema = new mongoose.Schema({
  topicId: { type: mongoose.Schema.Types.ObjectId, ref: 'Topic', required: true },
  score: { type: Number, required: true },
  maxScore: { type: Number, required: true },
  percentage: { type: Number, required: true },
});

const assessmentAttemptSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    assessmentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Assessment', required: true },
    status: {
      type: String,
      enum: ['in_progress', 'submitted', 'evaluated', 'timed_out'],
      default: 'in_progress',
    },
    startedAt: { type: Date, default: Date.now },
    expiresAt: { type: Date, required: true },
    submittedAt: { type: Date },
    answers: [answerSchema],
    totalScore: { type: Number, default: 0 },
    maxScore: { type: Number, default: 0 },
    percentage: { type: Number, default: 0 },
    passed: { type: Boolean, default: false },
    topicBreakdown: [topicResultSchema],
  },
  { timestamps: true },
);

export const AssessmentAttempt = mongoose.model('AssessmentAttempt', assessmentAttemptSchema);
