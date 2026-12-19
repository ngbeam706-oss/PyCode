import { openDB } from 'idb';

const DB_NAME = 'pythonlab-db';
const DB_VERSION = 1;

export const STORES = {
  LESSON_PROGRESS: 'lessonProgress',
  CHALLENGE_PROGRESS: 'challengeProgress',
  SUBMISSIONS: 'submissions',
  SAVED_FILES: 'savedFiles',
  SNIPPETS: 'snippets',
  ACTIVITY_LOGS: 'activityLogs',
  SETTINGS: 'settings',
};

let dbPromise = null;

export function getDB() {
  if (!dbPromise) {
    dbPromise = openDB(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains(STORES.LESSON_PROGRESS)) {
          const store = db.createObjectStore(STORES.LESSON_PROGRESS, { keyPath: 'lessonId' });
          store.createIndex('status', 'status');
          store.createIndex('lastOpenedAt', 'lastOpenedAt');
        }
        if (!db.objectStoreNames.contains(STORES.CHALLENGE_PROGRESS)) {
          const store = db.createObjectStore(STORES.CHALLENGE_PROGRESS, { keyPath: 'problemId' });
          store.createIndex('status', 'status');
          store.createIndex('updatedAt', 'updatedAt');
        }
        if (!db.objectStoreNames.contains(STORES.SUBMISSIONS)) {
          const store = db.createObjectStore(STORES.SUBMISSIONS, { keyPath: 'id' });
          store.createIndex('problemId', 'problemId');
          store.createIndex('submittedAt', 'submittedAt');
        }
        if (!db.objectStoreNames.contains(STORES.SAVED_FILES)) {
          const store = db.createObjectStore(STORES.SAVED_FILES, { keyPath: 'id' });
          store.createIndex('updatedAt', 'updatedAt');
          store.createIndex('name', 'name');
        }
        if (!db.objectStoreNames.contains(STORES.SNIPPETS)) {
          const store = db.createObjectStore(STORES.SNIPPETS, { keyPath: 'id' });
          store.createIndex('updatedAt', 'updatedAt');
        }
        if (!db.objectStoreNames.contains(STORES.ACTIVITY_LOGS)) {
          const store = db.createObjectStore(STORES.ACTIVITY_LOGS, { keyPath: 'id' });
          store.createIndex('date', 'date');
          store.createIndex('timestamp', 'timestamp');
          store.createIndex('type', 'type');
        }
        if (!db.objectStoreNames.contains(STORES.SETTINGS)) {
          db.createObjectStore(STORES.SETTINGS, { keyPath: 'key' });
        }
      },
      blocked() {
        console.warn('[PythonLab DB] Database upgrade blocked by another open tab.');
      },
    }).catch((err) => {
      dbPromise = null;
      throw err;
    });
  }
  return dbPromise;
}

export async function dbGet(storeName, key) {
  try {
    const db = await getDB();
    return await db.get(storeName, key);
  } catch (err) {
    console.error(`[PythonLab DB] Failed to get from ${storeName}:`, err);
    return undefined;
  }
}

export async function dbGetAll(storeName) {
  try {
    const db = await getDB();
    return await db.getAll(storeName);
  } catch (err) {
    console.error(`[PythonLab DB] Failed to getAll from ${storeName}:`, err);
    return [];
  }
}

export async function dbPut(storeName, value) {
  try {
    const db = await getDB();
    return await db.put(storeName, value);
  } catch (err) {
    if (err?.name === 'QuotaExceededError') {
      throw new Error('Browser storage quota exceeded. Please delete unused files or clear old history.');
    }
    console.error(`[PythonLab DB] Failed to put into ${storeName}:`, err);
    throw err;
  }
}

export async function dbDelete(storeName, key) {
  try {
    const db = await getDB();
    return await db.delete(storeName, key);
  } catch (err) {
    console.error(`[PythonLab DB] Failed to delete from ${storeName}:`, err);
    throw err;
  }
}

export async function dbClear(storeName) {
  try {
    const db = await getDB();
    return await db.clear(storeName);
  } catch (err) {
    console.error(`[PythonLab DB] Failed to clear ${storeName}:`, err);
    throw err;
  }
}

export async function recordActivity({ type, targetId, label, durationSeconds = 0, meta = {} }) {
  const now = new Date();
  const date = now.toISOString().slice(0, 10);
  const entry = {
    id: `act_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    type,
    targetId,
    label,
    durationSeconds,
    meta,
    date,
    timestamp: now.toISOString(),
  };
  await dbPut(STORES.ACTIVITY_LOGS, entry);
  return entry;
}

export async function resetAllProgress() {
  await Promise.all([
    dbClear(STORES.LESSON_PROGRESS),
    dbClear(STORES.CHALLENGE_PROGRESS),
    dbClear(STORES.SUBMISSIONS),
    dbClear(STORES.ACTIVITY_LOGS),
  ]);
}
