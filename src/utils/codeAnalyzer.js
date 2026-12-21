const KEYWORD_CATALOG = {
  def: {
    kind: 'Keyword',
    summary: 'Defines a reusable function.',
    howItWorks: 'Creates a function object with a name and parameter list; its indented body runs only when called.',
    howItHelps: 'Encapsulates the algorithm into a clean, testable entry point that receives inputs and returns the answer.',
  },
  return: {
    kind: 'Keyword',
    summary: 'Exits a function and sends back a value.',
    howItWorks: 'Immediately stops executing the current function and hands the evaluated expression back to the caller.',
    howItHelps: 'Delivers the computed result (or an early base-case answer) to the test evaluator.',
  },
  for: {
    kind: 'Keyword',
    summary: 'Starts a definite iteration loop.',
    howItWorks: 'Pulls one item at a time from an iterable (list, range, string, dict) and runs the indented body for each.',
    howItHelps: 'Visits elements sequentially without manual index counter bugs.',
  },
  while: {
    kind: 'Keyword',
    summary: 'Starts a condition-controlled loop.',
    howItWorks: 'Repeats its indented body as long as the boolean condition evaluates to True.',
    howItHelps: 'Drives converging two-pointer scans, binary search bounds, or queue/BFS processing until done.',
  },
  if: {
    kind: 'Keyword',
    summary: 'Evaluates a conditional branch.',
    howItWorks: 'Runs its indented block only when the condition is truthy.',
    howItHelps: 'Handles base cases, guards against edge inputs, and checks target matches.',
  },
  elif: {
    kind: 'Keyword',
    summary: 'Checks an alternative condition ("else if").',
    howItWorks: 'Evaluated only if all preceding if/elif conditions in the chain were False.',
    howItHelps: 'Keeps multi-branch logic mutually exclusive and flat without deep nesting.',
  },
  else: {
    kind: 'Keyword',
    summary: 'Provides the fallback branch.',
    howItWorks: 'Runs when every preceding if/elif condition was False (or when a loop finishes without break).',
    howItHelps: 'Handles the default case cleanly when no earlier branch matched.',
  },
  in: {
    kind: 'Keyword',
    summary: 'Membership test or loop target separator.',
    howItWorks: 'Checks whether an item exists in a collection (O(1) on sets/dicts, O(n) on lists) or binds items in a for loop.',
    howItHelps: 'Powers fast lookups (e.g. visited sets, hash maps) and readable iteration.',
  },
  not: {
    kind: 'Keyword',
    summary: 'Logical negation operator.',
    howItWorks: 'Inverts truthiness: True becomes False, and empty collections ([], {}, "") become True.',
    howItHelps: 'Writes concise emptiness guards like "if not nums:" or "if key not in seen:".',
  },
  and: {
    kind: 'Keyword',
    summary: 'Short-circuit logical AND.',
    howItWorks: 'Returns True only if both sides are truthy; skips evaluating the right side if the left is False.',
    howItHelps: 'Safely guards index/null checks before accessing attributes or elements.',
  },
  or: {
    kind: 'Keyword',
    summary: 'Short-circuit logical OR.',
    howItWorks: 'Returns True if either side is truthy; stops immediately if the left side is True.',
    howItHelps: 'Combines base-case checks or provides inline fallback values.',
  },
  is: {
    kind: 'Keyword',
    summary: 'Object identity comparison.',
    howItWorks: 'Checks whether two references point to the exact same object in memory.',
    howItHelps: 'The Pythonic, safest way to check "is None" or "is not None".',
  },
  None: {
    kind: 'Constant',
    summary: 'Represents the absence of a value.',
    howItWorks: 'Python’s singleton null object; evaluates to False in boolean contexts.',
    howItHelps: 'Marks empty tree/linked-list pointers or uninitialized variables.',
  },
  True: {
    kind: 'Constant',
    summary: 'Boolean true literal.',
    howItWorks: 'Represents logical truth (internally equal to 1).',
    howItHelps: 'Signals valid states, found targets, or DP reachable flags.',
  },
  False: {
    kind: 'Constant',
    summary: 'Boolean false literal.',
    howItWorks: 'Represents logical falsehood (internally equal to 0).',
    howItHelps: 'Signals invalid states, cycle absence, or base-case mismatches.',
  },
  break: {
    kind: 'Keyword',
    summary: 'Exits the innermost loop immediately.',
    howItWorks: 'Stops looping right away without running remaining iterations.',
    howItHelps: 'Avoids wasted work once the answer is found or a pruning bound is hit.',
  },
  continue: {
    kind: 'Keyword',
    summary: 'Skips to the next loop iteration.',
    howItWorks: 'Jumps back to the loop header, ignoring the rest of the current iteration body.',
    howItHelps: 'Skips duplicate or invalid elements while keeping code flat.',
  },
  from: {
    kind: 'Keyword',
    summary: 'Selects specific symbols from a module.',
    howItWorks: 'Imports only named classes or functions from a module into the current namespace.',
    howItHelps: 'Keeps imports clean (e.g. from collections import deque, Counter).',
  },
  import: {
    kind: 'Keyword',
    summary: 'Loads a Python module.',
    howItWorks: 'Makes standard library tools (heapq, bisect, math) available to your code.',
    howItHelps: 'Reuses fast, C-backed algorithms instead of reinventing them.',
  },
  lambda: {
    kind: 'Keyword',
    summary: 'Creates an inline anonymous function.',
    howItWorks: 'Evaluates and returns a single expression without needing a named def block.',
    howItHelps: 'Supplies custom sort keys (key=lambda x: x[0]) cleanly.',
  },
  range: {
    kind: 'Built-in',
    summary: 'Generates an arithmetic sequence of integers lazily.',
    howItWorks: 'Produces numbers from start up to stop - 1 in O(1) memory.',
    howItHelps: 'Drives index-based loops, DP table fills, and backward iterations.',
  },
  len: {
    kind: 'Built-in',
    summary: 'Returns the number of items in a container.',
    howItWorks: 'Reads the stored length of lists, strings, dicts, or sets in O(1) time.',
    howItHelps: 'Computes array bounds, midpoint indices, and empty-input checks.',
  },
  enumerate: {
    kind: 'Built-in',
    summary: 'Pairs each element with its index.',
    howItWorks: 'Yields (index, value) tuples during a for loop.',
    howItHelps: 'Eliminates manual i += 1 counters when both index and value are needed.',
  },
  sorted: {
    kind: 'Built-in',
    summary: 'Returns a new sorted list using Timsort.',
    howItWorks: 'Sorts any iterable in O(n log n) worst-case time without mutating the original.',
    howItHelps: 'Orders intervals, strings, or groups for fast comparison or two-pointer scans.',
  },
  set: {
    kind: 'Built-in',
    summary: 'Creates a hash-based collection of unique items.',
    howItWorks: 'Stores distinct hashable elements with O(1) average lookup and insertion.',
    howItHelps: 'Tracks visited nodes, deduplicates values, and checks membership instantly.',
  },
  dict: {
    kind: 'Built-in',
    summary: 'Hash-map key-value store.',
    howItWorks: 'Maps unique hashable keys to values in O(1) average lookup time.',
    howItHelps: 'Stores seen complements, frequency counts, or graph adjacency lists.',
  },
  list: {
    kind: 'Built-in',
    summary: 'Dynamic ordered array.',
    howItWorks: 'Stores elements contiguously with O(1) indexing and amortized O(1) append/pop.',
    howItHelps: 'Holds DP tables, stacks, result arrays, and sequences.',
  },
  min: {
    kind: 'Built-in',
    summary: 'Returns the smallest item.',
    howItWorks: 'Compares two or more values (or an iterable) and returns the minimum.',
    howItHelps: 'Updates optimal minimum costs, DP transitions, and window bounds.',
  },
  max: {
    kind: 'Built-in',
    summary: 'Returns the largest item.',
    howItWorks: 'Compares values and returns the maximum.',
    howItHelps: 'Tracks best profit, max depth, max subarray sum, or DP optimums.',
  },
  sum: {
    kind: 'Built-in',
    summary: 'Adds numeric elements in an iterable.',
    howItWorks: 'Accumulates elements left-to-right starting from 0.',
    howItHelps: 'Computes initial sliding windows or total sums concisely.',
  },
  abs: {
    kind: 'Built-in',
    summary: 'Returns absolute (non-negative) value.',
    howItWorks: 'Strips the negative sign from numbers.',
    howItHelps: 'Compares magnitudes of negative and positive numbers cleanly.',
  },
  zip: {
    kind: 'Built-in',
    summary: 'Pairs elements across multiple iterables.',
    howItWorks: 'Yields tuples of corresponding items, stopping at the shortest iterable.',
    howItHelps: 'Iterates parallel arrays (e.g. weights and values) together.',
  },
  int: {
    kind: 'Built-in',
    summary: 'Converts a value to an integer.',
    howItWorks: 'Parses numeric strings or truncates floats toward zero.',
    howItHelps: 'Parses stdin input lines or truncates division in RPN/math.',
  },
  str: {
    kind: 'Built-in',
    summary: 'Converts a value to a string.',
    howItWorks: 'Produces the string representation of numbers or objects.',
    howItHelps: 'Formats outputs or builds string keys for sorting/hashing.',
  },
  map: {
    kind: 'Built-in',
    summary: 'Applies a function to every item lazily.',
    howItWorks: 'Yields fn(item) for each element in an iterable.',
    howItHelps: 'Parses space-separated integers from stdin in one line.',
  },
  isinstance: {
    kind: 'Built-in',
    summary: 'Checks an object’s runtime type.',
    howItWorks: 'Returns True if the object is an instance of the given type or tuple of types.',
    howItHelps: 'Distinguishes nested sublists from scalar values in recursive functions.',
  },
  print: {
    kind: 'Built-in',
    summary: 'Writes output to standard output.',
    howItWorks: 'Converts arguments to strings and prints them followed by a newline.',
    howItHelps: 'Outputs the final answer in stdin/stdout problems.',
  },
  input: {
    kind: 'Built-in',
    summary: 'Reads one line from standard input.',
    howItWorks: 'Reads the next line of stdin and returns it as a stripped string.',
    howItHelps: 'Ingests test-case lines in Type B stdin/stdout problems.',
  },
  deque: {
    kind: 'Stdlib (collections)',
    summary: 'Double-ended queue with O(1) ends.',
    howItWorks: 'Supports constant-time append(), popleft(), and rotate() from both ends.',
    howItHelps: 'Powers BFS traversals, topological sort, and sliding-window queues.',
  },
  Counter: {
    kind: 'Stdlib (collections)',
    summary: 'Dictionary subclass for counting hashable items.',
    howItWorks: 'Tallies frequencies in O(n) and supports .most_common(k) and subtraction.',
    howItHelps: 'Solves anagram, frequency, and top-K problems cleanly.',
  },
  defaultdict: {
    kind: 'Stdlib (collections)',
    summary: 'Dictionary with automatic default factory.',
    howItWorks: 'Initializes missing keys automatically using the given factory (e.g. list).',
    howItHelps: 'Groups anagrams or builds graph adjacency lists without KeyError.',
  },
  heapq: {
    kind: 'Stdlib Module',
    summary: 'Binary min-heap priority queue.',
    howItWorks: 'Maintains the smallest element at index 0 with O(log n) heappush/heappop.',
    howItHelps: 'Powers Dijkstra’s shortest path and Top-K / Kth-largest selection.',
  },
  bisect: {
    kind: 'Stdlib Module',
    summary: 'C-speed binary search helpers.',
    howItWorks: 'Finds lower/upper insertion indices (bisect_left / bisect_right) in O(log n).',
    howItHelps: 'Solves sorted range searches and patience-sorting LIS cleanly.',
  },
};

