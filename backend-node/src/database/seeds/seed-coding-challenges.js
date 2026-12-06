import { CodingChallenge } from '../../models/CodingChallenge.js';

function ch(slug, title, difficulty, topicSlug, description, problemStatement, functionSignature, starterCode, testCases, timeComplexity = 'O(n)', spaceComplexity = 'O(1)', points = 10) {
  return {
    slug,
    title,
    difficulty,
    topicSlug,
    description,
    problemStatement,
    inputFormat: 'Function arguments as specified in the signature.',
    outputFormat: 'Return the computed value.',
    constraints: ['Inputs fit within standard JavaScript safe integer/array bounds.'],
    examples: testCases.filter((t) => !t.isHidden).map((t) => ({ input: t.input, output: t.expectedOutput })),
    starterCode,
    functionSignature,
    testCases,
    timeComplexity,
    spaceComplexity,
    points,
  };
}

const CHALLENGES = [
  // 10 Beginner
  ch('sum-of-even-numbers', 'Sum of Even Numbers', 'beginner', 'array-methods', 'Sum all even integers in an array.', 'Given an array of integers nums, return the sum of all even numbers.', 'function sumEven(nums)', 'function sumEven(nums) {\n  // return sum of even integers\n}', [
    { input: '[1, 2, 3, 4, 6]', expectedOutput: '12', isHidden: false },
    { input: '[1, 3, 5]', expectedOutput: '0', isHidden: false },
    { input: '[-2, 4, 7]', expectedOutput: '2', isHidden: true },
  ]),
  ch('reverse-a-string', 'Reverse a String', 'beginner', 'strings', 'Reverse characters of a string.', 'Given a string s, return the reversed string without using Array.reverse().', 'function reverseString(s)', 'function reverseString(s) {\n  // return reversed string\n}', [
    { input: '"provepath"', expectedOutput: '"htapevorp"', isHidden: false },
    { input: '"js"', expectedOutput: '"sj"', isHidden: true },
  ], 'O(n)', 'O(n)'),
  ch('find-maximum-element', 'Find Maximum Element', 'beginner', 'arrays', 'Return the largest number in an array.', 'Given a non-empty array of numbers arr, return its maximum value.', 'function findMax(arr)', 'function findMax(arr) {\n  // return largest number\n}', [
    { input: '[3, 9, 2, 15, 6]', expectedOutput: '15', isHidden: false },
    { input: '[-10, -3, -20]', expectedOutput: '-3', isHidden: true },
  ]),
  ch('check-palindrome', 'Palindrome Check', 'beginner', 'strings', 'Check if a string reads the same backward.', 'Return true if string s is a palindrome (case-sensitive), else false.', 'function isPalindrome(s)', 'function isPalindrome(s) {\n  // return boolean\n}', [
    { input: '"racecar"', expectedOutput: 'true', isHidden: false },
    { input: '"hello"', expectedOutput: 'false', isHidden: true },
  ]),
  ch('count-vowels', 'Count Vowels', 'beginner', 'strings', 'Count vowels in a string.', 'Return the count of a, e, i, o, u (case-insensitive) in string s.', 'function countVowels(s)', 'function countVowels(s) {\n  // return vowel count\n}', [
    { input: '"ProvePath"', expectedOutput: '3', isHidden: false },
    { input: '"xyz"', expectedOutput: '0', isHidden: true },
  ]),
  ch('factorial-iterative', 'Factorial of N', 'beginner', 'loops', 'Compute n! iteratively.', 'Given a non-negative integer n, return n!.', 'function factorial(n)', 'function factorial(n) {\n  // return factorial\n}', [
    { input: '5', expectedOutput: '120', isHidden: false },
    { input: '0', expectedOutput: '1', isHidden: true },
  ]),
  ch('fizzbuzz-array', 'FizzBuzz Sequence', 'beginner', 'conditional-statements', 'Generate FizzBuzz sequence from 1 to n.', 'Return an array of strings/numbers from 1 to n replacing multiples of 3 with "Fizz", 5 with "Buzz", both with "FizzBuzz".', 'function fizzBuzz(n)', 'function fizzBuzz(n) {\n  // return array\n}', [
    { input: '5', expectedOutput: '["1","2","Fizz","4","Buzz"]', isHidden: false },
    { input: '3', expectedOutput: '["1","2","Fizz"]', isHidden: true },
  ], 'O(n)', 'O(n)'),
  ch('sum-of-digits', 'Sum of Digits', 'beginner', 'operators-and-expressions', 'Sum all digits of a non-negative integer.', 'Given integer n >= 0, return the sum of its decimal digits.', 'function sumDigits(n)', 'function sumDigits(n) {\n  // return digit sum\n}', [
    { input: '1234', expectedOutput: '10', isHidden: false },
    { input: '905', expectedOutput: '14', isHidden: true },
  ], 'O(log n)', 'O(1)'),
  ch('remove-duplicates-array', 'Unique Array Elements', 'beginner', 'arrays', 'Remove duplicate values preserving order.', 'Given an array arr, return a new array with duplicates removed.', 'function uniqueArray(arr)', 'function uniqueArray(arr) {\n  // return unique values\n}', [
    { input: '[1, 2, 2, 3, 1]', expectedOutput: '[1,2,3]', isHidden: false },
    { input: '["a","b","a"]', expectedOutput: '["a","b"]', isHidden: true },
  ], 'O(n)', 'O(n)'),
  ch('celsius-to-fahrenheit', 'Celsius to Fahrenheit', 'beginner', 'functions', 'Convert Celsius temperature to Fahrenheit.', 'Return (c * 9/5) + 32.', 'function toFahrenheit(c)', 'function toFahrenheit(c) {\n  // convert temperature\n}', [
    { input: '0', expectedOutput: '32', isHidden: false },
    { input: '100', expectedOutput: '212', isHidden: true },
  ], 'O(1)', 'O(1)'),

  // 10 Intermediate
  ch('two-sum-indices', 'Two Sum', 'intermediate', 'problem-solving', 'Find two indices that sum to target.', 'Given nums and target, return [i, j] with i < j where nums[i] + nums[j] === target.', 'function twoSum(nums, target)', 'function twoSum(nums, target) {\n  // use a Map for O(n)\n}', [
    { input: '[2, 7, 11, 15], 9', expectedOutput: '[0,1]', isHidden: false },
    { input: '[3, 2, 4], 6', expectedOutput: '[1,2]', isHidden: true },
  ], 'O(n)', 'O(n)', 20),
  ch('character-frequency-map', 'Character Frequency', 'intermediate', 'objects', 'Count character occurrences in a string.', 'Return an object mapping each character in s to its frequency.', 'function charFrequency(s)', 'function charFrequency(s) {\n  // return frequency object\n}', [
    { input: '"aab"', expectedOutput: '{"a":2,"b":1}', isHidden: false },
    { input: '"js"', expectedOutput: '{"j":1,"s":1}', isHidden: true },
  ], 'O(n)', 'O(k)', 20),
  ch('flatten-one-level', 'Flatten Nested Array', 'intermediate', 'arrays', 'Flatten arbitrarily nested arrays.', 'Return a single flat array containing all elements in order.', 'function flattenArray(arr)', 'function flattenArray(arr) {\n  // recursively flatten\n}', [
    { input: '[1, [2, [3, 4]], 5]', expectedOutput: '[1,2,3,4,5]', isHidden: false },
    { input: '[[1], [], [2]]', expectedOutput: '[1,2]', isHidden: true },
  ], 'O(n)', 'O(n)', 20),
  ch('group-by-property', 'Group Objects by Key', 'intermediate', 'array-methods', 'Group an array of objects by a property name.', 'Given items and key, return an object grouping items by item[key].', 'function groupBy(items, key)', 'function groupBy(items, key) {\n  // group with reduce\n}', [
    { input: '[{"t":"a","v":1},{"t":"b","v":2},{"t":"a","v":3}], "t"', expectedOutput: '{"a":[{"t":"a","v":1},{"t":"a","v":3}],"b":[{"t":"b","v":2}]}', isHidden: false },
    { input: '[], "t"', expectedOutput: '{}', isHidden: true },
  ], 'O(n)', 'O(n)', 20),
  ch('valid-anagram', 'Valid Anagram', 'intermediate', 'strings', 'Check if two strings are anagrams.', 'Return true if t is an anagram of s, else false.', 'function isAnagram(s, t)', 'function isAnagram(s, t) {\n  // compare frequencies\n}', [
    { input: '"listen", "silent"', expectedOutput: 'true', isHidden: false },
    { input: '"rat", "car"', expectedOutput: 'false', isHidden: true },
  ], 'O(n)', 'O(1)', 20),
  ch('chunk-array', 'Chunk Array', 'intermediate', 'loops', 'Split an array into chunks of size k.', 'Return an array of subarrays of length k (last chunk may be shorter).', 'function chunkArray(arr, k)', 'function chunkArray(arr, k) {\n  // split into chunks\n}', [
    { input: '[1,2,3,4,5], 2', expectedOutput: '[[1,2],[3,4],[5]]', isHidden: false },
    { input: '[1,2], 5', expectedOutput: '[[1,2]]', isHidden: true },
  ], 'O(n)', 'O(n)', 20),
  ch('binary-search-index', 'Binary Search', 'intermediate', 'problem-solving', 'Find target index in a sorted array.', 'Return index of target in sorted nums, or -1 if not found.', 'function binarySearch(nums, target)', 'function binarySearch(nums, target) {\n  // O(log n) binary search\n}', [
    { input: '[1,3,5,7,9], 7', expectedOutput: '3', isHidden: false },
    { input: '[1,3,5], 2', expectedOutput: '-1', isHidden: true },
  ], 'O(log n)', 'O(1)', 20),
  ch('closure-counter-factory', 'Closure Counter Factory', 'intermediate', 'closures', 'Create an independent counter function.', 'Return a function that increments and returns a private counter starting from start.', 'function createCounter(start)', 'function createCounter(start = 0) {\n  // return closure\n}', [
    { input: 'start=10, 3 calls', expectedOutput: '[10,11,12]', isHidden: false },
    { input: 'start=0, 2 calls', expectedOutput: '[0,1]', isHidden: true },
  ], 'O(1)', 'O(1)', 20),
  ch('deep-pick-keys', 'Pick Object Properties', 'intermediate', 'objects', 'Select specific keys from an object.', 'Return a new object containing only the keys present in both obj and keys array.', 'function pickKeys(obj, keys)', 'function pickKeys(obj, keys) {\n  // return picked object\n}', [
    { input: '{"a":1,"b":2,"c":3}, ["a","c"]', expectedOutput: '{"a":1,"c":3}', isHidden: false },
    { input: '{"a":1}, ["x"]', expectedOutput: '{}', isHidden: true },
  ], 'O(k)', 'O(k)', 20),
  ch('second-largest-number', 'Second Largest Distinct Number', 'intermediate', 'arrays', 'Find the second largest unique value.', 'Return the second largest distinct number in nums, or null if fewer than 2 distinct numbers exist.', 'function secondLargest(nums)', 'function secondLargest(nums) {\n  // single pass\n}', [
    { input: '[10, 5, 20, 20, 8]', expectedOutput: '10', isHidden: false },
    { input: '[4, 4, 4]', expectedOutput: 'null', isHidden: true },
  ], 'O(n)', 'O(1)', 20),

  // 5 Advanced
  ch('debounce-utility', 'Implement Debounce', 'advanced', 'closures', 'Delay invoking fn until wait ms elapse.', 'Return a debounced wrapper around fn that resets its timer on each call.', 'function debounce(fn, wait)', 'function debounce(fn, wait) {\n  // return debounced function\n}', [
    { input: 'rapid 3 calls within wait', expectedOutput: '1 invocation', isHidden: false },
    { input: 'spaced calls > wait', expectedOutput: '2 invocations', isHidden: true },
  ], 'O(1)', 'O(1)', 30),
  ch('memoize-function', 'Implement Memoize', 'advanced', 'closures', 'Cache function results by arguments.', 'Return a memoized version of fn caching results for identical argument tuples.', 'function memoize(fn)', 'function memoize(fn) {\n  // cache using Map\n}', [
    { input: 'add(2,3) called twice', expectedOutput: 'fn invoked once, returns 5', isHidden: false },
    { input: 'add(2,3) then add(3,2)', expectedOutput: 'fn invoked twice', isHidden: true },
  ], 'O(1)', 'O(n)', 30),
  ch('promise-all-polyfill', 'Implement promiseAll', 'advanced', 'promises', 'Resolve array of promises preserving order.', 'Given an array of promises/values, return a Promise resolving to results in order or rejecting on first failure.', 'function promiseAll(items)', 'function promiseAll(items) {\n  // return new Promise\n}', [
    { input: '[Promise.resolve(1), 2, Promise.resolve(3)]', expectedOutput: '[1,2,3]', isHidden: false },
    { input: '[Promise.resolve(1), Promise.reject("err")]', expectedOutput: 'rejects "err"', isHidden: true },
  ], 'O(n)', 'O(n)', 30),
  ch('deep-clone-object', 'Deep Clone Object', 'advanced', 'objects', 'Deeply clone plain objects and arrays.', 'Return a deep copy of value without shared nested object references.', 'function deepClone(value)', 'function deepClone(value) {\n  // handle primitives, arrays, plain objects\n}', [
    { input: '{"a":{"b":[1,2]}}', expectedOutput: '{"a":{"b":[1,2]}} (new refs)', isHidden: false },
    { input: 'null', expectedOutput: 'null', isHidden: true },
  ], 'O(n)', 'O(n)', 30),
  ch('lru-cache-capacity', 'LRU Cache', 'advanced', 'es6-plus-features', 'Design a Least Recently Used cache.', 'Implement LRUCache(capacity) with O(1) get(key) and put(key, value) using Map.', 'class LRUCache', 'class LRUCache {\n  constructor(capacity) {\n    // initialize Map\n  }\n  get(key) {}\n  put(key, value) {}\n}', [
    { input: 'cap=2, put(1,1), put(2,2), get(1), put(3,3), get(2)', expectedOutput: 'get(1)=1, get(2)=-1', isHidden: false },
    { input: 'cap=1, put(1,10), put(2,20), get(1)', expectedOutput: '-1', isHidden: true },
  ], 'O(1)', 'O(capacity)', 30),
];

export async function seedCodingChallenges(jsSkill, topicMap) {
  let inserted = 0;
  let skipped = 0;
  for (const item of CHALLENGES) {
    const topic = topicMap[item.topicSlug] || topicMap['problem-solving'];
    const { topicSlug, ...rest } = item;
    const doc = { ...rest, skillId: jsSkill._id, topicId: topic._id };
    const res = await CodingChallenge.updateOne(
      { slug: doc.slug },
      { $setOnInsert: doc },
      { upsert: true }
    );
    if (res.upsertedCount > 0) inserted += 1;
    else skipped += 1;
  }
  return { entity: 'coding_challenges', inserted, skipped, total: await CodingChallenge.countDocuments() };
}
