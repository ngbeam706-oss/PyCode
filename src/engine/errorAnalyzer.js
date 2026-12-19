const ERROR_LIBRARY = {
  SyntaxError: {
    what: 'Python could not parse your code because the syntax is invalid.',
    why: 'Common causes include a missing colon (:), unclosed parenthesis/quote, or using = instead of == in a condition.',
    fix: 'Check the highlighted line and the line right above it for missing punctuation or mismatched brackets.',
  },
  IndentationError: {
    what: 'Python found unexpected or inconsistent indentation.',
    why: 'Code blocks under def, if, for, while, or class must be indented consistently (4 spaces recommended).',
    fix: 'Align your indentation using spaces (4 spaces per level) and avoid mixing tabs and spaces.',
  },
  NameError: {
    what: 'Python cannot find a variable, function, or name you referenced.',
    why: 'The variable may not have been defined yet, might be misspelled, or is defined inside another scope.',
    fix: 'Define the variable before using it and verify the exact spelling and capitalization.',
  },
  TypeError: {
    what: 'An operation or function was applied to an object of an inappropriate type.',
    why: 'For example, adding a string and an integer ("age: " + 20) or calling a non-callable value.',
    fix: 'Convert values to compatible types (e.g., str(), int(), float()) or check function arguments.',
  },
  ValueError: {
    what: 'A function received an argument of the right type but an inappropriate value.',
    why: 'Commonly happens when converting a non-numeric string with int("abc") or unpacking the wrong number of items.',
    fix: 'Validate or sanitize input values before converting or unpacking them.',
  },
  IndexError: {
    what: 'Your code tried to access a list, tuple, or string index that does not exist.',
    why: 'Remember Python uses 0-based indexing, so a list of length N has valid indices 0 to N - 1.',
    fix: 'Check collection length with len() or adjust your loop bounds before indexing.',
  },
  KeyError: {
    what: 'Your code tried to access a dictionary key that is not present.',
    why: 'The key may be missing or spelled differently in the dictionary.',
    fix: 'Use dict.get(key, default) or check "if key in my_dict:" before accessing it.',
  },
  AttributeError: {
    what: 'An object does not have the attribute or method you tried to access.',
    why: 'You may have a typo in a method name or the variable holds a different type (e.g., None) than expected.',
    fix: 'Check the variable type with type() and verify the method name belongs to that type.',
  },
  ZeroDivisionError: {
    what: 'Your code attempted to divide or take modulo by zero.',
    why: 'The denominator evaluated to 0 at runtime.',
    fix: 'Add a guard condition (e.g., if divisor != 0:) before dividing.',
  },
  ImportError: {
    what: 'Python could not import the requested symbol from a module.',
    why: 'The module exists, but the specific function or class name was not found in it.',
    fix: 'Verify the exact exported name in the module.',
  },
  ModuleNotFoundError: {
    what: 'Python could not find the requested module.',
    why: 'The module name may be misspelled, or it is a third-party/native package not available in the browser Pyodide runtime.',
    fix: 'Check the module spelling and stick to Python standard library or supported Pyodide packages.',
  },
  RecursionError: {
    what: 'Maximum recursion depth was exceeded.',
    why: 'A recursive function called itself too many times without reaching a base case.',
    fix: 'Ensure your recursive function has a reachable base case that stops recursion.',
  },
  EOFError: {
    what: 'input() reached the end of pre-supplied input lines.',
    why: 'Your program called input() more times than the number of lines in the Input panel.',
    fix: 'Add one line per input() call in the Input tab before running.',
  },
  Timeout: {
    what: 'Execution exceeded the configured time limit and was stopped.',
    why: 'Your code likely contains an infinite loop, runaway recursion, or a very slow computation.',
    fix: 'Check loop termination conditions (while/for) and ensure progress toward an exit condition.',
  },
};

export function analyzePythonError(rawError, timedOut = false) {
  if (timedOut) {
    return {
      errorType: 'Timeout',
      message: 'Execution timed out and the Python worker was terminated.',
      line: null,
      traceback: rawError || '',
      explanation: ERROR_LIBRARY.Timeout,
    };
  }

  const text = String(rawError || '').trim();
  if (!text) return null;

  const lines = text.split('\n');
  const lastLine = lines[lines.length - 1] || '';
  const match = lastLine.match(/^([A-Za-z_][A-Za-z0-9_]*Error|[A-Za-z_][A-Za-z0-9_]*Exception|SyntaxError|IndentationError)\s*:\s*(.*)$/);

  let errorType = 'PythonError';
  let message = lastLine;
  if (match) {
    errorType = match[1];
    message = match[2] || errorType;
  } else if (lastLine.includes(':')) {
    const idx = lastLine.indexOf(':');
    errorType = lastLine.slice(0, idx).trim();
    message = lastLine.slice(idx + 1).trim();
  }

  // Extract line number from traceback (prefer <exec> or user code frame)
  let line = null;
  const lineMatches = [...text.matchAll(/File "(?:<exec>|<string>|main\.py)", line (\d+)/g)];
  if (lineMatches.length > 0) {
    line = Number(lineMatches[lineMatches.length - 1][1]);
  } else {
    const fallback = text.match(/line (\d+)/);
    if (fallback) line = Number(fallback[1]);
  }

  return {
    errorType,
    message,
    line,
    traceback: text,
    explanation: ERROR_LIBRARY[errorType] || {
      what: `Python raised ${errorType}.`,
      why: 'An unexpected runtime or syntax condition occurred during execution.',
      fix: 'Inspect the traceback line number and verify your logic and data types.',
    },
  };
}
