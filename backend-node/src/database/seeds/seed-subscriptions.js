import { SubscriptionPlan } from '../../models/SubscriptionPlan.js';

const PLANS = [
  {
    slug: 'free',
    name: 'Free Plan',
    description: 'Access core JavaScript skill assessments, basic reports, and learning roadmaps.',
    currency: 'INR',
    pricePaise: 0,
    billingCycle: 'free',
    features: [
      'Core JavaScript skill assessments',
      'Topic-wise score breakdown',
      'Public skill profile & verification',
    ],
    limits: { monthlyAssessments: 5, aiExplanationsPerMonth: 20 },
    status: 'published',
  },
  {
    slug: 'pro',
    name: 'Pro Plan',
    description: 'Configurable individual plan with unlimited reassessments and extended AI feedback.',
    currency: 'INR',
    pricePaise: 19900,
    billingCycle: 'monthly',
    features: [
      'Unlimited skill reassessments',
      'Priority AI explanations & roadmaps',
      'Unlimited coding sandbox runs',
    ],
    limits: { monthlyAssessments: -1, aiExplanationsPerMonth: 500 },
    status: 'draft',
  },
  {
    slug: 'institution',
    name: 'Institution Plan',
    description: 'Configurable campus plan for colleges, cohorts, and placement readiness tracking.',
    currency: 'INR',
    pricePaise: 0,
    billingCycle: 'custom',
    features: [
      'Cohort analytics & institutional dashboard',
      'Custom assessment templates',
      'Bulk student onboarding',
    ],
    limits: { seats: 500 },
    status: 'draft',
  },
];

export async function seedSubscriptions() {
  let inserted = 0;
  let skipped = 0;
  for (const plan of PLANS) {
    const res = await SubscriptionPlan.updateOne(
      { slug: plan.slug },
      { $setOnInsert: plan },
      { upsert: true }
    );
    if (res.upsertedCount > 0) inserted += 1;
    else skipped += 1;
  }
  return { entity: 'subscription_plans', inserted, skipped, total: await SubscriptionPlan.countDocuments() };
}
