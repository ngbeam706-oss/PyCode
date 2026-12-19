import { STORES, dbGet, dbGetAll, dbPut, dbDelete, recordActivity } from './database';

export async function listFiles() {
  const files = await dbGetAll(STORES.SAVED_FILES);
  return files.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
}

export async function getFile(id) {
  return dbGet(STORES.SAVED_FILES, id);
}

export async function createFile({ name, content = '' }) {
  const cleanName = ensurePyExtension(name || `script_${Date.now()}.py`);
  const now = new Date().toISOString();
  const file = {
    id: `file_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    name: cleanName,
    content,
    createdAt: now,
    updatedAt: now,
  };
  await dbPut(STORES.SAVED_FILES, file);
  await recordActivity({ type: 'workspace_create', targetId: file.id, label: `Created ${cleanName}` });
  return file;
}

export async function saveFile(file) {
  const now = new Date().toISOString();
  const updated = {
    ...file,
    name: ensurePyExtension(file.name),
    updatedAt: now,
  };
  await dbPut(STORES.SAVED_FILES, updated);
  return updated;
}

export async function renameFile(id, newName) {
  const existing = await getFile(id);
  if (!existing) throw new Error('File not found.');
  const updated = {
    ...existing,
    name: ensurePyExtension(newName),
    updatedAt: new Date().toISOString(),
  };
  await dbPut(STORES.SAVED_FILES, updated);
  return updated;
}

export async function duplicateFile(id) {
  const existing = await getFile(id);
  if (!existing) throw new Error('File not found.');
  const base = existing.name.replace(/\.py$/i, '');
  return createFile({
    name: `${base}_copy.py`,
    content: existing.content,
  });
}

export async function deleteFile(id) {
  await dbDelete(STORES.SAVED_FILES, id);
}

export function ensurePyExtension(name) {
  const trimmed = String(name || 'untitled.py').trim();
  if (!trimmed) return 'untitled.py';
  return trimmed.toLowerCase().endsWith('.py') ? trimmed : `${trimmed}.py`;
}

export function downloadPythonFile(filename, content) {
  const blob = new Blob([content ?? ''], { type: 'text/x-python;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = ensurePyExtension(filename);
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
