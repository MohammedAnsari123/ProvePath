import mongoose from 'mongoose';

const notificationTemplateSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, lowercase: true, trim: true },
    category: {
      type: String,
      enum: ['assessments', 'learning', 'achievements', 'account', 'system'],
      required: true,
    },
    titleTemplate: { type: String, required: true },
    bodyTemplate: { type: String, required: true },
    channels: { type: [String], default: ['in_app'] },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const NotificationTemplate = mongoose.model(
  'NotificationTemplate',
  notificationTemplateSchema
);
