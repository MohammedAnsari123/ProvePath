import { LearningResource } from '../../models/LearningResource.js';

const RESOURCES = [
  ['JavaScript Guide — MDN', 'Official MDN JavaScript guide covering core language concepts.', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide', 'documentation', 'javascript-fundamentals', 'beginner', 45, 'MDN Web Docs'],
  ['An Introduction to JavaScript', 'Overview of what JavaScript can do and how it executes.', 'https://javascript.info/intro', 'tutorial', 'javascript-fundamentals', 'beginner', 20, 'JavaScript.info'],
  ['Grammar and Types — MDN', 'Variables, declarations, hoisting, and data types in JS.', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types', 'documentation', 'variables-and-types', 'beginner', 30, 'MDN Web Docs'],
  ['Data Types — JavaScript.info', 'Detailed guide to all 8 JavaScript data types.', 'https://javascript.info/types', 'article', 'variables-and-types', 'beginner', 25, 'JavaScript.info'],
  ['Expressions and Operators — MDN', 'Comprehensive reference of JavaScript operators.', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Expressions_and_operators', 'documentation', 'operators-and-expressions', 'beginner', 30, 'MDN Web Docs'],
  ['Nullish Coalescing Operator (??)', 'How ?? differs from || for default values.', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing', 'documentation', 'operators-and-expressions', 'intermediate', 15, 'MDN Web Docs'],
  ['Control Flow and Error Handling', 'Conditional blocks, switch statements, and truthiness.', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling', 'documentation', 'conditional-statements', 'beginner', 25, 'MDN Web Docs'],
  ['Conditional Branching — JavaScript.info', 'Practical guide to if, else, and ternary expressions.', 'https://javascript.info/ifelse', 'tutorial', 'conditional-statements', 'beginner', 20, 'JavaScript.info'],
  ['Loops and Iteration — MDN', 'for, while, do..while, for..in, and for..of explained.', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Loops_and_iteration', 'documentation', 'loops', 'beginner', 30, 'MDN Web Docs'],
  ['Loops: while and for — JavaScript.info', 'Interactive loop examples with break and continue.', 'https://javascript.info/while-for', 'tutorial', 'loops', 'beginner', 25, 'JavaScript.info'],
  ['Functions — MDN', 'Function declarations, expressions, scope, and parameters.', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions', 'documentation', 'functions', 'beginner', 35, 'MDN Web Docs'],
  ['Arrow Functions Basics', 'Concise arrow function syntax and lexical this.', 'https://javascript.info/arrow-functions-basics', 'article', 'functions', 'beginner', 20, 'JavaScript.info'],
  ['Indexed Collections — MDN', 'Working with JavaScript arrays and typed arrays.', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Indexed_collections', 'documentation', 'arrays', 'beginner', 30, 'MDN Web Docs'],
  ['Arrays — JavaScript.info', 'Array internals, queues, stacks, and iteration.', 'https://javascript.info/array', 'tutorial', 'arrays', 'beginner', 25, 'JavaScript.info'],
  ['Working with Objects — MDN', 'Objects, properties, prototypes, and methods.', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects', 'documentation', 'objects', 'beginner', 35, 'MDN Web Docs'],
  ['Objects — JavaScript.info', 'Object literals, references, cloning, and symbols.', 'https://javascript.info/object', 'tutorial', 'objects', 'beginner', 30, 'JavaScript.info'],
  ['Text Formatting — MDN', 'Strings, template literals, and string methods.', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Text_formatting', 'documentation', 'strings', 'beginner', 25, 'MDN Web Docs'],
  ['Strings — JavaScript.info', 'Quotes, immutability, searching, and substrings.', 'https://javascript.info/string', 'article', 'strings', 'beginner', 25, 'JavaScript.info'],
  ['Hoisting — MDN Glossary', 'How declarations are processed before code execution.', 'https://developer.mozilla.org/en-US/docs/Glossary/Hoisting', 'article', 'scope-and-hoisting', 'intermediate', 15, 'MDN Web Docs'],
  ['Variable Scope & Closure — JavaScript.info', 'Lexical environment, nested functions, and closures.', 'https://javascript.info/closure', 'tutorial', 'closures', 'intermediate', 35, 'JavaScript.info'],
  ['Closures — MDN', 'How closures capture surrounding lexical state.', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures', 'documentation', 'closures', 'intermediate', 30, 'MDN Web Docs'],
  ['Introduction to the DOM — MDN', 'DOM tree structure and browser APIs.', 'https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction', 'documentation', 'dom-fundamentals', 'beginner', 30, 'MDN Web Docs'],
  ['DOM Tree — JavaScript.info', 'Visualizing nodes, elements, and attributes.', 'https://javascript.info/dom-nodes', 'tutorial', 'dom-fundamentals', 'beginner', 25, 'JavaScript.info'],
  ['Introduction to Events — MDN', 'Event listeners, bubbling, capturing, and delegation.', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Events', 'tutorial', 'events', 'intermediate', 35, 'MDN Web Docs'],
  ['Event Delegation — JavaScript.info', 'Handling many child events with a single listener.', 'https://javascript.info/event-delegation', 'article', 'events', 'intermediate', 25, 'JavaScript.info'],
  ['Array.prototype.map() — MDN', 'Transforming arrays cleanly without mutation.', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map', 'documentation', 'array-methods', 'beginner', 15, 'MDN Web Docs'],
  ['Array.prototype.reduce() — MDN', 'Aggregating arrays into values or objects.', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce', 'documentation', 'array-methods', 'intermediate', 25, 'MDN Web Docs'],
  ['Array Methods — JavaScript.info', 'Complete walkthrough of splice, slice, map, filter, reduce.', 'https://javascript.info/array-methods', 'tutorial', 'array-methods', 'intermediate', 40, 'JavaScript.info'],
  ['Destructuring Assignment — MDN', 'Unpacking arrays and objects into variables.', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring', 'documentation', 'es6-plus-features', 'intermediate', 20, 'MDN Web Docs'],
  ['JavaScript Modules — MDN', 'Using ES import and export across files.', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules', 'documentation', 'es6-plus-features', 'intermediate', 25, 'MDN Web Docs'],
  ['Using Promises — MDN', 'Chaining promises and avoiding callback hell.', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises', 'documentation', 'promises', 'intermediate', 30, 'MDN Web Docs'],
  ['Promise — JavaScript.info', 'Executors, resolve/reject, and promise chaining.', 'https://javascript.info/promise-basics', 'tutorial', 'promises', 'intermediate', 30, 'JavaScript.info'],
  ['Async/Await — JavaScript.info', 'Writing readable asynchronous functions.', 'https://javascript.info/async-await', 'tutorial', 'async-await', 'intermediate', 25, 'JavaScript.info'],
  ['Event Loop — MDN', 'Concurrency model, call stack, and task queues.', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Event_loop', 'article', 'async-await', 'advanced', 30, 'MDN Web Docs'],
  ['Error Handling, try..catch — JavaScript.info', 'Handling runtime exceptions cleanly.', 'https://javascript.info/try-catch', 'tutorial', 'error-handling', 'beginner', 20, 'JavaScript.info'],
  ['Debugging in Chrome DevTools', 'Breakpoints, watch expressions, and call stack inspection.', 'https://javascript.info/debugging-chrome', 'tutorial', 'debugging', 'intermediate', 25, 'JavaScript.info'],
  ['JavaScript Algorithms & Data Structures', 'Interactive JavaScript curriculum and coding practice.', 'https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures-v8/', 'course', 'problem-solving', 'beginner', 180, 'freeCodeCamp'],
  ['Foundations: JavaScript Basics', 'Structured JavaScript lessons and projects.', 'https://www.theodinproject.com/paths/foundations/courses/foundations', 'course', 'javascript-fundamentals', 'beginner', 120, 'The Odin Project'],
  ['JavaScript Tutorial — W3Schools', 'Quick reference and interactive examples.', 'https://www.w3schools.com/js/', 'tutorial', 'javascript-fundamentals', 'beginner', 40, 'W3Schools'],
  ['Node.js Official Documentation', 'Server-side JavaScript runtime API reference.', 'https://nodejs.org/en/docs', 'documentation', 'async-await', 'intermediate', 30, 'Node.js'],
];

export async function seedLearningResources(jsSkill, topicMap) {
  let inserted = 0;
  let skipped = 0;
  for (const [title, description, url, resourceType, topicSlug, difficulty, estimatedMinutes, provider] of RESOURCES) {
    const topic = topicMap[topicSlug] || topicMap['javascript-fundamentals'];
    const doc = {
      title,
      description,
      url,
      resourceType,
      skillId: jsSkill._id,
      topicId: topic._id,
      difficulty,
      estimatedMinutes,
      isFree: true,
      provider,
      tags: [topicSlug, difficulty],
      status: 'published',
      verified: true,
    };
    const res = await LearningResource.updateOne({ url }, { $setOnInsert: doc }, { upsert: true });
    if (res.upsertedCount > 0) inserted += 1;
    else skipped += 1;
  }
  return { entity: 'learning_resources', inserted, skipped, total: await LearningResource.countDocuments() };
}
