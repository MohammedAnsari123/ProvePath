import mongoose from 'mongoose';

const aiRecommendationSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    attemptId: { type: mongoose.Schema.Types.ObjectId, ref: 'AssessmentAttempt' },
    topicId: { type: mongoose.Schema.Types.ObjectId, ref: 'Topic' },
    recommendation: { type: String, required: true },
    priority: { type: Number, default: 1 },
  },
  { timestamps: true }
);

export default mongoose.model('AIRecommendation', aiRecommendationSchema);
