import { STORES, dbGetAll } from './database';
import { CURRICULUM_LEVELS, ALL_LESSON_SUMMARIES } from '../data/curriculum';
import { ALL_PROBLEMS } from '../data/exercises';
import { listFiles } from './workspaceService';

export function getDailyChallenge(date = new Date()) {
  if (ALL_PROBLEMS.length === 0) return null;
  const dateStr = date.toISOString().slice(0, 10);
  let hash = 0;
  for (let i = 0; i < dateStr.length; i += 1) {
    hash = (hash * 31 + dateStr.charCodeAt(i)) >>> 0;
  }
  return ALL_PROBLEMS[hash % ALL_PROBLEMS.length];
}

export function calculateStreak(activityLogs) {
  if (!activityLogs || activityLogs.length === 0) return 0;
  const activeDates = new Set(activityLogs.map((a) => a.date).filter(Boolean));
  if (activeDates.size === 0) return 0;

  const today = new Date();
  const todayStr = today.toISOString().slice(0, 10);
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().slice(0, 10);

  let cursor = null;
  if (activeDates.has(todayStr)) {
    cursor = new Date(todayStr);
  } else if (activeDates.has(yesterdayStr)) {
    cursor = new Date(yesterdayStr);
  } else {
    return 0;
  }

  let streak = 0;
  while (true) {
    const key = cursor.toISOString().slice(0, 10);
    if (!activeDates.has(key)) break;
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function getLearningLevel(completionPct) {
  if (completionPct >= 80) return 'Advanced Practitioner';
  if (completionPct >= 45) return 'Intermediate Builder';
  if (completionPct >= 15) return 'Core Explorer';
  return 'Python Beginner';
}

export async function getProgressSummary() {
  const [lessonRecords, challengeRecords, submissions, activityLogs, savedFiles] =
    await Promise.all([
      dbGetAll(STORES.LESSON_PROGRESS),
      dbGetAll(STORES.CHALLENGE_PROGRESS),
      dbGetAll(STORES.SUBMISSIONS),
      dbGetAll(STORES.ACTIVITY_LOGS),
      listFiles(),
    ]);

  const lessonMap = {};
  for (const r of lessonRecords) lessonMap[r.lessonId] = r;

  const completedLessonsList = ALL_LESSON_SUMMARIES.filter(
    (l) => lessonMap[l.id]?.status === 'completed'
  );
  const totalLessons = ALL_LESSON_SUMMARIES.length;
  const lessonsCompleted = completedLessonsList.length;
  const completionPct =
    totalLessons > 0 ? Math.round((lessonsCompleted / totalLessons) * 100) : 0;

  const sortedVisited = [...lessonRecords].sort(
    (a, b) => new Date(b.lastOpenedAt || 0) - new Date(a.lastOpenedAt || 0)
  );
  const lastOpenedRecord = sortedVisited[0] || null;
  const lastOpenedLesson = lastOpenedRecord
    ? {
        ...ALL_LESSON_SUMMARIES.find((l) => l.id === lastOpenedRecord.lessonId),
        ...lastOpenedRecord,
      }
    : null;

  const challengeMap = {};
  for (const c of challengeRecords) challengeMap[c.problemId] = c;

  const problemsSolved = ALL_PROBLEMS.filter(
    (p) => challengeMap[p.id]?.status === 'solved'
  ).length;
  const attemptedChallenges = challengeRecords.length;
  const totalSubmissions = submissions.length;

  let passedTestsSum = 0;
  let totalTestsSum = 0;
  for (const s of submissions) {
    passedTestsSum += s.passedTests || 0;
    totalTestsSum += s.totalTests || 0;
  }
  const accuracyPct =
    totalTestsSum > 0 ? Math.round((passedTestsSum / totalTestsSum) * 100) : 0;

  const streakDays = calculateStreak(activityLogs);
  const totalSeconds = activityLogs.reduce(
    (acc, a) => acc + (a.durationSeconds || 0),
    0
  );
  const estimatedMinutes = Math.round(totalSeconds / 60);

  // Weekly activity (last 7 days)
  const weeklyActivity = [];
  for (let offset = 6; offset >= 0; offset -= 1) {
    const d = new Date();
    d.setDate(d.getDate() - offset);
    const key = d.toISOString().slice(0, 10);
    const label = d.toLocaleDateString(undefined, { weekday: 'short' });
    const count = activityLogs.filter((a) => a.date === key).length;
    weeklyActivity.push({ date: key, day: label, activities: count });
  }

  // Level-wise completion
  const levelBreakdown = CURRICULUM_LEVELS.map((lvl) => {
    const done = lvl.lessons.filter(
      (l) => lessonMap[l.id]?.status === 'completed'
    ).length;
    return {
      name: `L${lvl.number}`,
      title: lvl.title,
      completed: done,
      total: lvl.lessons.length,
    };
  });

  // Difficulty-wise DSA
  const difficultyBreakdown = ['Easy', 'Medium', 'Hard'].map((diff) => {
    const group = ALL_PROBLEMS.filter((p) => p.difficulty === diff);
    const solved = group.filter((p) => challengeMap[p.id]?.status === 'solved').length;
    return { difficulty: diff, solved, total: group.length };
  });

  // Recommendations (strictly from static curriculum & real progress)
  const nextIncompleteLesson =
    ALL_LESSON_SUMMARIES.find((l) => lessonMap[l.id]?.status !== 'completed') || null;
  const unattemptedProblem =
    ALL_PROBLEMS.find((p) => !challengeMap[p.id]) || null;

  const recentActivities = [...activityLogs]
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
    .slice(0, 10);

  return {
    lessonsCompleted,
    totalLessons,
    completionPct,
    learningLevel: getLearningLevel(completionPct),
    lastOpenedLesson,
    problemsSolved,
    attemptedChallenges,
    totalProblems: ALL_PROBLEMS.length,
    totalSubmissions,
    accuracyPct,
    streakDays,
    estimatedMinutes,
    dailyChallenge: getDailyChallenge(),
    recentFiles: savedFiles.slice(0, 5),
    nextIncompleteLesson,
    unattemptedProblem,
    weeklyActivity,
    levelBreakdown,
    difficultyBreakdown,
    recentActivities,
    completedLessonsList,
  };
}