const DATA_STRUCTURE_RULES = [
  { pattern: /\{[^}]*:[^}]*\}|\bdict\b|\bdefaultdict\b|\bCounter\b/, label: 'Hash Map / Dictionary', purpose: 'O(1) key-value lookup, counting, or grouping' },
  { pattern: /\bset\s*\(|\{[^:}]+\}/, label: 'Hash Set', purpose: 'O(1) uniqueness & visited tracking' },
  { pattern: /\bdeque\b/, label: 'Queue (deque)', purpose: 'O(1) FIFO popleft for BFS / sliding windows' },
  { pattern: /\bheapq\b/, label: 'Min-Heap (heapq)', purpose: 'O(log n) priority extraction' },
  { pattern: /\.pop\(\)|stack\b/, label: 'Stack (LIFO List)', purpose: 'Last-In-First-Out matching / monotonic tracking' },
  { pattern: /\bdp\b/, label: 'DP Table', purpose: 'Stores subproblem solutions to avoid recomputation' },
  { pattern: /\[.*\]/, label: 'List / Dynamic Array', purpose: 'Ordered sequence storage & indexing' },
];

function detectPattern(code) {
  const lower = code.toLowerCase();
  if (/\bdp\b/.test(lower)) return 'Dynamic Programming (Tabulation)';
  if (/\bdeque\b/.test(lower)) return 'Breadth-First / Queue Processing';
  if (/\bheapq\b/.test(lower)) return 'Priority Queue / Greedy Selection';
  if (/\bdef\s+([a-zA-Z_]\w*)\b[\s\S]*\b\1\s*\(/.test(code)) return 'Recursion / Divide & Conquer / Backtracking';
  if (/\bwhile\s+[a-zA-Z_]\w*\s*<\s*[a-zA-Z_]\w*/.test(code)) return 'Two Pointers / Binary Search';
  if (/\bfor\b[\s\S]*\bfor\b/.test(code)) return 'Nested Iteration / 2D Traversal';
  if (/\bfor\b|\bwhile\b/.test(code)) return 'Single-Pass Linear Scan';
  return 'Direct Expression / Formula';
}

function explainLine(trimmed, problem) {
  if (!trimmed) return null;
  if (trimmed.startsWith('#')) {
    return { role: 'Comment', text: `Developer note: ${trimmed.slice(1).trim()}` };
  }
  if (trimmed.startsWith('from ') || trimmed.startsWith('import ')) {
    return {
      role: 'Import',
      text: `Imports external standard-library utilities (${trimmed.replace(/^(from|import)\s+/, '')}) so the algorithm can use optimized data structures.`,
    };
  }
  if (trimmed.startsWith('def ')) {
    const m = trimmed.match(/^def\s+([a-zA-Z_]\w*)\(([^)]*)\)/);
    if (m) {
      return {
        role: 'Function',
        text: `Defines function \`${m[1]}\` accepting parameter(s) \`${m[2] || 'none'}\` as the entry point for solving ${problem?.title || 'this problem'}.`,
      };
    }
  }
  if (trimmed.startsWith('return')) {
    const expr = trimmed.slice(6).trim();
    return {
      role: 'Return',
      text: expr
        ? `Exits the current function and returns \`${expr}\` to the caller.`
        : 'Exits the current function early (returning None).',
    };
  }
  if (trimmed.startsWith('for ')) {
    return {
      role: 'Loop',
      text: `Iterates step-by-step (${trimmed.replace(/:$/, '')}) to process each element or index.`,
    };
  }
  if (trimmed.startsWith('while ')) {
    return {
      role: 'Loop',
      text: `Continues repeating while \`${trimmed.slice(6).replace(/:$/, '').trim()}\` remains True.`,
    };
  }
  if (trimmed.startsWith('if ')) {
    return {
      role: 'Condition',
      text: `Checks whether \`${trimmed.slice(3).replace(/:$/, '').trim()}\`; executes its block if True.`,
    };
  }
  if (trimmed.startsWith('elif ')) {
    return {
      role: 'Condition',
      text: `Fallback check if earlier branches were False: tests \`${trimmed.slice(5).replace(/:$/, '').trim()}\`.`,
    };
  }
  if (trimmed.startsWith('else:')) {
    return {
      role: 'Condition',
      text: 'Default branch executed when all preceding if/elif conditions were False.',
    };
  }
  if (trimmed.startsWith('print(')) {
    return {
      role: 'Output',
      text: 'Writes the formatted result to standard output.',
    };
  }
  if (trimmed.includes('input(')) {
    return {
      role: 'Input',
      text: `Reads and parses a line from standard input into \`${trimmed.split('=')[0].trim()}\`.`,
    };
  }
  if (/[+\-*/^|&]?=/.test(trimmed) && !trimmed.startsWith('==')) {
    const lhs = trimmed.split(/[+\-*/^|&]?=/)[0].trim();
    return {
      role: 'State Update',
      text: `Computes and updates state in \`${lhs}\` to track progress during execution.`,
    };
  }
  return {
    role: 'Statement',
    text: `Executes \`${trimmed}\` as part of the algorithm step.`,
  };
}

