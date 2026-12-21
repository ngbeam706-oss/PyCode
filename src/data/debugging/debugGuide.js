export const CATEGORY_LEARNING_GUIDES = {
  SyntaxError: {
    whatItMeans:
      'Python parses your entire file into an Abstract Syntax Tree (AST) before running a single line. A SyntaxError means the code violates Python grammar rules (missing colons, mismatched quotes, unclosed brackets, or reserved keywords used as names).',
    howUsed:
      'Read the caret (^) and line number in the traceback—often the actual mistake is on the line immediately above it (like an unclosed parenthesis or missing colon). Fix the grammar token so Python can parse the block cleanly.',
    whenUseful:
      'Essential when writing conditionals, loops, f-strings, comprehensions, and function signatures. Catching syntax errors quickly keeps your edit-run-test cycle fast and prevents broken deployments or CI failures.',
    preventionTip:
      'Enable bracket/quote auto-closing in your editor, match quotes inside f-strings carefully, and run a quick syntax/linter check (e.g., ruff or flake8) before committing.',
    realWorldExamples: [
      'API payload builders using f-strings or nested quotes in JSON templates',
      'Complex multi-line list comprehensions and function parameter lists',
    ],
  },
  IndentationError: {
    whatItMeans:
      'Python uses whitespace indentation instead of curly braces `{}` to define code blocks. IndentationError (or TabError) occurs when blocks are inconsistently indented, missing indentation after `:`, or mix tabs with spaces.',
    howUsed:
      'Align every statement in the same logical block to the exact same column using 4 spaces per level (PEP 8 standard), and convert any stray tabs to spaces.',
    whenUseful:
      'Crucial whenever refactoring `if/elif/else`, `try/except/finally`, loops, or moving code into functions and classes where misaligned returns silently change control flow or fail to compile.',
    preventionTip:
      'Configure your editor to insert 4 spaces when pressing Tab and show whitespace characters so mixed tabs/spaces are immediately visible.',
    realWorldExamples: [
      'Refactoring nested `try/except` blocks in backend request handlers',
      'Copying snippets from docs or terminals that contain tab characters',
    ],
  },
  NameError: {
    whatItMeans:
      'Python tried to look up a variable, function, or module name in Local -> Enclosing -> Global -> Built-in (LEGB) scopes and could not find it—either due to a typo, missing import, or referencing a variable before assignment (`UnboundLocalError`).',
    howUsed:
      'Verify exact spelling and case, ensure variables are initialized on all code paths before use, and use `global` or `nonlocal` (or return values) when modifying outer-scope bindings.',
    whenUseful:
      'Very useful when debugging closures, decorators, exception blocks (`as e` is cleared after `except` exits), and conditional initialization paths in data pipelines.',
    preventionTip:
      'Initialize variables before `if/try` blocks, avoid mutating globals when function parameters/returns work cleaner, and let your IDE highlight undefined symbols.',
    realWorldExamples: [
      'Stateful counters/caches using closures (`nonlocal`)',
      'Conditional variable assignment inside `try/except` error handlers',
    ],
  },
  TypeError: {
    whatItMeans:
      'An operation or function was applied to an object of an incompatible type—such as adding `str + int`, indexing a non-subscriptable object (`int` or `dict_keys`), calling a non-callable, or passing unhashable objects (`list`) into a `set` or `@lru_cache`.',
    howUsed:
      'Inspect the types of your operands (`type(x)`), convert values explicitly (`str()`, `int()`, `tuple()`, `list()`), and check whether a method mutates in-place and returns `None` (like `.sort()` or `.append()`).',
    whenUseful:
      'Critical when working with user input, parsed JSON, mixed-type collections, OOP methods (`self`), and caching decorators where hashability and exact argument signatures matter.',
    preventionTip:
      'Add Python type hints (`def f(x: int) -> str:`), avoid shadowing built-in names (`sum`, `list`, `str`), and remember that in-place mutators return `None`.',
    realWorldExamples: [
      'Formatting mixed API fields into strings or CSV rows',
      'Using tuples instead of lists as dictionary keys or `@lru_cache` inputs',
    ],
  },
  ValueError: {
    whatItMeans:
      'The argument has the right type (e.g., `str` or `int`), but its value is invalid for the operation—such as `int("abc")`, `datetime.strptime` format mismatches, unpacking the wrong number of items, or passing mutable defaults in `@dataclass`.',
    howUsed:
      'Validate or sanitize inputs before parsing, wrap conversions in `try/except ValueError`, match date/JSON formats strictly, and use `field(default_factory=list)` for dataclass collections.',
    whenUseful:
      'Indispensable for CLI tools, CSV/JSON/form parsers, date-time ingestion, base64 token decoding, and defensive API boundary validation.',
    preventionTip:
      'Use `.isdigit()` or `try/except ValueError` on untrusted strings, `.split()` instead of `.split(" ")` for whitespace-separated text, and `str.format` brace escaping `{{}}`.',
    realWorldExamples: [
      'Parsing user-submitted dates, numbers, and configuration strings',
      'Unpacking variable-length records safely with starred targets (`*rest`)',
    ],
  },
  IndexError: {
    whatItMeans:
      'You tried to access a sequence (`list`, `tuple`, `str`) at an index outside `0` to `len(seq) - 1` (or `-len(seq)` to `-1`), or popped from an empty stack/list.',
    howUsed:
      'Check `len(seq)` or `if not seq:` before indexing/popping, keep loop bounds within `range(len(seq) - 1)` when reading `seq[i + 1]`, and size 1-indexed DP/Union-Find arrays as `n + 1`.',
    whenUseful:
      'Essential in sliding-window algorithms, matrix/grid traversals, stack-based parsers, pagination, and dynamic programming tables.',
    preventionTip:
      'Prefer `for item in items:` or `enumerate(items)` over manual index arithmetic, and explicitly test empty (`[]`) and 1-element (`[x]`) edge cases.',
    realWorldExamples: [
      'Adjacent-element comparisons in time-series or signal diffs',
      'Parentheses/HTML tag validation with stacks and rectangular grid transposes',
    ],
  },
  KeyError: {
    whatItMeans:
      'You looked up a key in a `dict` (or removed from a `set`) that does not exist.',
    howUsed:
      'Use `d.get(key, default)`, `d.setdefault(key, default)`, `d.pop(key, default)`, or `collections.defaultdict` / `Counter` when keys might be missing.',
    whenUseful:
      'Everyday necessity when reading optional fields in nested JSON/API responses, building frequency maps, traversing tries, or querying sparse graph adjacency dicts.',
    preventionTip:
      'Reserve `d[key]` for keys guaranteed by schema; use `.get()` with sensible defaults for optional configuration or external data.',
    realWorldExamples: [
      'Reading optional nested settings like `config.get("db", {}).get("port", 5432)`',
      'Word-frequency counting and prefix-tree (Trie) lookups',
    ],
  },
  AttributeError: {
    whatItMeans:
      'You accessed a method or attribute that does not exist on that object—often because the variable is unexpectedly `None` (from `re.search` or `.sort()`/`.append()`), or you called a `str` method on a `list`.',
    howUsed:
      'Check for `None` before chaining attribute calls, avoid assigning the return value of in-place methods (`items.sort()` returns `None`), and use `super()` (with parentheses) in subclasses.',
    whenUseful:
      'Extremely common when handling optional regex matches, database/API lookups returning `None`, custom `__getattr__` wrappers, and class inheritance.',
    preventionTip:
      'Guard optional results (`if match is not None:`), use `sorted(items)` when you need a new list, and never chain `.append()` or `.sort()`.',
    realWorldExamples: [
      'Extracting regex capture groups only when `re.search(...)` succeeds',
      'Writing clean `@classmethod` / `super()` hierarchies without `None` surprises',
    ],
  },
  ZeroDivisionError: {
    whatItMeans:
      'Python attempted `/`, `//`, or `%` with a divisor of `0` or `0.0`.',
    howUsed:
      'Add an explicit guard (`if denominator == 0:`) before dividing, and return a safe fallback (`0`, `0.0`, or `None`) depending on your domain rules.',
    whenUseful:
      'Critical in analytics (averages of empty lists, percentages, harmonic means), ML metrics (cosine similarity with zero vectors, empty K-Means clusters), and circular buffer indexing (`idx % len(items)`).',
    preventionTip:
      'Always ask: "Can the denominator ever be empty or sum to zero?" Test empty lists and all-zero weights before shipping math utilities.',
    realWorldExamples: [
      'Computing averages, conversion rates, and weighted scores on empty/zero inputs',
      'Vector normalization and clustering algorithms',
    ],
  },
  ImportError: {
    whatItMeans:
      'Python failed to find a module (`ModuleNotFoundError`) or a specific symbol inside a module (`ImportError`) due to a typo, wrong casing, missing dependency, or invalid relative import.',
    howUsed:
      'Verify exact module and symbol spelling/casing (e.g., `collections.Counter` vs `counter`), check installed packages, and use absolute imports in top-level scripts.',
    whenUseful:
      'Useful when structuring multi-file Python packages, importing standard library utilities (`collections`, `itertools`, `functools`, `math`), and resolving environment issues.',
    preventionTip:
      'Avoid naming local files after standard library modules (e.g., never name a script `random.py` or `json.py`), and keep imports explicit.',
    realWorldExamples: [
      'Importing `Counter`, `defaultdict`, `deque`, or `lru_cache` in interview & backend code',
      'Fixing package vs. script relative import errors',
    ],
  },
  LogicError: {
    whatItMeans:
      'The program runs without raising an exception, but produces the wrong answer due to flawed reasoning—such as mutable default arguments, late-binding closures, shallow copies, mutating while iterating, operator precedence, or off-by-one conditions.',
    howUsed:
      'Trace state step by step with concrete small inputs, inspect object identity vs. equality (`is` vs `==`), isolate side effects (avoid shared mutable defaults), and verify loop invariants.',
    whenUseful:
      'These are the hardest and most valuable bugs to master in real-world engineering and technical interviews because Python will not throw a traceback to warn you.',
    preventionTip:
      'Write unit tests for edge cases (empty, duplicates, ties, floating point `math.isclose`), default mutable args to `None`, and prefer pure comprehensions over in-place mutation during loops.',
    realWorldExamples: [
      'Avoiding shared state across function calls or class instances',
      'Writing bug-free sliding windows, heaps, decorators, and regexes',
    ],
  },
  Timeout: {
    whatItMeans:
      'The program fails to terminate in time (infinite loop, infinite recursion, or exponential O(2^n) recomputation without memoization).',
    howUsed:
      'Ensure every `while` loop makes guaranteed progress toward its exit condition, every recursion shrinks toward a base case (`<= 1`), binary search moves `lo = mid + 1`, and graph traversals track `visited`.',
    whenUseful:
      'Vital in graph algorithms (BFS/DFS/Dijkstra on cyclic graphs), binary search, dynamic programming memoization, merge sort, and `@property` setters.',
    preventionTip:
      'Before running a `while` loop or recursion, prove to yourself what strictly decreases or gets marked visited on every iteration.',
    realWorldExamples: [
      'Preventing infinite loops in cyclic graph crawlers and job queues',
      'Memoizing recursive DP so large inputs run in milliseconds instead of timing out',
    ],
  },
};

export const MODE_LEARNING_TIPS = {
  'Find the error':
    'Scan line by line for grammar, indentation, or invalid token usage before running the code.',
  'Fix the code':
    'Read the description and expected output carefully, identify the root cause, and apply the cleanest Pythonic fix.',
  'Predict the output':
    'Trace the buggy code mentally first—write down what you think it prints, then compare with Python’s actual behavior.',
  'Understand the traceback':
    'Start from the bottom line of the traceback (the exception type and message), then work upward to the exact line in your code.',
};

export function getExerciseLearningGuide(exercise) {
  const categoryGuide =
    CATEGORY_LEARNING_GUIDES[exercise?.category] || CATEGORY_LEARNING_GUIDES.LogicError;
  const modeTip = MODE_LEARNING_TIPS[exercise?.mode] || '';

  return {
    ...categoryGuide,
    modeTip,
    whyItHappens: exercise?.explanation || categoryGuide.whatItMeans,
    howUsed: exercise?.howUsed || categoryGuide.howUsed,
    whenUseful: exercise?.whenUseful || categoryGuide.whenUseful,
    preventionTip: exercise?.preventionTip || categoryGuide.preventionTip,
  };
}
