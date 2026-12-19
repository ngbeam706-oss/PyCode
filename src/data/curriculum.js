export const CURRICULUM_LEVELS = [
  {
    id: 'level-1',
    number: 1,
    title: 'Python Foundations',
    description: 'Introduction, syntax rules, variables, data types, strings, formatting, and input/output.',
    loader: () => import('./lessons/level1.js'),
    lessons: [
      { id: 'py-intro-001', title: 'Introduction to Python', topic: 'Getting Started', estimatedMinutes: 8 },
      { id: 'py-variables-002', title: 'Python Variables & Assignment', topic: 'Variables', estimatedMinutes: 10 },
      { id: 'py-datatypes-003', title: 'Core Data Types & Casting', topic: 'Data Types', estimatedMinutes: 12 },
      { id: 'py-io-004', title: 'Input, Output & F-Strings', topic: 'Input/Output', estimatedMinutes: 10 },
      { id: 'py-strings-025', title: 'String Methods & Slicing', topic: 'Strings', estimatedMinutes: 14 },
      { id: 'py-fstring-fmt-034', title: 'Number & Table Formatting with F-Strings', topic: 'Formatting', estimatedMinutes: 12 },
      { id: 'py-booleans-035', title: 'Truthiness, None & Comparisons', topic: 'Booleans', estimatedMinutes: 10 },
      { id: 'py-comments-doc-053', title: 'Comments, Docstrings & PEP 8 Style', topic: 'Style & Readability', estimatedMinutes: 10 },
      { id: 'py-numbers-math-054', title: 'Integers, Floats, Rounding & Decimal Precision', topic: 'Numbers', estimatedMinutes: 12 },
      { id: 'py-escape-raw-055', title: 'Multiline Strings, Escape Sequences & Raw Strings', topic: 'Strings', estimatedMinutes: 10 },
      { id: 'py-type-conversion-056', title: 'Safe Type Conversion & Validation Patterns', topic: 'Data Types', estimatedMinutes: 11 },
      { id: 'py-print-options-057', title: 'Advanced print(): sep, end & Inline Progress', topic: 'Input/Output', estimatedMinutes: 9 },
      { id: 'py-identity-mutability-058', title: 'Mutability, Copying & Object Identity (is vs ==)', topic: 'Memory Model', estimatedMinutes: 14 },
    ],
  },
  {
    id: 'level-2',
    number: 2,
    title: 'Python Basics',
    description: 'Operators, conditionals, match/case, loops, lists, tuples, sets, dictionaries, and 2D grids.',
    loader: () => import('./lessons/level2.js'),
    lessons: [
      { id: 'py-operators-005', title: 'Arithmetic & Logical Operators', topic: 'Operators', estimatedMinutes: 10 },
      { id: 'py-conditions-006', title: 'Conditional Statements (if/elif/else)', topic: 'Control Flow', estimatedMinutes: 12 },
      { id: 'py-loops-007', title: 'For & While Loops', topic: 'Loops', estimatedMinutes: 15 },
      { id: 'py-lists-dicts-008', title: 'Lists, Tuples, Sets & Dictionaries', topic: 'Collections', estimatedMinutes: 18 },
      { id: 'py-nested-data-026', title: 'Working with Nested Lists & Dicts', topic: 'Data Modeling', estimatedMinutes: 15 },
      { id: 'py-enum-zip-036', title: 'enumerate(), zip(), any() & all()', topic: 'Iteration Helpers', estimatedMinutes: 14 },
      { id: 'py-set-ops-037', title: 'Set Operations (Union, Intersection, Diff)', topic: 'Sets', estimatedMinutes: 12 },
      { id: 'py-unpacking-038', title: 'Sequence Unpacking & Slicing Tricks', topic: 'Unpacking', estimatedMinutes: 12 },
      { id: 'py-ternary-match-059', title: 'Conditional Expressions & Structural match/case', topic: 'Control Flow', estimatedMinutes: 13 },
      { id: 'py-loop-else-break-060', title: 'Loop Control: break, continue & for-else', topic: 'Loops', estimatedMinutes: 12 },
      { id: 'py-list-methods-061', title: 'List Operations, Slicing & Sorting In-Place', topic: 'Collections', estimatedMinutes: 14 },
      { id: 'py-dict-patterns-062', title: 'Dictionary Merging, setdefault & Counting', topic: 'Collections', estimatedMinutes: 14 },
      { id: 'py-tuples-named-063', title: 'Tuples & collections.namedtuple', topic: 'Collections', estimatedMinutes: 12 },
      { id: 'py-matrix-2d-064', title: '2D Grids & Matrices in Python', topic: 'Data Modeling', estimatedMinutes: 15 },
    ],
  },
  {
    id: 'level-3',
    number: 3,
    title: 'Core Python',
    description: 'Functions, arguments, closures, recursion, functional tools, and standard library modules.',
    loader: () => import('./lessons/level3.js'),
    lessons: [
      { id: 'py-functions-009', title: 'Defining & Calling Functions', topic: 'Functions', estimatedMinutes: 12 },
      { id: 'py-scope-010', title: 'Arguments, *args, **kwargs & Scope', topic: 'Scope', estimatedMinutes: 14 },
      { id: 'py-recursion-011', title: 'Recursion Fundamentals', topic: 'Recursion', estimatedMinutes: 15 },
      { id: 'py-lambda-hof-027', title: 'Lambda, map(), filter() & sorted()', topic: 'Functional Python', estimatedMinutes: 14 },
      { id: 'py-modules-028', title: 'Standard Library Modules (math, datetime, random)', topic: 'Modules', estimatedMinutes: 12 },
      { id: 'py-args-kwargs-039', title: 'Flexible APIs with *args & **kwargs', topic: 'Functions', estimatedMinutes: 14 },
      { id: 'py-closures-040', title: 'Closures & Factory Functions', topic: 'Scope', estimatedMinutes: 14 },
      { id: 'py-keyword-only-065', title: 'Keyword-Only Arguments & Clean Signatures', topic: 'Functions', estimatedMinutes: 12 },
      { id: 'py-partial-reduce-066', title: 'functools.partial & functools.reduce', topic: 'Functional Python', estimatedMinutes: 14 },
      { id: 'py-collections-deque-067', title: 'collections.deque & Sliding Buffers', topic: 'Modules', estimatedMinutes: 13 },
      { id: 'py-defaultdict-counter-068', title: 'Grouping & Counting with defaultdict & Counter', topic: 'Modules', estimatedMinutes: 14 },
      { id: 'py-datetime-parsing-069', title: 'Parsing & Formatting Dates with strptime/strftime', topic: 'Modules', estimatedMinutes: 13 },
      { id: 'py-recursion-memo-070', title: 'Recursion Trees & Tailored Base Cases', topic: 'Recursion', estimatedMinutes: 15 },
    ],
  },
  {
    id: 'level-4',
    number: 4,
    title: 'Intermediate Python',
    description: 'Exceptions, OOP, composition, ABCs, dunder methods, dataclasses, and comprehensions.',
    loader: () => import('./lessons/level4.js'),
    lessons: [
      { id: 'py-exceptions-012', title: 'Exception Handling (try/except/finally)', topic: 'Exceptions', estimatedMinutes: 14 },
      { id: 'py-oop-013', title: 'Classes, Objects & Inheritance', topic: 'OOP', estimatedMinutes: 18 },
      { id: 'py-comprehensions-014', title: 'List, Set & Dict Comprehensions', topic: 'Comprehensions', estimatedMinutes: 12 },
      { id: 'py-magic-methods-029', title: 'Dunder Methods & @dataclass', topic: 'Modern OOP', estimatedMinutes: 16 },
      { id: 'py-custom-exc-041', title: 'Custom Exceptions & Validation', topic: 'Exceptions', estimatedMinutes: 13 },
      { id: 'py-property-abc-042', title: '@property, @classmethod & Polymorphism', topic: 'OOP', estimatedMinutes: 16 },
      { id: 'py-composition-071', title: 'Composition vs. Inheritance', topic: 'OOP', estimatedMinutes: 15 },
      { id: 'py-abc-interfaces-072', title: 'Abstract Base Classes (abc.ABC)', topic: 'OOP', estimatedMinutes: 14 },
      { id: 'py-dunder-ops-073', title: 'Operator Overloading (__len__, __add__, __lt__)', topic: 'Modern OOP', estimatedMinutes: 15 },
      { id: 'py-set-dict-comp-074', title: 'Advanced Comprehensions & Generator Expressions', topic: 'Comprehensions', estimatedMinutes: 13 },
      { id: 'py-exception-chaining-075', title: 'Exception Chaining (raise ... from) & Clean Cleanup', topic: 'Exceptions', estimatedMinutes: 13 },
      { id: 'py-slots-memory-076', title: 'Memory-Efficient Classes with __slots__', topic: 'Modern OOP', estimatedMinutes: 12 },
    ],
  },
  {
    id: 'level-5',
    number: 5,
    title: 'Advanced Python',
    description: 'Iterators, generators, decorators, context managers, caching, itertools, and regex.',
    loader: () => import('./lessons/level5.js'),
    lessons: [
      { id: 'py-generators-015', title: 'Iterators & Generators (yield)', topic: 'Generators', estimatedMinutes: 15 },
      { id: 'py-decorators-016', title: 'Decorators & Closures', topic: 'Decorators', estimatedMinutes: 16 },
      { id: 'py-regex-017', title: 'Regular Expressions (re)', topic: 'Regex', estimatedMinutes: 15 },
      { id: 'py-context-mgr-030', title: 'Context Managers (with statement)', topic: 'Context Managers', estimatedMinutes: 14 },
      { id: 'py-lru-cache-043', title: 'Memoization with functools.lru_cache', topic: 'Performance', estimatedMinutes: 13 },
      { id: 'py-itertools-044', title: 'Combinatorics & Grouping with itertools', topic: 'Itertools', estimatedMinutes: 16 },
      { id: 'py-regex-groups-045', title: 'Regex Named Groups & Text Redaction', topic: 'Regex', estimatedMinutes: 15 },
      { id: 'py-gen-pipelines-077', title: 'Streaming Generator Pipelines (yield from)', topic: 'Generators', estimatedMinutes: 15 },
      { id: 'py-dec-params-078', title: 'Parameterized Decorators & functools.wraps', topic: 'Decorators', estimatedMinutes: 16 },
      { id: 'py-iter-protocol-079', title: 'Custom Iterators (__iter__ & __next__)', topic: 'Generators', estimatedMinutes: 14 },
      { id: 'py-regex-compile-080', title: 'Compiled Regex, Lookaheads & Validation', topic: 'Regex', estimatedMinutes: 15 },
      { id: 'py-itertools-chain-081', title: 'itertools.chain, product & accumulate', topic: 'Itertools', estimatedMinutes: 14 },
      { id: 'py-context-suppress-082', title: 'contextlib.suppress & Multiple Context Managers', topic: 'Context Managers', estimatedMinutes: 12 },
    ],
  },
  {
    id: 'level-6',
    number: 6,
    title: 'Professional Python',
    description: 'Type hints, enums, structured logging, unit testing, benchmarking, and clean refactoring.',
    loader: () => import('./lessons/level6.js'),
    lessons: [
      { id: 'py-logging-018', title: 'Structured Logging', topic: 'Logging', estimatedMinutes: 12 },
      { id: 'py-testing-019', title: 'Writing Unit Tests with unittest', topic: 'Testing', estimatedMinutes: 15 },
      { id: 'py-type-hints-031', title: 'Type Hints & Clean Interfaces', topic: 'Code Quality', estimatedMinutes: 13 },
      { id: 'py-enums-046', title: 'Readable Constants with enum.Enum', topic: 'Code Quality', estimatedMinutes: 12 },
      { id: 'py-unittest-mock-047', title: 'Testing Edge Cases & Exceptions', topic: 'Testing', estimatedMinutes: 15 },
      { id: 'py-assert-defensive-083', title: 'Assertions, Invariants & Defensive Programming', topic: 'Code Quality', estimatedMinutes: 12 },
      { id: 'py-typing-protocols-084', title: 'TypedDict, Literal & Protocol Annotations', topic: 'Code Quality', estimatedMinutes: 15 },
      { id: 'py-logging-structured-085', title: 'Custom Loggers & Contextual Log Formatting', topic: 'Logging', estimatedMinutes: 13 },
      { id: 'py-unittest-param-086', title: 'Table-Driven Tests with unittest.subTest', topic: 'Testing', estimatedMinutes: 14 },
      { id: 'py-benchmark-timeit-087', title: 'Micro-Benchmarking with time.perf_counter', topic: 'Performance', estimatedMinutes: 13 },
      { id: 'py-clean-refactor-088', title: 'Guard Clauses & Reducing Nesting', topic: 'Code Quality', estimatedMinutes: 12 },
    ],
  },
  {
    id: 'level-7',
    number: 7,
    title: 'Developer Skills',
    description: 'JSON, CSV, URLs, hashing, Base64, templates, statistics, SQLite, and automation.',
    loader: () => import('./lessons/level7.js'),
    lessons: [
      { id: 'py-json-020', title: 'Working with JSON Data', topic: 'JSON', estimatedMinutes: 12 },
      { id: 'py-automation-021', title: 'Scripting & Data Pipelines', topic: 'Automation', estimatedMinutes: 14 },
      { id: 'py-csv-reports-032', title: 'Parsing CSV & Generating Reports', topic: 'Data Processing', estimatedMinutes: 15 },
      { id: 'py-statistics-048', title: 'Metrics & Analytics with statistics', topic: 'Analytics', estimatedMinutes: 13 },
      { id: 'py-inmemory-files-049', title: 'In-Memory Streams with io.StringIO', topic: 'Streams', estimatedMinutes: 12 },
      { id: 'py-json-nested-089', title: 'Transforming Nested API JSON Payloads', topic: 'JSON', estimatedMinutes: 14 },
      { id: 'py-url-parsing-090', title: 'Parsing URLs & Query Strings (urllib.parse)', topic: 'Web Concepts', estimatedMinutes: 13 },
      { id: 'py-hashing-091', title: 'Checksums & Hashing with hashlib', topic: 'Security & Integrity', estimatedMinutes: 13 },
      { id: 'py-base64-encoding-092', title: 'Base64 Encoding & Decoding', topic: 'Web Concepts', estimatedMinutes: 11 },
      { id: 'py-textwrap-templates-093', title: 'Text Formatting & Templating (string.Template)', topic: 'Automation', estimatedMinutes: 12 },
      { id: 'py-sqlite-concepts-094', title: 'In-Memory Relational Queries with sqlite3', topic: 'Databases', estimatedMinutes: 16 },
    ],
  },
  {
    id: 'level-8',
    number: 8,
    title: 'Algorithms and DSA',
    description: 'Searching, sorting, heaps, prefix sums, monotonic stacks, backtracking, graphs, tries, and DP.',
    loader: () => import('./lessons/level8.js'),
    lessons: [
      { id: 'py-searching-022', title: 'Linear & Binary Search', topic: 'Searching', estimatedMinutes: 15 },
      { id: 'py-sorting-023', title: 'Sorting Algorithms in Python', topic: 'Sorting', estimatedMinutes: 16 },
      { id: 'py-dp-024', title: 'Dynamic Programming Basics', topic: 'Dynamic Programming', estimatedMinutes: 20 },
      { id: 'py-trees-bfs-033', title: 'Trees & Breadth-First Traversal', topic: 'Trees & Graphs', estimatedMinutes: 18 },
      { id: 'py-heapq-050', title: 'Priority Queues & Top-K with heapq', topic: 'Heaps', estimatedMinutes: 16 },
      { id: 'py-sliding-window-051', title: 'Two Pointers & Sliding Window Pattern', topic: 'Patterns', estimatedMinutes: 18 },
      { id: 'py-graph-dfs-052', title: 'Graph DFS & Cycle Detection', topic: 'Graphs', estimatedMinutes: 18 },
      { id: 'py-bisect-095', title: 'Binary Search Shortcuts with bisect', topic: 'Searching', estimatedMinutes: 13 },
      { id: 'py-prefix-sum-096', title: 'Prefix Sums & Range Queries in O(1)', topic: 'Patterns', estimatedMinutes: 14 },
      { id: 'py-monotonic-stack-097', title: 'Monotonic Stack Pattern', topic: 'Stacks', estimatedMinutes: 16 },
      { id: 'py-backtracking-098', title: 'Backtracking Template (Choose, Explore, Unchoose)', topic: 'Backtracking', estimatedMinutes: 18 },
      { id: 'py-toposort-099', title: 'Topological Sort (Kahn’s Algorithm)', topic: 'Graphs', estimatedMinutes: 18 },
      { id: 'py-dijkstra-100', title: 'Shortest Path in Weighted Graphs (Dijkstra)', topic: 'Graphs', estimatedMinutes: 20 },
      { id: 'py-dp-knapsack-101', title: '0/1 Knapsack & 2D Dynamic Programming', topic: 'Dynamic Programming', estimatedMinutes: 20 },
      { id: 'py-trie-autocomplete-102', title: 'Trie (Prefix Tree) for Autocomplete', topic: 'Trees & Graphs', estimatedMinutes: 18 },
    ],
  },
];

export const ALL_LESSON_SUMMARIES = CURRICULUM_LEVELS.flatMap((level) =>
  level.lessons.map((lesson, idx) => ({
    ...lesson,
    levelId: level.id,
    levelNumber: level.number,
    levelTitle: level.title,
    orderInLevel: idx + 1,
  }))
);

export async function loadLessonById(lessonId) {
  const level = CURRICULUM_LEVELS.find((lvl) =>
    lvl.lessons.some((l) => l.id === lessonId)
  );
  if (!level) return null;
  const mod = await level.loader();
  const lesson = (mod.LESSONS || []).find((l) => l.id === lessonId);
  if (!lesson) return null;

  const flatIdx = ALL_LESSON_SUMMARIES.findIndex((l) => l.id === lessonId);
  const prevLesson = flatIdx > 0 ? ALL_LESSON_SUMMARIES[flatIdx - 1] : null;
  const nextLesson =
    flatIdx >= 0 && flatIdx < ALL_LESSON_SUMMARIES.length - 1
      ? ALL_LESSON_SUMMARIES[flatIdx + 1]
      : null;

  return {
    ...lesson,
    levelId: level.id,
    levelNumber: level.number,
    levelTitle: level.title,
    prevLesson,
    nextLesson,
  };
}
