import { STORES, dbGet, dbGetAll, dbPut, recordActivity } from './database';

export async function getLessonProgressMap() {
  const records = await dbGetAll(STORES.LESSON_PROGRESS);
  const map = {};
  for (const r of records) {
    map[r.lessonId] = r;
  }
  return map;
}

export async function getLastOpenedLesson() {
  const records = await dbGetAll(STORES.LESSON_PROGRESS);
  if (records.length === 0) return null;
  records.sort((a, b) => new Date(b.lastOpenedAt || 0) - new Date(a.lastOpenedAt || 0));
  return records[0];
}

export async function markLessonOpened(lessonId) {
  const existing = await dbGet(STORES.LESSON_PROGRESS, lessonId);
  const now = new Date().toISOString();
  const record = {
    lessonId,
    status: existing?.status || 'in_progress', // Never auto-complete on open
    completedAt: existing?.completedAt || null,
    lastOpenedAt: now,
  };
  await dbPut(STORES.LESSON_PROGRESS, record);
  return record;
}

export async function markLessonCompleted(lessonId, lessonTitle) {
  const existing = await dbGet(STORES.LESSON_PROGRESS, lessonId);
  const now = new Date().toISOString();
  const record = {
    lessonId,
    status: 'completed',
    completedAt: existing?.completedAt || now,
    lastOpenedAt: now,
  };
  await dbPut(STORES.LESSON_PROGRESS, record);
  if (existing?.status !== 'completed') {
    await recordActivity({
      type: 'lesson_completed',
      targetId: lessonId,
      label: `Completed ${lessonTitle || lessonId}`,
      durationSeconds: 300,
    });
  }
  return record;
}
