import {
  DEFAULT_INIT_TIMEOUT_MS,
  DEFAULT_EXEC_TIMEOUT_MS,
  DEFAULT_MAX_OUTPUT_BYTES,
  EXECUTION_STATUS,
} from './pyodideLoader';
import { analyzePythonError } from './errorAnalyzer';

class WorkerManager {
  constructor() {
    this.worker = null;
    this.activeExecutionId = null;
    this.timeoutTimer = null;
    this.initTimer = null;
    this.pendingResolve = null;
    this.onStatusChange = null;
    this.isInitialized = false;
  }

  createWorker() {
    this.terminateWorker();
    this.worker = new Worker(new URL('./python.worker.js', import.meta.url), {
      type: 'module',
    });
    this.isInitialized = false;
  }

  ensureWorker() {
    if (!this.worker) {
      this.createWorker();
    }
    return this.worker;
  }

  clearTimers() {
    if (this.timeoutTimer) {
      clearTimeout(this.timeoutTimer);
      this.timeoutTimer = null;
    }
    if (this.initTimer) {
      clearTimeout(this.initTimer);
      this.initTimer = null;
    }
  }

  terminateWorker() {
    this.clearTimers();
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
      this.isInitialized = false;
    }
  }

  stopCurrentExecution() {
    const hadActive = Boolean(this.activeExecutionId);
    const resolve = this.pendingResolve;
    this.activeExecutionId = null;
    this.pendingResolve = null;
    this.terminateWorker();
    this.createWorker(); // Pre-create fresh worker for next run
    this.onStatusChange?.(EXECUTION_STATUS.STOPPED);
    if (hadActive && resolve) {
      resolve({
        status: EXECUTION_STATUS.STOPPED,
        success: false,
        stdout: '',
        stderr: '',
        error: null,
        durationMs: 0,
      });
    }
  }

  execute({
    type = 'RUN_CODE',
    payload,
    timeoutMs = DEFAULT_EXEC_TIMEOUT_MS,
    initTimeoutMs = DEFAULT_INIT_TIMEOUT_MS,
    onStatus,
  }) {
    if (this.activeExecutionId) {
      this.stopCurrentExecution();
    }

    const worker = this.ensureWorker();
    const executionId = `exec_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    this.activeExecutionId = executionId;
    this.onStatusChange = onStatus;

    const startedAt = performance.now();
    let execStartedAt = startedAt;

    return new Promise((resolve) => {
      this.pendingResolve = resolve;

      const finish = (outcome) => {
        if (this.activeExecutionId !== executionId) return;
        this.clearTimers();
        this.activeExecutionId = null;
        this.pendingResolve = null;
        resolve(outcome);
      };

      const startExecTimer = () => {
        if (this.timeoutTimer) clearTimeout(this.timeoutTimer);
        execStartedAt = performance.now();
        this.timeoutTimer = setTimeout(() => {
          if (this.activeExecutionId !== executionId) return;
          this.terminateWorker();
          this.createWorker();
          const durationMs = Math.round(performance.now() - execStartedAt);
          onStatus?.(EXECUTION_STATUS.TIMED_OUT);
          finish({
            status: EXECUTION_STATUS.TIMED_OUT,
            success: false,
            stdout: '',
            stderr: `Execution exceeded ${Math.round(timeoutMs / 1000)}s timeout and was terminated.`,
            error: analyzePythonError('', true),
            durationMs,
          });
        }, timeoutMs);
      };

      if (!this.isInitialized) {
        this.initTimer = setTimeout(() => {
          if (this.activeExecutionId !== executionId) return;
          this.terminateWorker();
          onStatus?.(EXECUTION_STATUS.ERROR);
          finish({
            status: EXECUTION_STATUS.ERROR,
            success: false,
            stdout: '',
            stderr: 'Pyodide initialization timed out. Check your internet connection and try again.',
            error: analyzePythonError('RuntimeError: Pyodide initialization timed out.'),
            durationMs: Math.round(performance.now() - startedAt),
          });
        }, initTimeoutMs);
      }

      worker.onmessage = (event) => {
        const msg = event.data || {};
        if (msg.executionId !== executionId || this.activeExecutionId !== executionId) {
          return; // Ignore obsolete execution results
        }

        if (msg.type === 'STATUS') {
          if (msg.status === 'INITIALISING') {
            onStatus?.(EXECUTION_STATUS.INITIALISING);
          } else if (msg.status === 'RUNNING') {
            this.isInitialized = true;
            if (this.initTimer) {
              clearTimeout(this.initTimer);
              this.initTimer = null;
            }
            onStatus?.(EXECUTION_STATUS.RUNNING);
            startExecTimer();
          }
          return;
        }

        if (msg.type === 'INIT_ERROR') {
          onStatus?.(EXECUTION_STATUS.ERROR);
          finish({
            status: EXECUTION_STATUS.ERROR,
            success: false,
            stdout: '',
            stderr: msg.error,
            error: analyzePythonError(`RuntimeError: ${msg.error}`),
            durationMs: Math.round(performance.now() - startedAt),
          });
          return;
        }

        if (msg.type === 'RESULT') {
          const durationMs = Math.round(performance.now() - execStartedAt);
          const res = msg.result || {};
          const finalStatus = res.success ? EXECUTION_STATUS.COMPLETED : EXECUTION_STATUS.ERROR;
          onStatus?.(finalStatus);
          finish({
            status: finalStatus,
            ...res,
            error: res.error ? analyzePythonError(res.error) : null,
            durationMs,
          });
        }
      };

      worker.onerror = (err) => {
        if (this.activeExecutionId !== executionId) return;
        this.terminateWorker();
        onStatus?.(EXECUTION_STATUS.ERROR);
        finish({
          status: EXECUTION_STATUS.ERROR,
          success: false,
          stdout: '',
          stderr: err?.message || 'Web Worker encountered an unexpected error.',
          error: analyzePythonError(`RuntimeError: ${err?.message || 'Web Worker error'}`),
          durationMs: Math.round(performance.now() - startedAt),
        });
      };

      worker.postMessage({
        type,
        executionId,
        payload: {
          ...payload,
          maxOutputBytes: payload?.maxOutputBytes || DEFAULT_MAX_OUTPUT_BYTES,
        },
      });
    });
  }
}

export const workerManager = new WorkerManager();
