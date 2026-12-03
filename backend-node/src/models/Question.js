import mongoose from 'mongoose';

const optionSchema = new mongoose.Schema({
  label: { type: String, required: true },
  text: { type: String, required: true },
  isCorrect: { type: Boolean, default: false },
});

const testCaseSchema = new mongoose.Schema({
  input: { type: String, default: '' },
  expectedOutput: { type: String, required: true },
  isHidden: { type: Boolean, default: true },
});

const questionSchema = new mongoose.Schema(
  {
    topicId: { type: mongoose.Schema.Types.ObjectId, ref: 'Topic', required: true },
    type: {
      type: String,
      enum: ['mcq', 'output_prediction', 'debugging', 'coding'],
      required: true,
    },
    difficulty: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced'],
      default: 'beginner',
    },
    marks: { type: Number, default: 1, min: 1 },
    prompt: { type: String, required: true },
    codeSnippet: { type: String },
    starterCode: { type: String },
    options: [optionSchema],
    expectedOutput: { type: String },
    expectedFixCode: { type: String },
    testCases: [testCaseSchema],
    referenceExplanation: { type: String },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
);

export const Question = mongoose.model('Question', questionSchema);
