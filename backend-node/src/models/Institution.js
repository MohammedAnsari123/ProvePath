import mongoose from 'mongoose';

const institutionSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    code: { type: String, required: true, unique: true, uppercase: true, trim: true },
    domain: { type: String, trim: true, lowercase: true },
    departments: { type: [String], default: [] },
    courses: { type: [String], default: [] },
    status: { type: String, enum: ['pending', 'active', 'suspended'], default: 'pending' },
  },
  { timestamps: true }
);

export const Institution = mongoose.model('Institution', institutionSchema);
