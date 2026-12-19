import { STORES, dbGet, dbGetAll, dbPut, recordActivity } from './database';

export async function getChallengeProgressMap() {
  const records = await dbGetAll(STORES.CHALLENGE_PROGRESS);
  const map = {};
  for (const r of records) {
    map[r.problemId] = r;
  }
  return map;
}

export async function getProblemSubmissions(problemId) {
  const all = await dbGetAll(STORES.SUBMISSIONS);
  return all
    .filter((s) => s.problemId === problemId)
    .sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt));
}

export async function getAllSubmissions() {
  const all = await dbGetAll(STORES.SUBMISSIONS);
  return all.sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt));
}

export async function recordSubmission({ problem, passedCount, totalCount, status, durationMs }) {
  const now = new Date().toISOString();
  const isAccepted = passedCount === totalCount && totalCount > 0 && status === 'Completed';

  const submission = {
    id: `sub_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    problemId: problem.id,
    problemTitle: problem.title,
    difficulty: problem.difficulty,
    category: problem.category,
    status: isAccepted ? 'accepted' : 'failed',
    passedTests: passedCount,
    totalTests: totalCount,
    durationMs: durationMs ?? 0,
    submittedAt: now,
  };
  await dbPut(STORES.SUBMISSIONS, submission);

  const existing = await dbGet(STORES.CHALLENGE_PROGRESS, problem.id);
  const nextStatus =
    existing?.status === 'solved' || isAccepted ? 'solved' : 'attempted';

  await dbPut(STORES.CHALLENGE_PROGRESS, {
    problemId: problem.id,
    status: nextStatus,
    bestPassed: Math.max(existing?.bestPassed || 0, passedCount),
    totalTests: totalCount,
    attempts: (existing?.attempts || 0) + 1,
    solvedAt: existing?.solvedAt || (isAccepted ? now : null),
    updatedAt: now,
  });

  await recordActivity({
    type: isAccepted ? 'challenge_solved' : 'challenge_attempted',
    targetId: problem.id,
    label: `${isAccepted ? 'Solved' : 'Attempted'} ${problem.title}`,
    durationSeconds: 180,
    meta: { passedCount, totalCount },
  });

  return submission;
}
