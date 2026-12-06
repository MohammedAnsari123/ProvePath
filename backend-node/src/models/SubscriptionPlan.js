import mongoose from 'mongoose';

const subscriptionPlanSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    currency: { type: String, default: 'INR' },
    pricePaise: { type: Number, required: true, min: 0 },
    billingCycle: { type: String, enum: ['free', 'monthly', 'yearly', 'custom'], default: 'monthly' },
    features: { type: [String], default: [] },
    limits: { type: mongoose.Schema.Types.Mixed, default: {} },
    status: { type: String, enum: ['draft', 'published', 'archived'], default: 'draft' },
  },
  { timestamps: true }
);

export const SubscriptionPlan = mongoose.model('SubscriptionPlan', subscriptionPlanSchema);
