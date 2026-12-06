import { Question } from '../../models/Question.js';

function mcq(topicSlug, difficulty, prompt, options, correctIdx, explanation, marks = 1) {
  const labels = ['A', 'B', 'C', 'D'];
  return {
    topicSlug,
    type: 'mcq',
    difficulty,
    marks,
    prompt,
    options: options.map((text, idx) => ({
      label: labels[idx],
      text,
      isCorrect: idx === correctIdx,
    })),
    referenceExplanation: explanation,
  };
}

function out(topicSlug, difficulty, prompt, codeSnippet, expectedOutput, explanation, marks = 2) {
  return {
    topicSlug,
    type: 'output_prediction',
    difficulty,
    marks,
    prompt,
    codeSnippet,
    expectedOutput,
    referenceExplanation: explanation,
  };
}

function dbg(topicSlug, difficulty, prompt, codeSnippet, expectedOutput, explanation, marks = 2) {
  return {
    topicSlug,
    type: 'debugging',
    difficulty,
    marks,
    prompt,
    codeSnippet,
    expectedOutput,
    referenceExplanation: explanation,
  };
}

const QUESTIONS = [
  // === 35 BEGINNER QUESTIONS ===
  mcq('javascript-fundamentals', 'beginner', 'Which keyword enables strict mode in JavaScript?', ['"use strict"', '"strict mode"', 'enable strict', '@strict'], 0, 'The directive "use strict" enables strict mode for a script or function.'),
  mcq('javascript-fundamentals', 'beginner', 'Where does JavaScript primarily execute in web browsers?', ['Browser JS engine (e.g., V8)', 'CSS parser', 'DNS resolver', 'SQL engine'], 0, 'Browsers execute JavaScript via their built-in JS engine such as V8 or SpiderMonkey.'),
  mcq('javascript-fundamentals', 'beginner', 'Which HTML tag embeds JavaScript in a web page?', ['<script>', '<javascript>', '<js>', '<code>'], 0, 'The <script> element is used to embed or reference executable JavaScript.'),
  mcq('variables-and-types', 'beginner', 'What does `typeof null` evaluate to in JavaScript?', ['"null"', '"object"', '"undefined"', '"boolean"'], 1, 'Due to a legacy quirk in JavaScript, typeof null returns "object".'),
  mcq('variables-and-types', 'beginner', 'Which declaration creates a block-scoped variable that cannot be reassigned?', ['var', 'let', 'const', 'static'], 2, 'const creates a block-scoped binding that cannot be reassigned.'),
  mcq('variables-and-types', 'beginner', 'Which of the following is NOT a primitive data type in JavaScript?', ['Symbol', 'BigInt', 'Array', 'Undefined'], 2, 'Arrays are objects in JavaScript, not primitive types.'),
  out('variables-and-types', 'beginner', 'What is logged by this type check?', 'let x;\nconsole.log(typeof x);', 'undefined', 'An uninitialized variable has value undefined and typeof undefined is "undefined".'),
  mcq('operators-and-expressions', 'beginner', 'Which operator checks both value and type without coercion?', ['==', '=', '===', '!='], 2, 'The strict equality operator === compares both value and type.'),
  out('operators-and-expressions', 'beginner', 'What does this expression log?', 'console.log(10 % 3);', '1', 'The remainder operator % returns the remainder of 10 divided by 3, which is 1.'),
  out('operators-and-expressions', 'beginner', 'What is the output of string + number?', 'console.log("5" + 2);', '52', 'With +, a string operand triggers string concatenation, producing "52".'),
  mcq('conditional-statements', 'beginner', 'Which value is falsy in JavaScript?', ['"false"', '[]', '0', '{}'], 2, '0 is falsy, whereas non-empty strings, empty arrays, and empty objects are truthy.'),
  out('conditional-statements', 'beginner', 'What is printed by the ternary expression?', 'const score = 75;\nconsole.log(score >= 60 ? "Pass" : "Fail");', 'Pass', '75 >= 60 is true, so the ternary evaluates to "Pass".'),
  mcq('conditional-statements', 'beginner', 'What happens in a `switch` block if `break` is omitted?', ['SyntaxError', 'Execution falls through to the next case', 'Loop exits', 'Returns undefined'], 1, 'Without break, execution continues into subsequent switch cases.'),
  mcq('loops', 'beginner', 'Which statement immediately exits the current loop?', ['continue', 'break', 'skip', 'return null'], 1, 'break terminates the innermost enclosing loop immediately.'),
  out('loops', 'beginner', 'What is logged by this loop?', 'let sum = 0;\nfor (let i = 1; i <= 3; i++) sum += i;\nconsole.log(sum);', '6', '1 + 2 + 3 equals 6.'),
  mcq('loops', 'beginner', 'Which loop is guaranteed to execute its body at least once?', ['for', 'while', 'do...while', 'for...of'], 2, 'do...while evaluates its condition after executing the body.'),
  mcq('functions', 'beginner', 'What does a function return if it has no `return` statement?', ['null', '0', 'undefined', 'false'], 2, 'Functions without an explicit return value return undefined.'),
  out('functions', 'beginner', 'What is logged by this default parameter?', 'function greet(name = "Guest") {\n  return "Hi " + name;\n}\nconsole.log(greet());', 'Hi Guest', 'When no argument is passed, the default parameter "Guest" is used.'),
  mcq('arrays', 'beginner', 'How do you read the number of elements in array `items`?', ['items.size', 'items.length', 'items.count()', 'len(items)'], 1, 'JavaScript arrays expose their element count via the .length property.'),
  out('arrays', 'beginner', 'What does `push` return when adding an item?', 'const a = [1, 2];\nconsole.log(a.push(3));', '3', 'Array.prototype.push mutates the array and returns its new length.'),
  mcq('arrays', 'beginner', 'Which method removes the last element from an array and returns it?', ['shift()', 'pop()', 'slice()', 'unshift()'], 1, 'pop() removes and returns the final element of an array.'),
  mcq('objects', 'beginner', 'How can you list all own enumerable property names of object `user`?', ['Object.keys(user)', 'Object.values(user)', 'user.keys()', 'Array.keys(user)'], 0, 'Object.keys(obj) returns an array of an object’s own enumerable string property names.'),
  out('objects', 'beginner', 'What is logged when reading a missing property?', 'const obj = { a: 1 };\nconsole.log(obj.b);', 'undefined', 'Accessing a non-existent property on a plain object returns undefined.'),
  mcq('strings', 'beginner', 'Which string method removes whitespace from both ends?', ['strip()', 'trim()', 'clean()', 'pad()'], 1, 'String.prototype.trim() removes leading and trailing whitespace.'),
  out('strings', 'beginner', 'What does `slice(0, 4)` return?', 'console.log("ProvePath".slice(0, 4));', 'Prov', 'slice(0, 4) extracts characters at indices 0, 1, 2, and 3.'),
  mcq('strings', 'beginner', 'Are JavaScript strings mutable?', ['Yes, via index assignment', 'No, strings are immutable', 'Only template literals', 'Only in strict mode'], 1, 'Strings are immutable primitives; methods always return new strings.'),
  mcq('scope-and-hoisting', 'beginner', 'Variables declared with `let` inside an `if` block are scoped to:', ['The global object', 'The enclosing block', 'The entire file', 'Window only'], 1, 'let and const are block-scoped to the nearest enclosing { } block.'),
  mcq('dom-fundamentals', 'beginner', 'Which method selects the first element matching a CSS selector?', ['document.querySelector()', 'document.querySelectorAll()', 'document.getElementsByTagName()', 'document.find()'], 0, 'querySelector returns the first Element within the document that matches the selector.'),
  mcq('events', 'beginner', 'Which method attaches an event handler without overwriting existing handlers?', ['onclick =', 'addEventListener()', 'attach()', 'onEvent()'], 1, 'addEventListener registers multiple listeners without replacing previous ones.'),
  mcq('array-methods', 'beginner', 'Which Array method creates a new array by transforming every element?', ['forEach()', 'map()', 'filter()', 'find()'], 1, 'map() returns a new array populated with the results of calling a callback on every element.'),
  mcq('array-methods', 'beginner', 'Which Array method returns a new array containing only elements that pass a test?', ['filter()', 'reduce()', 'some()', 'every()'], 0, 'filter() creates a shallow copy of elements for which the predicate returns truthy.'),
  mcq('es6-plus-features', 'beginner', 'Which syntax unpacks values from arrays or properties from objects?', ['Destructuring', 'Currying', 'Hoisting', 'Memoization'], 0, 'Destructuring assignment unpacks values from arrays or properties from objects into variables.'),
  mcq('error-handling', 'beginner', 'Which block always executes whether an error was thrown or not?', ['catch', 'finally', 'throw', 'else'], 1, 'The finally block runs after try and catch regardless of outcome.'),
  dbg('debugging', 'beginner', 'What should replace `=` to fix the equality check?', 'const x = 5;\nif (x = 10) console.log("ten");', '===', 'Single = assigns 10 to x; === performs strict equality comparison.'),
  mcq('problem-solving', 'beginner', 'What is the time complexity of accessing an array element by index `arr[i]`?', ['O(1)', 'O(log n)', 'O(n)', 'O(n^2)'], 0, 'Direct index lookup in a dense array is O(1) constant time.'),

  // === 40 INTERMEDIATE QUESTIONS ===
  out('javascript-fundamentals', 'intermediate', 'What is logged due to automatic semicolon insertion or expression grouping?', 'const a = 1 + 2 + "3";\nconsole.log(a);', '33', '1 + 2 evaluates left-to-right to 3, then 3 + "3" concatenates to "33".'),
  out('variables-and-types', 'intermediate', 'What does `Number.isNaN("hello")` return?', 'console.log(Number.isNaN("hello"));', 'false', 'Number.isNaN does not coerce its argument; "hello" is not NaN, so it returns false.'),
  mcq('variables-and-types', 'intermediate', 'What is `typeof []` in JavaScript?', ['"array"', '"object"', '"list"', '"undefined"'], 1, 'Arrays are exotic objects, so typeof [] returns "object". Use Array.isArray() instead.'),
  out('operators-and-expressions', 'intermediate', 'What does nullish coalescing log here?', 'const count = 0;\nconsole.log(count ?? 10);', '0', '?? only falls back for null or undefined, so 0 is preserved.'),
  out('operators-and-expressions', 'intermediate', 'What does optional chaining return when a property is missing?', 'const user = {};\nconsole.log(user.profile?.city);', 'undefined', 'Optional chaining short-circuits to undefined instead of throwing TypeError.'),
  out('conditional-statements', 'intermediate', 'What is logged by short-circuit evaluation?', 'const res = "" || "fallback";\nconsole.log(res);', 'fallback', '"" is falsy, so || evaluates and returns the right-hand operand "fallback".'),
  out('loops', 'intermediate', 'What does `for...of` iterate over on an array?', 'const arr = ["a", "b"];\nconst out = [];\nfor (const v of arr) out.push(v);\nconsole.log(out.join(","));', 'a,b', 'for...of iterates over iterable values ("a", "b"), unlike for...in which iterates over keys.'),
  mcq('functions', 'intermediate', 'How does an arrow function handle `this`?', ['Creates its own dynamic this', 'Lexically inherits this from enclosing scope', 'Always binds this to globalThis', 'Throws if this is referenced'], 1, 'Arrow functions do not have their own this; they capture this lexically.'),
  out('functions', 'intermediate', 'What is logged using rest parameters?', 'function sum(...nums) {\n  return nums.reduce((a, b) => a + b, 0);\n}\nconsole.log(sum(2, 4, 6));', '12', 'Rest parameter ...nums collects arguments into [2, 4, 6], summing to 12.'),
  out('arrays', 'intermediate', 'What happens when copying an array with spread `[...arr]`?', 'const a = [1, 2];\nconst b = [...a];\nb.push(3);\nconsole.log(a.length, b.length);', '2 3', 'Spread creates a shallow copy, so pushing to b does not mutate a.'),
  mcq('arrays', 'intermediate', 'Which method does NOT mutate the original array?', ['splice()', 'sort()', 'slice()', 'reverse()'], 2, 'slice() returns a shallow copy without modifying the original array.'),
  out('objects', 'intermediate', 'What does `Object.assign` do when merging keys?', 'const a = { x: 1, y: 2 };\nconst b = Object.assign({}, a, { y: 5 });\nconsole.log(b.x, b.y);', '1 5', 'Later source objects overwrite earlier properties with the same key.'),
  mcq('objects', 'intermediate', 'Which method freezes an object so properties cannot be added, deleted, or modified?', ['Object.seal()', 'Object.freeze()', 'Object.lock()', 'Object.preventExtensions()'], 1, 'Object.freeze() prevents adding, removing, or modifying existing property values.'),
  out('strings', 'intermediate', 'What is the output of `split` and `join`?', 'console.log("a-b-c".split("-").join(":"));', 'a:b:c', 'split("-") creates ["a", "b", "c"], and join(":") produces "a:b:c".'),
  mcq('scope-and-hoisting', 'intermediate', 'What is the Temporal Dead Zone (TDZ)?', ['Time before var is assigned', 'Period between entering block scope and let/const declaration', 'Async callback delay', 'Garbage collection phase'], 1, 'Accessing a let or const variable in its block before its declaration throws ReferenceError due to TDZ.'),
  out('scope-and-hoisting', 'intermediate', 'What is logged by var hoisting?', 'console.log(x);\nvar x = 5;', 'undefined', 'var declarations are hoisted and initialized to undefined before execution.'),
  out('closures', 'intermediate', 'What is printed to the console?', 'function makeCounter() {\n  let count = 0;\n  return () => ++count;\n}\nconst next = makeCounter();\nconsole.log(next(), next());', '1 2', 'The returned function closes over `count`, preserving state between calls.'),
  out('closures', 'intermediate', 'What is logged by two separate closure instances?', 'function add(x) {\n  return (y) => x + y;\n}\nconst add5 = add(5);\nconsole.log(add5(3));', '8', 'add5 retains x = 5 in its closure and returns 5 + 3 = 8.'),
  mcq('dom-fundamentals', 'intermediate', 'What is the difference between `textContent` and `innerHTML`?', ['textContent parses HTML tags; innerHTML does not', 'textContent treats content as plain text; innerHTML parses HTML', 'They are identical', 'innerHTML only works on <p>'], 1, 'textContent sets/gets raw text safely without HTML parsing, avoiding XSS risks.'),
  mcq('events', 'intermediate', 'What is event delegation?', ['Attaching a single listener to a parent to handle child events via bubbling', 'Stopping all events at window', 'Dispatching custom events only', 'Using setTimeout inside handlers'], 0, 'Event delegation leverages bubbling to handle events from dynamic child elements on a common ancestor.'),
  mcq('events', 'intermediate', 'What does `event.preventDefault()` do?', ['Stops event bubbling', 'Cancels the browser default action for the event', 'Removes the listener', 'Reloads the page'], 1, 'preventDefault() prevents default browser behavior (e.g., form submission) without stopping propagation.'),
  out('array-methods', 'intermediate', 'What is logged by chaining `filter` and `map`?', 'const nums = [1, 2, 3, 4];\nconsole.log(nums.filter(n => n % 2 === 0).map(n => n * 10).join(","));', '20,40', 'filter keeps [2, 4], and map multiplies each by 10 -> [20, 40].'),
  out('array-methods', 'intermediate', 'What does `reduce` return here?', 'const res = [1, 2, 3].reduce((acc, n) => acc + n, 10);\nconsole.log(res);', '16', 'Starting from initial value 10, 10 + 1 + 2 + 3 = 16.'),
  mcq('array-methods', 'intermediate', 'What is the difference between `find()` and `filter()`?', ['find returns the first matching element; filter returns an array', 'find mutates the array', 'filter returns a boolean', 'No difference'], 0, 'find() stops at and returns the first matching element (or undefined); filter() returns all matches in an array.'),
  out('es6-plus-features', 'intermediate', 'What is logged when using a `Set`?', 'const s = new Set([1, 2, 2, 3]);\nconsole.log(s.size);', '3', 'Set stores unique values only, so its size is 3.'),
  mcq('es6-plus-features', 'intermediate', 'Which advantage does `Map` have over a plain object for key-value storage?', ['Keys can be any type (objects, functions, primitives)', 'Always faster JSON serialization', 'Cannot be iterated', 'Auto-sorts keys alphabetically'], 0, 'Map supports any value as a key and preserves insertion order cleanly.'),
  out('promises', 'intermediate', 'What is logged by this Promise chain?', 'Promise.resolve(2)\n  .then(x => x * 3)\n  .then(x => console.log(x));', '6', 'The resolved value 2 is transformed to 6 and logged in the second .then.'),
  mcq('promises', 'intermediate', 'Which Promise combinator waits for all promises to settle regardless of rejection?', ['Promise.all', 'Promise.race', 'Promise.allSettled', 'Promise.any'], 2, 'Promise.allSettled resolves with status objects for every promise once all have fulfilled or rejected.'),
  out('async-await', 'intermediate', 'What does an `async` function always return?', 'async function f() { return 42; }\nconsole.log(f() instanceof Promise);', 'true', 'Every async function wraps its return value in a Promise.'),
  out('async-await', 'intermediate', 'What order of numbers is logged?', 'console.log(1);\nsetTimeout(() => console.log(2), 0);\nPromise.resolve().then(() => console.log(3));\nconsole.log(4);', '1 4 3 2', 'Synchronous logs (1, 4) run first, then microtasks (3), then macrotasks (2).'),
  mcq('error-handling', 'intermediate', 'How should errors from an `await` expression be caught inside an `async` function?', ['Wrap await in try/catch', 'Use window.onerror only', 'They cannot be caught', 'Use switch/case'], 0, 'try/catch around await catches rejected promises just like synchronous exceptions.'),
  out('error-handling', 'intermediate', 'What is logged when throwing a custom Error?', 'try {\n  throw new Error("bad input");\n} catch (e) {\n  console.log(e.message);\n}', 'bad input', 'The Error instance exposes the passed message on e.message.'),
  dbg('debugging', 'intermediate', 'Why does `arr.sort()` sort `[10, 2, 1]` as `[1, 10, 2]`? Enter the missing comparator `a - b` or fix:', 'const nums = [10, 2, 1];\nnums.sort();', '(a, b) => a - b', 'Without a numeric comparator, Array.prototype.sort converts elements to strings and sorts lexicographically.'),
  dbg('debugging', 'intermediate', 'Why does `[1, 2, 3].map(n => { n * 2 })` return `[undefined, undefined, undefined]`?', 'const out = [1, 2, 3].map(n => { n * 2 });', 'return n * 2', 'Curly braces create a block body that requires an explicit return statement.'),
  dbg('debugging', 'intermediate', 'What keyword is missing before `const data = await fetchData()` inside `load()`?', 'function load() { const data = await fetchData(); }', 'async', 'await can only be used inside an async function (or top-level module).'),
  mcq('problem-solving', 'intermediate', 'Which data structure gives O(1) average lookup for checking seen elements in Two Sum?', ['Sorted array', 'Set or Map', 'Linked list', 'Stack'], 1, 'Hash-based Set and Map provide O(1) average-case lookup.'),
  mcq('problem-solving', 'intermediate', 'What is the time complexity of binary search on a sorted array of size n?', ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], 1, 'Binary search halves the search space each step, yielding O(log n).'),
  out('objects', 'intermediate', 'What is logged with computed property names?', 'const key = "role";\nconst u = { [key]: "student" };\nconsole.log(u.role);', 'student', 'Computed property [key] evaluates to "role".'),
  out('functions', 'intermediate', 'What does `Function.length` represent?', 'function fn(a, b, c = 1) {}\nconsole.log(fn.length);', '2', 'Function.length counts parameters before the first one with a default value.'),
  mcq('es6-plus-features', 'intermediate', 'What does `structuredClone(obj)` do?', ['Creates a shallow reference', 'Creates a deep clone of supported JS values', 'Freezes the object', 'Converts object to JSON string'], 1, 'structuredClone performs a deep clone of nested objects/arrays/Maps/Sets.'),

  // === 25 ADVANCED QUESTIONS ===
  out('javascript-fundamentals', 'advanced', 'What is logged by object-to-primitive coercion?', 'console.log([] + []);', '', 'Both empty arrays coerce to "", so "" + "" is an empty string.'),
  out('variables-and-types', 'advanced', 'What is logged by `Object.is(NaN, NaN)`?', 'console.log(Object.is(NaN, NaN));', 'true', 'Unlike ===, Object.is treats NaN as equal to NaN (and distinguishes +0 from -0).'),
  out('scope-and-hoisting', 'advanced', 'What is logged by this classic `var` vs `let` loop?', 'for (let i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i), 0);\n}', '0 1 2', 'let creates a fresh block-scoped binding per iteration, capturing 0, 1, 2.'),
  out('scope-and-hoisting', 'advanced', 'What does `var` log in the same `setTimeout` loop?', 'for (var i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i), 0);\n}', '3 3 3', 'var shares a single function-scoped binding; after the loop finishes, i is 3.'),
  out('closures', 'advanced', 'What is logged by this closure memoization snippet?', 'function once(fn) {\n  let called = false;\n  return () => { if (!called) { called = true; return fn(); } };\n}\nconst init = once(() => "ok");\nconsole.log(init(), init());', 'ok undefined', 'The first call invokes fn() and returns "ok"; subsequent calls skip fn() and return undefined.'),
  mcq('closures', 'advanced', 'What can cause a memory leak with closures in long-lived applications?', ['Holding references to large outer-scope objects in active listeners/timers', 'Using const inside functions', 'Returning primitives from closures', 'Using arrow functions'], 0, 'If a retained closure references large outer variables, GC cannot reclaim them until the closure is released.'),
  mcq('objects', 'advanced', 'What is the prototype of `Object.create(null)`?', ['Object.prototype', 'null', 'Function.prototype', 'undefined'], 1, 'Object.create(null) creates a dictionary object with null as its prototype (no inherited keys like toString).'),
  out('objects', 'advanced', 'What does `this` bind to when a method is detached?', 'const obj = { x: 10, getX() { return this?.x; } };\nconst fn = obj.getX;\nconsole.log(fn());', 'undefined', 'Calling a detached method as a plain function loses the obj receiver (this is undefined in strict mode).'),
  mcq('events', 'advanced', 'In DOM event propagation, what is the order of phases?', ['Target -> Bubbling -> Capturing', 'Capturing -> Target -> Bubbling', 'Bubbling -> Capturing -> Target', 'Target only'], 1, 'Events travel down from window during Capturing, reach Target, then bubble back up.'),
  out('array-methods', 'advanced', 'What does `flatMap` produce here?', 'console.log([1, 2].flatMap(x => [x, x * 2]).join(","));', '1,2,2,4', 'flatMap maps each item to an array and flattens the result by one level.'),
  mcq('es6-plus-features', 'advanced', 'Why are `WeakMap` keys restricted to objects/symbols?', ['To allow garbage collection when no other references to the key exist', 'For faster sorting', 'Because strings are mutable', 'WeakMap only works in Node.js'], 0, 'WeakMap holds weak references to keys so entries are garbage-collected automatically when keys are unreachable.'),
  mcq('es6-plus-features', 'advanced', 'What is a `Symbol` primarily used for in JavaScript objects?', ['Creating unique, non-colliding property keys', 'Encrypting strings', 'Compressing arrays', 'Replacing JSON'], 0, 'Symbols are guaranteed unique primitives, ideal for non-colliding metadata keys and well-known protocols.'),
  out('promises', 'advanced', 'What does `Promise.race` resolve to here?', 'const p1 = new Promise(r => setTimeout(() => r("slow"), 50));\nconst p2 = Promise.resolve("fast");\nPromise.race([p1, p2]).then(v => console.log(v));', 'fast', 'Promise.race settles as soon as the first promise settles ("fast").'),
  out('promises', 'advanced', 'What happens when `.catch()` returns a normal value?', 'Promise.reject("err")\n  .catch(() => "recovered")\n  .then(v => console.log(v));', 'recovered', 'Returning a value from .catch() recovers the chain into a fulfilled Promise.'),
  out('async-await', 'advanced', 'What is logged with microtasks queued inside `async`?', 'async function run() {\n  console.log("A");\n  await Promise.resolve();\n  console.log("B");\n}\nrun();\nconsole.log("C");', 'A C B', 'Code before await runs synchronously ("A"), then caller continues ("C"), then post-await resumes as a microtask ("B").'),
  mcq('async-await', 'advanced', 'How do you run two independent async calls concurrently rather than sequentially?', ['Use Promise.all([fn1(), fn2()])', 'Use two sequential await statements', 'Use JSON.stringify', 'Use Object.freeze'], 0, 'Starting both promises together and awaiting Promise.all runs them concurrently.'),
  mcq('error-handling', 'advanced', 'What happens if a Promise rejects without any `.catch()` or `try/catch` handler?', ['Silently converts to null', 'Triggers unhandledRejection in Node.js / browsers', 'Automatically retries 3 times', 'Halts the entire OS'], 1, 'Unhandled rejections emit unhandledrejection events and can terminate Node.js processes.'),
  dbg('debugging', 'advanced', 'Fix the `forEach` async bug: why does `await` inside `items.forEach(async item => ...)` not pause the outer function?', 'async function processAll(items) {\n  items.forEach(async (x) => await save(x));\n}', 'for...of', 'Array.prototype.forEach ignores returned promises; use a for...of loop or Promise.all(items.map(...)).'),
  dbg('debugging', 'advanced', 'What is wrong with `if (a == null)` vs `if (a === undefined)` when checking for both null and undefined?', 'if (a === undefined) return;', 'a == null', 'a == null checks both null and undefined cleanly, whereas a === undefined misses null.'),
  mcq('problem-solving', 'advanced', 'What is the time complexity of Merge Sort in the worst case?', ['O(n)', 'O(n log n)', 'O(n^2)', 'O(log n)'], 1, 'Merge Sort divides in log n levels and merges n elements per level, giving O(n log n) worst-case.'),
  mcq('problem-solving', 'advanced', 'Why is `Map` preferred for an LRU Cache in JavaScript?', ['Map preserves insertion order and supports O(1) delete/set', 'Map sorts keys by value', 'Map automatically persists to disk', 'Map uses zero memory'], 0, 'Map maintains insertion order and provides O(1) get, set, and delete.'),
  out('functions', 'advanced', 'What is logged by `call` vs `bind`?', 'function show(p) { return p + ":" + this.id; }\nconst bound = show.bind({ id: 7 }, "ID");\nconsole.log(bound());', 'ID:7', 'bind permanently sets this to { id: 7 } and partially applies "ID".'),
  out('arrays', 'advanced', 'What happens with sparse array holes in `map`?', 'const a = [1, , 3];\nconsole.log(a.map(x => x * 2).length);', '3', 'map preserves array length and skips empty slots, keeping length 3.'),
  mcq('closures', 'advanced', 'In JavaScript, what is currying?', ['Transforming f(a, b) into f(a)(b) using nested closures', 'Sorting an array in place', 'Converting JSON to objects', 'Running code in Web Workers'], 0, 'Currying decomposes a multi-argument function into a sequence of unary functions.'),
  mcq('javascript-fundamentals', 'advanced', 'Which queue has higher priority after the current call stack empties in the JS event loop?', ['Macrotask queue (setTimeout)', 'Microtask queue (Promise callbacks)', 'Animation frame queue', 'Idle callback queue'], 1, 'All queued microtasks drain completely before the event loop picks the next macrotask.'),
];

export async function seedJavaScriptQuestions(topicMap) {
  let inserted = 0;
  let skipped = 0;
  const questionIdsByDifficulty = { beginner: [], intermediate: [], advanced: [] };

  for (const item of QUESTIONS) {
    const topic = topicMap[item.topicSlug] || topicMap['javascript-fundamentals'];
    const { topicSlug, ...rest } = item;
    const doc = { ...rest, topicId: topic._id, isActive: true };

    let existing = await Question.findOne({ topicId: topic._id, prompt: doc.prompt });
    if (!existing) {
      existing = await Question.create(doc);
      inserted += 1;
    } else {
      skipped += 1;
    }
    questionIdsByDifficulty[doc.difficulty].push(existing._id);
  }

  return {
    entity: 'questions',
    inserted,
    skipped,
    total: await Question.countDocuments(),
    questionIdsByDifficulty,
  };
}
