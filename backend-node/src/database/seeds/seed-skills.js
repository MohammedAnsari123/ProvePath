import { Skill } from '../../models/Skill.js';
import { SkillCategory } from '../../models/SkillCategory.js';
import { Topic } from '../../models/Topic.js';

const CATEGORIES = [
  {
    name: 'Programming',
    slug: 'programming',
    description: 'Core programming languages, data structures, and algorithmic foundations.',
    icon: 'code',
    subcategories: ['JavaScript', 'Python', 'Java', 'C', 'C++', 'Data Structures', 'Algorithms'],
    displayOrder: 1,
    status: 'active',
  },
  {
    name: 'Web Development',
    slug: 'web-development',
    description: 'Frontend, backend, and full-stack web engineering.',
    icon: 'globe',
    subcategories: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Express.js', 'REST APIs'],
    displayOrder: 2,
    status: 'active',
  },
  {
    name: 'Data Science',
    slug: 'data-science',
    description: 'Data wrangling, statistical modeling, and exploratory analysis.',
    icon: 'bar-chart',
    subcategories: ['NumPy', 'Pandas', 'Statistics', 'Data Visualization'],
    displayOrder: 3,
    status: 'upcoming',
  },
  {
    name: 'Artificial Intelligence',
    slug: 'artificial-intelligence',
    description: 'AI reasoning, LLM systems, and applied intelligent agents.',
    icon: 'sparkles',
    subcategories: ['Prompt Engineering', 'NLP', 'AI Agents'],
    displayOrder: 4,
    status: 'upcoming',
  },
  {
    name: 'Machine Learning',
    slug: 'machine-learning',
    description: 'Supervised, unsupervised, and deep learning foundations.',
    icon: 'cpu',
    subcategories: ['Mathematics for ML', 'Scikit-learn', 'Deep Learning', 'Neural Networks'],
    displayOrder: 5,
    status: 'upcoming',
  },
  {
    name: 'Data Analytics',
    slug: 'data-analytics',
    description: 'SQL, BI dashboards, and business metrics analysis.',
    icon: 'pie-chart',
    subcategories: ['SQL', 'Spreadsheets', 'Visualization'],
    displayOrder: 6,
    status: 'upcoming',
  },
  {
    name: 'Cloud Computing',
    slug: 'cloud-computing',
    description: 'Cloud infrastructure, serverless, and distributed storage.',
    icon: 'cloud',
    subcategories: ['AWS', 'Cloudflare', 'Serverless'],
    displayOrder: 7,
    status: 'upcoming',
  },
  {
    name: 'DevOps',
    slug: 'devops',
    description: 'CI/CD pipelines, containers, and observability.',
    icon: 'terminal',
    subcategories: ['Docker', 'GitHub Actions', 'Linux'],
    displayOrder: 8,
    status: 'upcoming',
  },
  {
    name: 'Cybersecurity',
    slug: 'cybersecurity',
    description: 'Application security, authentication, and threat modeling.',
    icon: 'shield',
    subcategories: ['OWASP Top 10', 'Web Security', 'Cryptography'],
    displayOrder: 9,
    status: 'upcoming',
  },
  {
    name: 'Electronics and Embedded Systems',
    slug: 'electronics-and-embedded-systems',
    description: 'Microcontrollers, digital logic, and embedded C.',
    icon: 'circuit-board',
    subcategories: ['Digital Logic', 'Embedded C', 'IoT'],
    displayOrder: 10,
    status: 'upcoming',
  },
  {
    name: 'Communication',
    slug: 'communication',
    description: 'Technical writing, documentation, and interview communication.',
    icon: 'message-square',
    subcategories: ['Technical Writing', 'Presentations'],
    displayOrder: 11,
    status: 'upcoming',
  },
  {
    name: 'Analytical Reasoning',
    slug: 'analytical-reasoning',
    description: 'Logical deduction, pattern analysis, and quantitative reasoning.',
    icon: 'brain',
    subcategories: ['Logical Deduction', 'Quantitative Aptitude'],
    displayOrder: 12,
    status: 'upcoming',
  },
  {
    name: 'Problem Solving',
    slug: 'problem-solving',
    description: 'Structured decomposition, debugging, and algorithmic thinking.',
    icon: 'puzzle',
    subcategories: ['Debugging', 'Algorithmic Thinking'],
    displayOrder: 13,
    status: 'active',
  },
  {
    name: 'Business and Management',
    slug: 'business-and-management',
    description: 'Product thinking, agile delivery, and engineering leadership.',
    icon: 'briefcase',
    subcategories: ['Product Thinking', 'Agile Workflows'],
    displayOrder: 14,
    status: 'upcoming',
  },
];

