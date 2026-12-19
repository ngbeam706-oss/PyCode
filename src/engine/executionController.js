import { workerManager } from './workerManager';
import { parseInputLines } from './inputManager';
import { loadSettings } from '../services/settingsService';

export function runPythonCode({ code, inputText = '', timeoutMs, maxOutputKb, onStatus }) {
  const settings = loadSettings();
  const effectiveTimeout = timeoutMs ?? settings.execution.timeoutMs ?? 5000;
  const effectiveMaxBytes = (maxOutputKb ?? settings.execution.maxOutputKb ?? 100) * 1024;
  const inputLines = parseInputLines(inputText);

  return workerManager.execute({
    type: 'RUN_CODE',
    payload: {
      code,
      inputLines,
      maxOutputBytes: effectiveMaxBytes,
    },
    timeoutMs: effectiveTimeout,
    onStatus,
  });
}

export function evaluateDsaSubmission({ code, problem, testCases, timeoutMs, onStatus }) {
  const settings = loadSettings();
  const effectiveTimeout = timeoutMs ?? Math.max(settings.execution.timeoutMs ?? 5000, 8000);

  return workerManager.execute({
    type: 'EVALUATE_DSA',
    payload: {
      code,
      problem: {
        id: problem.id,
        functionName: problem.functionName,
        evaluationType: problem.evaluationType,
        comparison: problem.comparison,
        tolerance: problem.tolerance,
      },
      testCases,
    },
    timeoutMs: effectiveTimeout,
    onStatus,
  });
}

export function stopPythonExecution() {
  workerManager.stopCurrentExecution();
}
