import { SystemSetting } from '../../models/SystemSetting.js';

const SETTINGS = [
  { key: 'platform.name', value: 'ProvePath', category: 'general', description: 'Platform brand name', isPublic: true },
  { key: 'platform.tagline', value: "Don't Just Claim Skills. Prove Them.", category: 'general', description: 'Platform tagline', isPublic: true },
  { key: 'assessment.default_passing_percentage', value: 60, category: 'assessment', description: 'Default passing threshold (%)', isPublic: true },
  { key: 'assessment.autosave_interval_ms', value: 5000, category: 'assessment', description: 'Client autosave debounce', isPublic: true },
  { key: 'ai.primary_provider', value: 'gemini', category: 'ai', description: 'Primary LLM provider', isPublic: false },
  { key: 'ai.fallback_order', value: ['gemini', 'groq', 'huggingface'], category: 'ai', description: 'LLM fallback sequence', isPublic: false },
  { key: 'security.access_token_ttl', value: '7d', category: 'security', description: 'JWT access token TTL', isPublic: false },
  { key: 'feature.coding_sandbox_enabled', value: true, category: 'feature_flag', description: 'Enable coding challenge sandbox', isPublic: true },
  { key: 'feature.public_credentials_enabled', value: true, category: 'feature_flag', description: 'Enable public credential verification', isPublic: true },
];

export async function seedSettings() {
  let inserted = 0;
  let skipped = 0;
  for (const s of SETTINGS) {
    const res = await SystemSetting.updateOne({ key: s.key }, { $setOnInsert: s }, { upsert: true });
    if (res.upsertedCount > 0) inserted += 1;
    else skipped += 1;
  }
  return { entity: 'system_settings', inserted, skipped, total: await SystemSetting.countDocuments() };
}
