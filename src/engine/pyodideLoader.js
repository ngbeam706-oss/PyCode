// Pinned compatible Pyodide version loaded lazily inside the Web Worker
export const PYODIDE_VERSION = '0.27.2';
export const PYODIDE_INDEX_URL = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;
export const PYODIDE_SCRIPT_URL = `${PYODIDE_INDEX_URL}pyodide.js`;
export const DEFAULT_INIT_TIMEOUT_MS = 30000;
export const DEFAULT_EXEC_TIMEOUT_MS = 5000;
export const DEFAULT_MAX_OUTPUT_BYTES = 100 * 1024; // 100 KB

export const EXECUTION_STATUS = {
  READY: 'Ready',
  INITIALISING: 'Initialising Python',
  RUNNING: 'Running',
  COMPLETED: 'Completed',
  ERROR: 'Error',
  TIMED_OUT: 'Timed out',
  STOPPED: 'Stopped',
};
