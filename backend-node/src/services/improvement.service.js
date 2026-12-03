import { AssessmentAttempt } from '../models/AssessmentAttempt.js';
import { Topic } from '../models/Topic.js';
import { Question } from '../models/Question.js';
import { requestAIExplanation } from '../apis/aiService.api.js';

export async function getSkillGaps(userId) {
  const attempts = await AssessmentAttempt.find({ userId, status: 'evaluated' })
    .sort({ createdAt: -1 })
    .limit(5);

  const topicScores = {};
  for (const attempt of attempts) {
    for (const tb of attempt.topicBreakdown || []) {
      const tid = tb.topicId?.toString();
      if (!tid) continue;
      if (!topicScores[tid]) topicScores[tid] = [];
      topicScores[tid].push(tb.percentage || 0);
    }
  }

  const weakTopics = [];
  for (const [topicId, scores] of Object.entries(topicScores)) {
    const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
    if (avg < 60) {
      const topic = await Topic.findById(topicId).select('name slug');
      if (topic) weakTopics.push({ topic, averageScore: Math.round(avg) });
    }
  }
  return weakTopics;
}

export async function getLearningRoadmap(userId) {
  const gaps = await getSkillGaps(userId);
  if (gaps.length === 0) return { message: 'No significant skill gaps found!', roadmap: [] };

  try {
    const result = await requestAIExplanation({
      type: 'roadmap',
      weakTopics: gaps.map((g) => ({ name: g.topic.name, score: g.averageScore })),
    });
    return { roadmap: gaps, aiSuggestions: result };
  } catch {
    return { roadmap: gaps, aiSuggestions: null };
  }
}

export async function getPracticeQuestions(userId, topicId) {
  return Question.find({ topicId }).select('-options.isCorrect').limit(10);
}
