const SETTINGS_KEY = 'pythonlab_settings_v1';

export const DEFAULT_SETTINGS = {
  theme: 'system', // 'light' | 'dark' | 'system'
  sidebarCollapsed: false,
  editor: {
    fontFamily: 'JetBrains Mono',
    fontSize: 14,
    tabSize: 4,
    wordWrap: 'on',
    minimap: false,
    lineNumbers: 'on',
    autoIndent: 'full',
    bracketMatching: 'always',
  },
  execution: {
    timeoutMs: 5000,
    maxOutputKb: 100,
    clearBeforeRun: true,
    autosave: true,
    confirmBeforeReset: true,
  },
};

function mergeSettings(stored) {
  if (!stored || typeof stored !== 'object') {
    return structuredClone(DEFAULT_SETTINGS);
  }
  return {
    ...DEFAULT_SETTINGS,
    ...stored,
    editor: {
      ...DEFAULT_SETTINGS.editor,
      ...(stored.editor || {}),
    },
    execution: {
      ...DEFAULT_SETTINGS.execution,
      ...(stored.execution || {}),
    },
  };
}

export function loadSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return structuredClone(DEFAULT_SETTINGS);
    return mergeSettings(JSON.parse(raw));
  } catch {
    return structuredClone(DEFAULT_SETTINGS);
  }
}

export function saveSettings(nextSettings) {
  const merged = mergeSettings(nextSettings);
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(merged));
    window.dispatchEvent(new CustomEvent('pythonlab:settings-changed', { detail: merged }));
  } catch (err) {
    console.warn('[PythonLab Settings] Failed to persist settings:', err);
  }
  return merged;
}

export function updateSettings(updater) {
  const current = loadSettings();
  const next = typeof updater === 'function' ? updater(current) : { ...current, ...updater };
  return saveSettings(next);
}

export function restoreDefaultSettings() {
  return saveSettings(structuredClone(DEFAULT_SETTINGS));
}
