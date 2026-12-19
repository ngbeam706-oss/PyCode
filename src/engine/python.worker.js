import { PYODIDE_INDEX_URL, PYODIDE_SCRIPT_URL, DEFAULT_MAX_OUTPUT_BYTES } from './pyodideLoader';
import { createOutputCapture } from './outputCapture';
import { buildInputBridgePython } from './inputManager';

let pyodideInstance = null;
let pyodideLoadingPromise = null;

async function ensurePyodide() {
  if (pyodideInstance) return pyodideInstance;
  if (pyodideLoadingPromise) return pyodideLoadingPromise;

  pyodideLoadingPromise = (async () => {
    // Load pyodide.js in classic or module worker context
    if (typeof self.loadPyodide !== 'function') {
      const response = await fetch(PYODIDE_SCRIPT_URL);
      if (!response.ok) {
        throw new Error(`Failed to fetch Pyodide runtime (${response.status} ${response.statusText})`);
      }
      const scriptText = await response.text();
      // Evaluate in worker global scope
      (0, eval)(scriptText);
    }

    if (typeof self.loadPyodide !== 'function') {
      throw new Error('Pyodide loader script did not expose loadPyodide.');
    }

    const pyodide = await self.loadPyodide({
      indexURL: PYODIDE_INDEX_URL,
    });
    pyodideInstance = pyodide;
    return pyodide;
  })();

  try {
    return await pyodideLoadingPromise;
  } catch (err) {
    pyodideLoadingPromise = null;
    throw err;
  }
}

async function runStandardExecution(pyodide, { code, inputLines = [], maxOutputBytes = DEFAULT_MAX_OUTPUT_BYTES }) {
  const capture = createOutputCapture(maxOutputBytes);
  pyodide.setStdout({ batched: (msg) => capture.appendStdout(`${msg}\n`) });
  pyodide.setStderr({ batched: (msg) => capture.appendStderr(`${msg}\n`) });

  const bridge = buildInputBridgePython(inputLines);
  const namespace = pyodide.globals.get('dict')();

  try {
    await pyodide.runPythonAsync(bridge, { globals: namespace });
    await pyodide.runPythonAsync(code, { globals: namespace });
    const out = capture.getResult();
    return {
      success: true,
      stdout: out.stdout,
      stderr: out.stderr,
      truncated: out.truncated,
    };
  } catch (err) {
    const out = capture.getResult();
    const errorText = err?.message || String(err);
    return {
      success: false,
      stdout: out.stdout,
      stderr: out.stderr ? `${out.stderr}\n${errorText}` : errorText,
      error: errorText,
      truncated: out.truncated,
    };
  } finally {
    namespace.destroy();
  }
}