export function analyzePythonCode(code = '', problem = null) {
  const lines = String(code || '').split('\n');

  // 1. Line-by-line structure
  const lineBreakdown = [];
  for (let i = 0; i < lines.length; i += 1) {
    const raw = lines[i];
    const trimmed = raw.trim();
    if (!trimmed) continue;
    const indentSpaces = raw.length - raw.trimStart().length;
    const indentLevel = Math.floor(indentSpaces / 4);
    const info = explainLine(trimmed, problem);
    lineBreakdown.push({
      lineNumber: i + 1,
      indentLevel,
      code: raw,
      trimmed,
      role: info.role,
      explanation: info.text,
    });
  }

  // 2. Detect keywords & built-ins actually used in code
  const detectedKeywords = [];
  for (const [token, meta] of Object.entries(KEYWORD_CATALOG)) {
    const regex = new RegExp(`\\b${token}\\b`);
    if (regex.test(code)) {
      detectedKeywords.push({
        token,
        ...meta,
      });
    }
  }

  // 3. Detect data structures & control pattern
  const dataStructures = DATA_STRUCTURE_RULES.filter((r) => r.pattern.test(code)).map(
    ({ label, purpose }) => ({ label, purpose })
  );

  const functions = [];
  for (const line of lines) {
    const m = line.trim().match(/^def\s+([a-zA-Z_]\w*\([^)]*\))/);
    if (m) functions.push(m[1]);
  }

  return {
    totalLines: lines.filter((l) => l.trim().length > 0).length,
    functions,
    pattern: detectPattern(code),
    dataStructures,
    detectedKeywords,
    lineBreakdown,
  };
}
