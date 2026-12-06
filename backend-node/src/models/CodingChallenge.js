import mongoose from 'mongoose';

const challengeTestCaseSchema = new mongoose.Schema(
  {
    input: { type: String, default: '' },
    expectedOutput: { type: String, required: true },
    isHidden: { type: Boolean, default: false },
  },
  { _id: false }
);

const codingChallengeSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    problemStatement: { type: String, required: true },
    inputFormat: { type: String, default: '' },
    outputFormat: { type: String, default: '' },
    constraints: { type: [String], default: [] },
    examples: {
      type: [{ input: String, output: String, explanation: String }],
      default: [],
    },
    difficulty: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced'],
      required: true,
    },
    skillId: { type: mongoose.Schema.Types.ObjectId, ref: 'Skill', required: true },
    topicId: { type: mongoose.Schema.Types.ObjectId, ref: 'Topic', required: true },
    starterCode: { type: String, required: true },
    functionSignature: { type: String, required: true },
    testCases: { type: [challengeTestCaseSchema], default: [] },
    timeComplexity: { type: String, default: 'O(n)' },
    spaceComplexity: { type: String, default: 'O(1)' },
    points: { type: Number, default: 10 },
    timeLimitMs: { type: Number, default: 2000 },
    memoryLimitMb: { type: Number, default: 128 },
    supportedLanguages: { type: [String], default: ['javascript'] },
    status: { type: String, enum: ['active', 'draft', 'archived'], default: 'active' },
  },
  { timestamps: true }
);

codingChallengeSchema.index({ skillId: 1, difficulty: 1 });

export const CodingChallenge = mongoose.model('CodingChallenge', codingChallengeSchema);