async function runDsaEvaluation(pyodide, { code, problem, testCases, maxOutputBytes = DEFAULT_MAX_OUTPUT_BYTES }) {
  const capture = createOutputCapture(maxOutputBytes);
  pyodide.setStdout({ batched: (msg) => capture.appendStdout(`${msg}\n`) });
  pyodide.setStderr({ batched: (msg) => capture.appendStderr(`${msg}\n`) });

  const evalType = problem.evaluationType || (problem.functionName ? 'function' : 'stdout');
  const comparison = problem.comparison || 'exact';
  const tolerance = problem.tolerance ?? 1e-6;

  const runnerScript = `
import json as _pl_json
import math as _pl_math
import io as _pl_io
import sys as _pl_sys
import traceback as _pl_tb
import builtins as _pl_builtins

def _pl_compare(actual, expected, mode="${comparison}", tol=${tolerance}):
    if mode == "float":
        try:
            if isinstance(expected, (list, tuple)):
                return len(actual) == len(expected) and all(_pl_compare(a, e, "float", tol) for a, e in zip(actual, expected))
            return _pl_math.isclose(float(actual), float(expected), rel_tol=tol, abs_tol=tol)
        except Exception:
            return False
    if mode == "unordered_list":
        try:
            if not isinstance(actual, (list, tuple, set)) or not isinstance(expected, (list, tuple, set)):
                return False
            return sorted(actual, key=lambda x: str(x)) == sorted(expected, key=lambda x: str(x))
        except Exception:
            return False
    if mode == "set":
        try:
            return set(actual) == set(expected)
        except Exception:
            return False
    if mode == "normalized_stdout":
        norm_a = "\\n".join(line.rstrip() for line in str(actual).strip().splitlines())
        norm_e = "\\n".join(line.rstrip() for line in str(expected).strip().splitlines())
        return norm_a == norm_e
    if isinstance(expected, list):
        if not isinstance(actual, list):
            return False
        if len(actual) != len(expected):
            return False
        return all(_pl_compare(a, e, "exact", tol) for a, e in zip(actual, expected))
    if isinstance(expected, dict):
        if not isinstance(actual, dict):
            return False
        if set(actual.keys()) != set(expected.keys()):
            return False
        return all(_pl_compare(actual[k], expected[k], "exact", tol) for k in expected)
    return actual == expected and type(actual) is not bool if isinstance(expected, int) and not isinstance(expected, bool) else actual == expected

def _pl_safe_repr(val):
    try:
        return _pl_json.dumps(val)
    except Exception:
        return repr(val)
`;

  const results = [];
  const evalNamespace = pyodide.globals.get('dict')();

  try {
    await pyodide.runPythonAsync(runnerScript, { globals: evalNamespace });

    for (let i = 0; i < testCases.length; i += 1) {
      const tc = testCases[i];
      const tcNamespace = pyodide.globals.get('dict')();
      tcNamespace.set('_pl_compare', evalNamespace.get('_pl_compare'));
      tcNamespace.set('_pl_safe_repr', evalNamespace.get('_pl_safe_repr'));

      try {
        if (evalType === 'function') {
          const fnName = problem.functionName;
          const argsJson = JSON.stringify(tc.input);
          const expectedJson = JSON.stringify(tc.expected);
          const tcCode = `
${code}

_pl_args = _pl_json.loads(${JSON.stringify(argsJson)})
_pl_expected = _pl_json.loads(${JSON.stringify(expectedJson)})
if "${fnName}" not in globals():
    raise NameError("Function '${fnName}' is not defined.")
_pl_fn = globals()["${fnName}"]
_pl_actual = _pl_fn(*_pl_args) if isinstance(_pl_args, list) else _pl_fn(_pl_args)
_pl_passed = bool(_pl_compare(_pl_actual, _pl_expected))
_pl_result_json = _pl_json.dumps({
    "passed": _pl_passed,
    "actual": _pl_safe_repr(_pl_actual),
    "expected": _pl_safe_repr(_pl_expected)
})
`;
          await pyodide.runPythonAsync(
            `import json as _pl_json\n${tcCode}`,
            { globals: tcNamespace }
          );
          const parsed = JSON.parse(tcNamespace.get('_pl_result_json'));
          results.push({
            id: tc.id || `test-${i + 1}`,
            passed: parsed.passed,
            input: tc.input,
            expected: tc.expected,
            actual: parsed.actual,
            error: null,
          });
        } else {
          // Stdin / Stdout evaluation
          const lines = Array.isArray(tc.input)
            ? tc.input.map(String)
            : String(tc.input ?? '').replace(/\r\n/g, '\n').split('\n');
          const bridge = buildInputBridgePython(lines);
          const tcCode = `
import io as _pl_io, sys as _pl_sys, json as _pl_json
${bridge}
_pl_buf = _pl_io.StringIO()
_pl_old_stdout = _pl_sys.stdout
_pl_sys.stdout = _pl_buf
try:
${code
  .split('\n')
  .map((l) => `    ${l}`)
  .join('\n')}
finally:
    _pl_sys.stdout = _pl_old_stdout
_pl_actual_out = _pl_buf.getvalue()
_pl_expected_out = ${JSON.stringify(String(tc.expected ?? ''))}
_pl_passed = bool(_pl_compare(_pl_actual_out, _pl_expected_out, "normalized_stdout"))
_pl_result_json = _pl_json.dumps({
    "passed": _pl_passed,
    "actual": _pl_actual_out.strip(),
    "expected": _pl_expected_out.strip()
})
`;
          await pyodide.runPythonAsync(tcCode, { globals: tcNamespace });
          const parsed = JSON.parse(tcNamespace.get('_pl_result_json'));
          results.push({
            id: tc.id || `test-${i + 1}`,
            passed: parsed.passed,
            input: tc.input,
            expected: tc.expected,
            actual: parsed.actual,
            error: null,
          });
        }
      } catch (err) {
        results.push({
          id: tc.id || `test-${i + 1}`,
          passed: false,
          input: tc.input,
          expected: tc.expected,
          actual: null,
          error: err?.message || String(err),
        });
      } finally {
        tcNamespace.destroy();
      }
    }

    const passedCount = results.filter((r) => r.passed).length;
    return {
      success: passedCount === results.length,
      results,
      passedCount,
      totalCount: results.length,
    };
  } catch (err) {
    return {
      success: false,
      results: [],
      passedCount: 0,
      totalCount: testCases.length,
      error: err?.message || String(err),
    };
  } finally {
    evalNamespace.destroy();
  }
}

self.onmessage = async (event) => {
  const { type, executionId, payload } = event.data || {};

  if (type === 'PING') {
    self.postMessage({ type: 'PONG', executionId });
    return;
  }

  try {
    if (!pyodideInstance) {
      self.postMessage({ type: 'STATUS', executionId, status: 'INITIALISING' });
      await ensurePyodide();
    }

    self.postMessage({ type: 'STATUS', executionId, status: 'RUNNING' });

    if (type === 'RUN_CODE') {
      const result = await runStandardExecution(pyodideInstance, payload);
      self.postMessage({ type: 'RESULT', executionId, result });
    } else if (type === 'EVALUATE_DSA') {
      const result = await runDsaEvaluation(pyodideInstance, payload);
      self.postMessage({ type: 'RESULT', executionId, result });
    }
  } catch (err) {
    self.postMessage({
      type: 'INIT_ERROR',
      executionId,
      error: err?.message || 'Failed to initialize Python WebAssembly runtime.',
    });
  }
};