const JS_TOPICS = [
  { slug: 'javascript-fundamentals', name: 'JavaScript Fundamentals', description: 'Execution model, syntax, strict mode, and core language basics.' },
  { slug: 'variables-and-types', name: 'Variables and Data Types', description: 'var/let/const, primitives, reference types, and type coercion.' },
  { slug: 'operators-and-expressions', name: 'Operators and Expressions', description: 'Arithmetic, logical, comparison, nullish coalescing, and optional chaining.' },
  { slug: 'conditional-statements', name: 'Conditional Statements', description: 'if/else, switch, ternary expressions, and truthy/falsy evaluation.' },
  { slug: 'loops', name: 'Loops', description: 'for, while, do-while, for..of, for..in, and loop control.' },
  { slug: 'functions', name: 'Functions', description: 'Declarations, expressions, arrow functions, parameters, and rest/spread.' },
  { slug: 'arrays', name: 'Arrays', description: 'Indexing, mutating vs non-mutating operations, and multidimensional arrays.' },
  { slug: 'objects', name: 'Objects', description: 'Properties, methods, prototypes, destructuring, and object utilities.' },
  { slug: 'strings', name: 'Strings', description: 'Template literals, immutability, slicing, searching, and formatting.' },
  { slug: 'scope-and-hoisting', name: 'Scope and Hoisting', description: 'Global, function, block scope, TDZ, and hoisting rules.' },
  { slug: 'closures', name: 'Closures', description: 'Lexical environments, private state, and closure memory behavior.' },
  { slug: 'dom-fundamentals', name: 'DOM Fundamentals', description: 'Querying, creating, modifying, and traversing DOM nodes.' },
  { slug: 'events', name: 'Events', description: 'Event listeners, bubbling, capturing, delegation, and preventDefault.' },
  { slug: 'array-methods', name: 'Array Methods', description: 'map, filter, reduce, find, some, every, and chaining.' },
  { slug: 'es6-plus-features', name: 'ES6+ Features', description: 'Modules, classes, Map/Set, Symbols, and destructuring.' },
  { slug: 'promises', name: 'Promises', description: 'Promise states, then/catch/finally, Promise.all, race, and allSettled.' },
  { slug: 'async-await', name: 'Async/Await', description: 'Async functions, await suspension, microtasks, and parallel execution.' },
  { slug: 'error-handling', name: 'Error Handling', description: 'try/catch/finally, custom Error subclasses, and async error propagation.' },
  { slug: 'debugging', name: 'Debugging', description: 'Identifying off-by-one, reference, coercion, and async bugs.' },
  { slug: 'problem-solving', name: 'Problem Solving', description: 'Practical coding patterns, complexity awareness, and edge-case handling.' },
];

export async function seedSkills() {
  let catInserted = 0;
  let catSkipped = 0;
  const catMap = {};

  for (const cat of CATEGORIES) {
    const res = await SkillCategory.updateOne(
      { slug: cat.slug },
      { $setOnInsert: cat },
      { upsert: true }
    );
    if (res.upsertedCount > 0) catInserted += 1;
    else catSkipped += 1;
    catMap[cat.slug] = await SkillCategory.findOne({ slug: cat.slug });
  }

  const jsSkill = await Skill.findOneAndUpdate(
    { slug: 'javascript' },
    {
      $set: {
        categoryId: catMap['programming']._id,
        assessmentAvailable: true,
        resourceAvailable: true,
      },
      $setOnInsert: {
        slug: 'javascript',
        name: 'JavaScript',
        description:
          'Comprehensive practical JavaScript assessment covering fundamentals, scope, closures, DOM, async programming, and problem solving.',
        status: 'active',
        displayOrder: 1,
      },
    },
    { upsert: true, new: true }
  );

  const upcomingSkills = [
    { slug: 'python', name: 'Python', cat: 'programming', desc: 'Python programming fundamentals and problem solving.', order: 2 },
    { slug: 'react', name: 'React', cat: 'web-development', desc: 'Component architecture, hooks, and state management.', order: 3 },
    { slug: 'nodejs', name: 'Node.js', cat: 'web-development', desc: 'Server-side JavaScript, streams, and Express APIs.', order: 4 },
  ];

  for (const sk of upcomingSkills) {
    await Skill.updateOne(
      { slug: sk.slug },
      {
        $setOnInsert: {
          slug: sk.slug,
          name: sk.name,
          description: sk.desc,
          categoryId: catMap[sk.cat]._id,
          assessmentAvailable: false,
          resourceAvailable: true,
          status: 'upcoming',
          displayOrder: sk.order,
        },
      },
      { upsert: true }
    );
  }

  let topicInserted = 0;
  let topicSkipped = 0;
  const topicMap = {};
  for (let i = 0; i < JS_TOPICS.length; i += 1) {
    const t = JS_TOPICS[i];
    const res = await Topic.updateOne(
      { skillId: jsSkill._id, slug: t.slug },
      { $setOnInsert: { ...t, skillId: jsSkill._id, displayOrder: i + 1 } },
      { upsert: true }
    );
    if (res.upsertedCount > 0) topicInserted += 1;
    else topicSkipped += 1;
    topicMap[t.slug] = await Topic.findOne({ skillId: jsSkill._id, slug: t.slug });
  }

  return {
    categories: { inserted: catInserted, skipped: catSkipped, total: await SkillCategory.countDocuments() },
    topics: { inserted: topicInserted, skipped: topicSkipped, total: await Topic.countDocuments({ skillId: jsSkill._id }) },
    jsSkill,
    topicMap,
  };
}
