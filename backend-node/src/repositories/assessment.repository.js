import { Assessment } from '../models/Assessment.js';
import { Question } from '../models/Question.js';
import { Skill } from '../models/Skill.js';

export async function findPublishedBySkillSlugOrId(skillIdOrSlug) {
  let skillId = skillIdOrSlug;
  if (!/^[0-9a-fA-F]{24}$/.test(skillIdOrSlug)) {
    const skill = await Skill.findOne({ slug: skillIdOrSlug });
    if (!skill) return [];
    skillId = skill._id;
  }
  return Assessment.find({ skillId, isPublished: true }).sort({ createdAt: -1 });
}

export async function findAssessmentById(id) {
  return Assessment.findById(id).populate('skillId', 'name slug');
}

export async function findSanitizedQuestions(questionIds) {
  const questions = await Question.find({ _id: { $in: questionIds } })
    .select('-options.isCorrect -expectedOutput -expectedFixCode -referenceExplanation')
    .lean();

  return questions.map((q) => ({
    ...q,
    testCases: Array.isArray(q.testCases) ? q.testCases.filter((tc) => !tc.isHidden) : [],
  }));
}
