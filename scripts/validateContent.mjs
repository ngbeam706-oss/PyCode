import { CURRICULUM_LEVELS, ALL_LESSON_SUMMARIES } from '../src/data/curriculum.js';
import { ALL_PROBLEMS, DSA_CATEGORIES } from '../src/data/exercises/index.js';
import { DEBUGGING_EXERCISES, DEBUGGING_CATEGORIES } from '../src/data/debugging/exercises.js';

const errors = [];

function assert(condition, message) {
  if (!condition) errors.push(message);
}

// 1. Validate Lessons
const lessonIds = new Set();
for (const lvl of CURRICULUM_LEVELS) {
  const mod = await lvl.loader();
  const loadedLessons = mod.LESSONS || [];
  const loadedMap = new Map(loadedLessons.map((l) => [l.id, l]));

  for (const summary of lvl.lessons) {
    assert(!lessonIds.has(summary.id), `Duplicate lesson ID: ${summary.id}`);
    lessonIds.add(summary.id);

    const full = loadedMap.get(summary.id);
    assert(Boolean(full), `Missing lesson body for ${summary.id} in ${lvl.id}`);
    if (full) {
      assert(Boolean(full.runnableCode), `Lesson ${summary.id} missing runnableCode`);
      assert(Boolean(full.concept), `Lesson ${summary.id} missing concept`);
      if (full.realTimeExamples) {
        assert(
          Array.isArray(full.realTimeExamples) && full.realTimeExamples.length >= 1,
          `Lesson ${summary.id} realTimeExamples must be a non-empty array`
        );
        for (const ex of full.realTimeExamples) {
          assert(Boolean(ex.title && ex.scenario && ex.code), `Lesson ${summary.id} has incomplete realTimeExample`);
        }
      }
      for (const relId of full.relatedLessonIds || []) {
        assert(
          ALL_LESSON_SUMMARIES.some((l) => l.id === relId),
          `Lesson ${summary.id} references unknown relatedLessonId: ${relId}`
        );
      }
    }
  }
}

// 2. Validate DSA Problems
const problemIds = new Set();
for (const p of ALL_PROBLEMS) {
  assert(!problemIds.has(p.id), `Duplicate problem ID: ${p.id}`);
  problemIds.add(p.id);
  assert(DSA_CATEGORIES.includes(p.category), `Problem ${p.id} has invalid category: ${p.category}`);
  assert(['Easy', 'Medium', 'Hard'].includes(p.difficulty), `Problem ${p.id} has invalid difficulty: ${p.difficulty}`);
  assert(Array.isArray(p.testCases) && p.testCases.length > 0, `Problem ${p.id} has no testCases`);
  assert(Boolean(p.starterCode), `Problem ${p.id} missing starterCode`);
  assert(Boolean(p.solution), `Problem ${p.id} missing solution`);

  if (p.evaluationType === 'function') {
    assert(Boolean(p.functionName), `Function problem ${p.id} missing functionName`);
    assert(
      p.starterCode.includes(`def ${p.functionName}(`),
      `Problem ${p.id} starterCode does not define def ${p.functionName}(`
    );
    assert(
      p.solution.includes(`def ${p.functionName}(`),
      `Problem ${p.id} solution does not define def ${p.functionName}(`
    );
  }
}

// 3. Validate Debugging Exercises
const debugIds = new Set();
const validDebugDifficulties = new Set(['Low', 'Medium', 'Hard']);
const debugDifficultyCounts = { Low: 0, Medium: 0, Hard: 0 };
for (const d of DEBUGGING_EXERCISES) {
  assert(!debugIds.has(d.id), `Duplicate debugging ID: ${d.id}`);
  debugIds.add(d.id);
  assert(
    DEBUGGING_CATEGORIES.includes(d.category),
    `Debug exercise ${d.id} has invalid category: ${d.category}`
  );
  assert(
    validDebugDifficulties.has(d.difficulty),
    `Debug exercise ${d.id} has invalid difficulty: ${d.difficulty}`
  );
  if (validDebugDifficulties.has(d.difficulty)) {
    debugDifficultyCounts[d.difficulty] += 1;
  }
  assert(d.expectedOutput !== undefined, `Debug exercise ${d.id} missing expectedOutput`);
  assert(Boolean(d.buggyCode), `Debug exercise ${d.id} missing buggyCode`);
  assert(Boolean(d.solution), `Debug exercise ${d.id} missing solution`);
  assert(Boolean(d.explanation), `Debug exercise ${d.id} missing explanation`);
  assert(Boolean(d.howUsed), `Debug exercise ${d.id} missing howUsed`);
  assert(Boolean(d.whenUseful), `Debug exercise ${d.id} missing whenUseful`);
  assert(Boolean(d.preventionTip), `Debug exercise ${d.id} missing preventionTip`);
}

if (errors.length > 0) {
  console.error('❌ Content validation failed:');
  for (const err of errors) console.error(' -', err);
  process.exit(1);
}

console.log(
  `✅ Content validation passed: ${lessonIds.size} lessons, ${problemIds.size} DSA problems, ${debugIds.size} debugging exercises.`
);
