import { useState, useCallback } from 'react';
import { EXECUTION_STATUS } from '../engine/pyodideLoader';
import { runPythonCode, stopPythonExecution } from '../engine/executionController';
import { loadSettings } from '../services/settingsService';

export function usePythonRunner() {
  const [status, setStatus] = useState(EXECUTION_STATUS.READY);
  const [stdout, setStdout] = useState('');
  const [stderr, setStderr] = useState('');
  const [error, setError] = useState(null);
  const [durationMs, setDurationMs] = useState(null);
  const [truncated, setTruncated] = useState(false);

  const clearOutput = useCallback(() => {
    setStdout('');
    setStderr('');
    setError(null);
    setDurationMs(null);
    setTruncated(false);
    setStatus(EXECUTION_STATUS.READY);
  }, []);

  const runCode = useCallback(async (code, inputText = '') => {
    const settings = loadSettings();
    if (settings.execution.clearBeforeRun) {
      setStdout('');
      setStderr('');
      setError(null);
      setTruncated(false);
    }

    const result = await runPythonCode({
      code,
      inputText,
      onStatus: (nextStatus) => setStatus(nextStatus),
    });

    setStdout(result.stdout || '');
    setStderr(result.stderr || '');
    setError(result.error || null);
    setDurationMs(result.durationMs ?? null);
    setTruncated(Boolean(result.truncated));
    setStatus(result.status);
    return result;
  }, []);

  const stopExecution = useCallback(() => {
    stopPythonExecution();
    setStatus(EXECUTION_STATUS.STOPPED);
  }, []);

  const isRunning =
    status === EXECUTION_STATUS.INITIALISING || status === EXECUTION_STATUS.RUNNING;

  return {
    status,
    isRunning,
    stdout,
    stderr,
    error,
    durationMs,
    truncated,
    runCode,
    stopExecution,
    clearOutput,
  };
}
