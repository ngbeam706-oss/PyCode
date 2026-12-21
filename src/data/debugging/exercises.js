import { LOW_DEBUGGING_EXERCISES } from './low.js';
import { MEDIUM_DEBUGGING_EXERCISES } from './medium.js';
import { HARD_DEBUGGING_EXERCISES } from './hard.js';

export const DEBUGGING_CATEGORIES = [
  'All',
  'SyntaxError',
  'IndentationError',
  'NameError',
  'TypeError',
  'ValueError',
  'IndexError',
  'KeyError',
  'AttributeError',
  'ZeroDivisionError',
  'ImportError',
  'LogicError',
  'Timeout',
];

export const DEBUGGING_DIFFICULTIES = ['All', 'Low', 'Medium', 'Hard'];

export const DEBUGGING_EXERCISES = [
  ...LOW_DEBUGGING_EXERCISES,
  ...MEDIUM_DEBUGGING_EXERCISES,
  ...HARD_DEBUGGING_EXERCISES,
];
