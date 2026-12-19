import { LEVEL5_EXTRA } from './level5_extra.js';

export const LESSONS = [
  {
    id: 'py-generators-015',
    title: 'Iterators & Generators (yield)',
    topic: 'Generators',
    estimatedMinutes: 15,
    description: 'Produce values lazily using generator functions and yield.',
    objectives: ['Understand lazy evaluation', 'Write a generator with yield'],
    concept: `### 1. Mental Model: Pause-and-Resume Functions
A **generator function** uses \`yield\` instead of \`return\`. Calling it doesn’t run the body immediately—it returns a **generator object** that pauses at each \`yield\` and resumes from that exact line on the next \`next()\` call.

### 2. Step-by-Step Mechanics
- **O(1) memory:** Only one item is produced at a time, making infinite or multi-gigabyte streams effortless.
- **Single-use:** Once a generator finishes, it is exhausted and raises \`StopIteration\`.

### 3. Execution Trace Walkthrough
\`fibonacci(4)\`:
1. First \`next()\`: yields \`0\`, pauses with \`a=0, b=1\`.
2. Resumes: updates \`a=1, b=1\`, yields \`1\`.
3. Resumes: yields \`1\`, then \`2\` -> \`[0, 1, 1, 2]\`.

### 4. Best Practices & Pitfalls
- **Don’t index generators:** \`gen[0]\` raises \`TypeError\`; use \`next(gen)\` or \`itertools.islice\`.`,
    syntax: `\`\`\`python
def count_up(n):
    for i in range(1, n + 1):
        yield i
\`\`\``,
    realWorldExample: 'Streaming large log files or paginated records.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Chunked Batch Streamer',
        scenario: 'Yielding fixed-size batches of user IDs for bulk API calls.',
        code: `def chunks(items, size):\n    for i in range(0, len(items), size):\n        yield items[i:i + size]\nprint(list(chunks([1, 2, 3, 4, 5], 2)))`,
        output: '[[1, 2], [3, 4], [5]]',
      },
      {
        title: 'Real-Time Example 2: Paginated Cursor Simulator',
        scenario: 'Fetching pages lazily until no more records remain.',
        code: `def fetch_pages(total):\n    page = 1\n    while total > 0:\n        yield f"Page {page}"\n        total -= 10; page += 1\nprint(list(fetch_pages(25)))`,
        output: "['Page 1', 'Page 2', 'Page 3']",
      },
    ],
    runnableCode: `def fibonacci(limit):\n    a, b = 0, 1\n    for _ in range(limit):\n        yield a\n        a, b = b, a + b\n\nprint(list(fibonacci(7)))\n`,
    expectedOutput: '[0, 1, 1, 2, 3, 5, 8]',
    commonMistakes: ['Remember a generator can only be iterated once before it is exhausted.'],
    exercise: {
      prompt: 'Write a generator evens(n) yielding even numbers from 0 up to n-1.',
      starterCode: 'def evens(n):\n    for i in range(n):\n        if i % 2 == 0:\n            yield i\n\nprint(list(evens(8)))\n',
      hint: 'Use yield i inside the if block.',
    },
    relatedLessonIds: ['py-decorators-016'],
  },
  {
    id: 'py-decorators-016',
    title: 'Decorators & Closures',
    topic: 'Decorators',
    estimatedMinutes: 16,
    description: 'Wrap functions to add logging, timing, or validation cleanly.',
    objectives: ['Understand functions as first-class objects', 'Apply @decorator syntax'],
    concept: `### 1. Mental Model: Wrapping Functions Without Touching Their Source
A **decorator** is a function that takes a target function, wraps it inside an inner \`wrapper(*args, **kwargs)\`, and returns the enhanced function—adding logging, auth, or timing cleanly.

### 2. Step-by-Step Mechanics
- **\`@dec\` syntax:** Writing \`@shout\` above \`def greet():\` is shorthand for \`greet = shout(greet)\`.
- **Transparent forwarding:** \`wrapper(*args, **kwargs)\` accepts any signature and passes arguments through to \`fn(*args, **kwargs)\`.

### 3. Execution Trace Walkthrough
1. \`@shout\` runs \`greet = shout(greet)\`.
2. Calling \`greet("pythonlab")\` actually invokes \`wrapper("pythonlab")\`.
3. \`wrapper\` calls \`greet\` -> \`"hello, pythonlab"\`, then returns \`.upper()\` -> \`"HELLO, PYTHONLAB"\`.

### 4. Best Practices & Pitfalls
- **Always return \`wrapper\`** from the decorator—and return \`fn(...)\` inside \`wrapper\`!`,
    syntax: `\`\`\`python
def my_dec(fn):
    def wrapper(*args, **kwargs):
        return fn(*args, **kwargs)
    return wrapper
\`\`\``,
    realWorldExample: 'Authentication checks, caching, and timing benchmarks in web frameworks.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Role-Based Auth Guard',
        scenario: 'Blocking non-admin callers before running a sensitive handler.',
        code: `def require_admin(fn):\n    def wrapper(user):\n        if user.get("role") != "admin": return "403 Forbidden"\n        return fn(user)\n    return wrapper\n@require_admin\ndef delete_db(user): return "Deleted!"\nprint(delete_db({"role": "guest"}), "|", delete_db({"role": "admin"}))`,
        output: '403 Forbidden | Deleted!',
      },
      {
        title: 'Real-Time Example 2: Simple Call Counter',
        scenario: 'Tracking how many times an API handler is invoked.',
        code: `def count_calls(fn):\n    def wrapper(*a, **k):\n        wrapper.calls += 1\n        return fn(*a, **k)\n    wrapper.calls = 0\n    return wrapper\n@count_calls\ndef ping(): return "ok"\nping(); ping()\nprint("Calls:", ping.calls)`,
        output: 'Calls: 2',
      },
    ],
    runnableCode: `def shout(fn):\n    def wrapper(*args, **kwargs):\n        return fn(*args, **kwargs).upper()\n    return wrapper\n\n@shout\ndef greet(name):\n    return f"hello, {name}"\n\nprint(greet("pythonlab"))\n`,
    expectedOutput: 'HELLO, PYTHONLAB',
    commonMistakes: ['Forgetting to return wrapper from the decorator function.'],
    exercise: {
      prompt: 'Create a decorator that wraps a string return value in brackets [value].',
      starterCode: 'def bracketed(fn):\n    def wrapper(*args, **kwargs):\n        return f"[{fn(*args, **kwargs)}]"\n    return wrapper\n\n@bracketed\ndef tag():\n    return "ok"\n\nprint(tag())\n',
      hint: 'Return f"[{fn(...)}]" inside wrapper.',
    },
    relatedLessonIds: ['py-regex-017'],
  },
  {
    id: 'py-regex-017',
    title: 'Regular Expressions (re)',
    topic: 'Regex',
    estimatedMinutes: 15,
    description: 'Match, search, and extract patterns from text using Python’s re module.',
    objectives: ['Use re.findall and re.sub', 'Write raw strings r"..." for patterns'],
    concept: `### 1. Mental Model: A Mini-Language for Text Patterns
Regular expressions (\`re\`) describe *shapes* of text—like "4 digits" (\`\\d{4}\`) or "hashtag words" (\`#\\w+\`)—so you can search, extract, and replace patterns in one call.

### 2. Step-by-Step Mechanics
- **Raw strings \`r"..."\`:** Always prefix regex strings with \`r\` so backslashes (\`\\d\`, \`\\s\`, \`\\w\`) reach the regex engine intact.
- **\`re.findall(pat, text)\`:** Returns a list of all matches.
- **\`re.sub(pat, repl, text)\`:** Replaces every match cleanly.

### 3. Execution Trace Walkthrough
\`re.findall(r"\\d+", "Order #1042 shipped on 2026-12-19")\`:
1. \`\\d+\` matches one or more consecutive digits.
2. Scans left-to-right and returns \`['1042', '2026', '12', '19']\`.

### 4. Best Practices & Pitfalls
- **Don’t use regex for simple checks:** \`"foo" in text\` or \`text.startswith("http")\` is faster and clearer.`,
    syntax: `\`\`\`python
import re
re.findall(r"\\d+", "Order 42 costs 100")
\`\`\``,
    realWorldExample: 'Validating email formats, extracting IDs, or cleaning text.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Extracting Invoice Numbers',
        scenario: 'Pulling all INV-XXXX codes out of support ticket text.',
        code: `import re\ntext = "Refunds requested for INV-1042 and INV-2099."\nprint(re.findall(r"INV-\\d{4}", text))`,
        output: "['INV-1042', 'INV-2099']",
      },
      {
        title: 'Real-Time Example 2: Collapsing Extra Whitespace',
        scenario: 'Normalizing messy multi-space strings with re.sub.',
        code: `import re\nmessy = "Python   is    awesome"\nprint(re.sub(r"\\s+", " ", messy))`,
        output: 'Python is awesome',
      },
    ],
    runnableCode: `import re\ntext = "Order #1042 shipped on 2026-12-19"\nnumbers = re.findall(r"\\d+", text)\nprint("Numbers:", numbers)\n`,
    expectedOutput: "Numbers: ['1042', '2026', '12', '19']",
    commonMistakes: ['Forgetting raw string r"..." can break escape sequences like \\d or \\b.'],
    exercise: {
      prompt: 'Extract all hashtags from "Learn #Python and #DSA today" using re.findall.',
      starterCode: 'import re\ntext = "Learn #Python and #DSA today"\nprint(re.findall(r"#\\w+", text))\n',
      hint: 'Use pattern r"#\\w+".',
    },
    relatedLessonIds: ['py-context-mgr-030'],
  },
  {
    id: 'py-context-mgr-030',
    title: 'Context Managers (with statement)',
    topic: 'Context Managers',
    estimatedMinutes: 14,
    description: 'Guarantee resource cleanup (files, locks, timers) even when exceptions occur.',
    objectives: [
      'Understand __enter__ and __exit__',
      'Build custom context managers with contextlib.contextmanager',
    ],
    concept: `### 1. Mental Model: Guaranteed Setup & Teardown
When opening a file, acquiring a lock, or starting a timer, forgetting cleanup on an exception causes resource leaks. A **context manager** (\`with ...\`) guarantees teardown runs even if an error is raised inside the block.

### 2. Step-by-Step Mechanics
- **Class protocol:** Implements \`__enter__\` (setup) and \`__exit__\` (teardown).
- **\`@contextmanager\`:** Write a generator with \`try: yield finally: cleanup\`. Everything before \`yield\` runs on entry; \`finally\` runs on exit.

### 3. Execution Trace Walkthrough
1. \`with timer("Sum"):\` runs code before \`yield\` (captures \`start\`).
2. Body executes \`total = sum(range(10000))\`.
3. Block exits -> \`finally:\` runs and prints elapsed milliseconds.

### 4. Best Practices & Pitfalls
- **Always wrap \`yield\` in \`try/finally\`** inside \`@contextmanager\` so exceptions don’t skip cleanup.`,
    syntax: `\`\`\`python
from contextlib import contextmanager
@contextmanager
def managed_resource():
    # setup
    try:
        yield resource
    finally:
        # cleanup
\`\`\``,
    realWorldExample: 'Benchmarking code blocks, managing database transactions, and temporarily changing settings.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Temporary Config Override',
        scenario: 'Temporarily enabling debug mode for one test block and restoring it.',
        code: `from contextlib import contextmanager\ncfg = {"debug": False}\n@contextmanager\ndef temp_debug():\n    cfg["debug"] = True\n    try: yield\n    finally: cfg["debug"] = False\nwith temp_debug(): print("Inside:", cfg["debug"])\nprint("Outside:", cfg["debug"])`,
        output: 'Inside: True | Outside: False',
      },
      {
        title: 'Real-Time Example 2: Transaction Rollback Guard',
        scenario: 'Logging commit vs rollback depending on whether an exception occurred.',
        code: `from contextlib import contextmanager\n@contextmanager\ndef tx():\n    try: yield; print("COMMIT")\n    except Exception: print("ROLLBACK"); raise\nwith tx(): print("Saving row...")`,
        output: 'Saving row... | COMMIT',
      },
    ],
    runnableCode: `# Real-time example: Execution Timer Context Manager\nimport time\nfrom contextlib import contextmanager\n\n@contextmanager\ndef timer(label):\n    start = time.perf_counter()\n    try:\n        yield\n    finally:\n        elapsed_ms = (time.perf_counter() - start) * 1000\n        print(f"[{label}] completed in {elapsed_ms:.2f} ms")\n\nwith timer("Sum 10,000 numbers"):\n    total = sum(range(10000))\n    print("Total:", total)\n`,
    expectedOutput: 'Total: 49995000\n[Sum 10,000 numbers] completed in ... ms',
    commonMistakes: [
      'Forgetting try/finally around yield in @contextmanager skips cleanup if an exception occurs.',
    ],
    exercise: {
      prompt: 'Create a context manager section(name) that prints "--- Start {name} ---" and "--- End {name} ---".',
      starterCode: 'from contextlib import contextmanager\n\n@contextmanager\ndef section(name):\n    print(f"--- Start {name} ---")\n    try:\n        yield\n    finally:\n        print(f"--- End {name} ---")\n\nwith section("Build"):\n    print("Compiling...")\n',
      hint: 'Print start before yield and end in finally.',
    },
    relatedLessonIds: ['py-lru-cache-043'],
  },
  ...LEVEL5_EXTRA,
];
