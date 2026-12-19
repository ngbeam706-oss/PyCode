import { ARRAY_PROBLEMS } from './arrays.js';
import { STRING_AND_HASH_PROBLEMS } from './strings.js';
import { ALGO_AND_STDIN_PROBLEMS } from './algorithms.js';
import { MORE_DSA_PROBLEMS } from './moreProblems.js';
import { BATCH2_DSA_PROBLEMS } from './batch2.js';
import { BATCH3_DSA_PROBLEMS } from './batch3.js';
import { BATCH4_DSA_PROBLEMS } from './batch4.js';
import { BATCH5_DSA_PROBLEMS } from './batch5.js';

export const DSA_CATEGORIES = [
  'All',
  'Arrays',
  'Strings',
  'Hash Maps',
  'Two Pointers',
  'Sliding Window',
  'Searching',
  'Sorting',
  'Recursion',
  'Backtracking',
  'Linked Lists',
  'Stack',
  'Queue',
  'Trees',
  'Graphs',
  'Dynamic Programming',
];

export const ALL_PROBLEMS = [
  ...ARRAY_PROBLEMS,
  ...STRING_AND_HASH_PROBLEMS,
  ...ALGO_AND_STDIN_PROBLEMS,
  ...MORE_DSA_PROBLEMS,
  ...BATCH2_DSA_PROBLEMS,
  ...BATCH3_DSA_PROBLEMS,
  ...BATCH4_DSA_PROBLEMS,
  ...BATCH5_DSA_PROBLEMS,
];

export function getProblemById(problemId) {
  return ALL_PROBLEMS.find((p) => p.id === problemId) || null;
}
