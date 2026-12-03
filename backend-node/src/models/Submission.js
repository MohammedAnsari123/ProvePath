import mongoose from 'mongoose';

const testCaseResultSchema = new mongoose.Schema(
  {
    input: String,
    expectedOutput: String,
    actualOutput: String,
    passed: Boolean,
  },
  { _id: false }
);

const submissionSchema = new mongoose.Schema(
  {
    attemptId: { type: mongoose.Schema.Types.ObjectId, ref: 'AssessmentAttempt', required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    questionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Question', required: true },
    code: { type: String, required: true },
    languageId: { type: Number, default: 63 },
    status: { type: String, default: 'pending' },
    stdout: String,
    stderr: String,
    executionTimeMs: Number,
    testCaseResults: [testCaseResultSchema],
  },
  { timestamps: true }
);

export default mongoose.model('Submission', submissionSchema);
