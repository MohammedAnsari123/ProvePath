import { RoadmapTemplate } from '../../models/RoadmapTemplate.js';

export async function seedRoadmaps(jsSkill) {
  const roadmap = {
    slug: 'javascript-complete-roadmap',
    title: 'JavaScript Complete Skill Roadmap',
    description:
      'Structured 8-stage roadmap taking students from JavaScript syntax and types to closures, DOM events, async programming, and practical problem solving.',
    skillId: jsSkill._id,
    estimatedHours: 48,
    prerequisites: ['Basic programming logic', 'Familiarity with HTML/CSS'],
    status: 'published',
    stages: [
      {
        stageNumber: 1,
        title: 'Programming Fundamentals',
        description: 'Understand JavaScript execution, variables, types, and operators.',
        topicSlugs: ['javascript-fundamentals', 'variables-and-types', 'operators-and-expressions'],
        tasks: ['Compare let, const, and var', 'Practice typeof and strict equality checks'],
        estimatedHours: 5,
        completionCriteria: 'Score 70%+ on Variables & Operators practice set',
      },
      {
        stageNumber: 2,
        title: 'Control Flow & Iteration',
        description: 'Write clean branching logic and loops without off-by-one bugs.',
        topicSlugs: ['conditional-statements', 'loops'],
        tasks: ['Use switch and ternary operators appropriately', 'Iterate arrays with for..of'],
        estimatedHours: 4,
        completionCriteria: 'Complete 5 beginner loop challenges',
      },
      {
        stageNumber: 3,
        title: 'Functions, Arrays & Objects',
        description: 'Master reusable functions, structured objects, strings, and array methods.',
        topicSlugs: ['functions', 'arrays', 'objects', 'strings', 'array-methods'],
        tasks: ['Implement map/filter/reduce pipelines', 'Practice object destructuring'],
        estimatedHours: 8,
        completionCriteria: 'Score 75%+ on Functions & Array Methods',
      },
      {
        stageNumber: 4,
        title: 'Scope, Hoisting & Closures',
        description: 'Understand lexical environments, TDZ, and closure-based state.',
        topicSlugs: ['scope-and-hoisting', 'closures'],
        tasks: ['Trace hoisting output questions', 'Build a counter/memoizer using closures'],
        estimatedHours: 6,
        completionCriteria: 'Solve closure output prediction set',
      },
      {
        stageNumber: 5,
        title: 'DOM & Browser Events',
        description: 'Manipulate DOM nodes and handle event bubbling and delegation.',
        topicSlugs: ['dom-fundamentals', 'events'],
        tasks: ['Implement event delegation on a dynamic list', 'Understand preventDefault vs stopPropagation'],
        estimatedHours: 5,
        completionCriteria: 'Pass DOM & Events quiz',
      },
      {
        stageNumber: 6,
        title: 'Modern ES6+ JavaScript',
        description: 'Use modules, classes, Map/Set, rest/spread, and optional chaining.',
        topicSlugs: ['es6-plus-features'],
        tasks: ['Refactor callbacks with ES6+ syntax', 'Use Set and Map for O(1) lookups'],
        estimatedHours: 5,
        completionCriteria: 'Score 75%+ on ES6+ assessment',
      },
      {
        stageNumber: 7,
        title: 'Asynchronous JavaScript & Error Handling',
        description: 'Master Promises, async/await, event loop order, and error recovery.',
        topicSlugs: ['promises', 'async-await', 'error-handling'],
        tasks: ['Trace microtask vs macrotask order', 'Handle parallel requests with Promise.allSettled'],
        estimatedHours: 8,
        completionCriteria: 'Pass JavaScript Intermediate assessment',
      },
      {
        stageNumber: 8,
        title: 'Debugging & Practical Problem Solving',
        description: 'Diagnose real bugs and solve algorithmic coding challenges.',
        topicSlugs: ['debugging', 'problem-solving'],
        tasks: ['Solve 10 intermediate coding challenges', 'Pass JavaScript Advanced assessment'],
        estimatedHours: 7,
        completionCriteria: 'Pass JavaScript Advanced assessment with 60%+',
      },
    ],
  };

  const res = await RoadmapTemplate.updateOne(
    { slug: roadmap.slug },
    { $setOnInsert: roadmap },
    { upsert: true }
  );

  return {
    entity: 'roadmap_templates',
    inserted: res.upsertedCount > 0 ? 1 : 0,
    skipped: res.upsertedCount > 0 ? 0 : 1,
    total: await RoadmapTemplate.countDocuments(),
  };
}
