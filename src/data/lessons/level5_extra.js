export const LEVEL5_EXTRA = [
  {
    id: 'py-lru-cache-043',
    title: 'Memoization with functools.lru_cache',
    topic: 'Performance',
    estimatedMinutes: 13,
    description: 'Speed up expensive pure functions and recursive calls using built-in caching.',
    objectives: [
      'Apply @lru_cache(maxsize=...) to pure functions',
      'Inspect cache hits and misses with .cache_info()',
    ],
    concept: `### 1. Mental Model: Automatic Result Caching (Memoization)
If a pure function is called repeatedly with the same inputs (like recursive Fibonacci or tax-rate lookups), \`@functools.lru_cache\` stores past results in a dictionary so repeat calls return in **O(1)** time.

### 2. Step-by-Step Mechanics
- **\`maxsize=128\` (default) or \`None\`:** Caps cache size by evicting the Least Recently Used entry.
- **Hashable args only:** Arguments are used as dict keys—lists and dicts raise \`TypeError\`.
- **\`.cache_info()\` / \`.cache_clear()\`:** Inspect hit/miss stats or reset cache.

### 3. Execution Trace Walkthrough
\`fib(35)\` with \`@lru_cache(maxsize=None)\`:
1. Computes \`fib(0)..fib(35)\` **once each** (36 misses).
2. Reuses every overlapping subproblem from cache (33 hits) instead of 29 million calls!

### 4. Best Practices & Pitfalls
- **Only cache pure functions** (deterministic outputs, no side effects or mutable returns).`,
    syntax: `\`\`\`python
from functools import lru_cache
@lru_cache(maxsize=128)
def compute(n): ...
\`\`\``,
    realWorldExample: 'Caching expensive tax-rate lookups, configuration parsing, or DP subproblems.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Caching Tax Rate Lookups',
        scenario: 'Avoiding repeated lookups for the same state code.',
        code: `from functools import lru_cache\n@lru_cache(maxsize=64)\ndef get_tax(state):\n    return {"CA": 0.0825, "TX": 0.0625}.get(state, 0.0)\nprint(get_tax("CA"), get_tax("CA"), get_tax.cache_info().hits)`,
        output: '0.0825 0.0825 1',
      },
      {
        title: 'Real-Time Example 2: Climbing Stairs DP in O(n)',
        scenario: 'Turning exponential recursion into linear time with 1 decorator.',
        code: `from functools import lru_cache\n@lru_cache(maxsize=None)\ndef climb(n): return n if n <= 2 else climb(n-1) + climb(n-2)\nprint("Ways(30):", climb(30))`,
        output: 'Ways(30): 1346269',
      },
    ],
    runnableCode: `from functools import lru_cache\n\n@lru_cache(maxsize=None)\ndef fib(n):\n    if n <= 1:\n        return n\n    return fib(n - 1) + fib(n - 2)\n\nprint("fib(35):", fib(35))\nprint(fib.cache_info())\n`,
    expectedOutput: 'fib(35): 9227465\nCacheInfo(hits=33, misses=36, maxsize=None, currsize=36)',
    commonMistakes: ['Passing unhashable arguments like lists or dicts to an @lru_cache function raises TypeError.'],
    exercise: {
      prompt: 'Decorate ways(n) with @lru_cache and print ways(20).',
      starterCode: 'from functools import lru_cache\n\n@lru_cache(maxsize=None)\ndef ways(n):\n    if n <= 2: return n\n    return ways(n - 1) + ways(n - 2)\n\nprint(ways(20))\n',
      hint: 'Add @lru_cache(maxsize=None) above def ways(n).',
    },
    relatedLessonIds: ['py-itertools-044'],
  },
  {
    id: 'py-itertools-044',
    title: 'Combinatorics & Grouping with itertools',
    topic: 'Itertools',
    estimatedMinutes: 16,
    description: 'Generate combinations, permutations, and grouped streams memory-efficiently.',
    objectives: [
      'Use itertools.combinations and permutations',
      'Batch or group records with itertools.groupby and islice',
    ],
    concept: `### 1. Mental Model: High-Speed Lazy Combinatorics & Grouping
\`itertools\` provides C-level iterator building blocks that generate combinations, permutations, slices, and grouped streams without materializing huge lists in memory.

### 2. Step-by-Step Mechanics
- **\`combinations(seq, r)\`:** Order doesn’t matter (\`AB\` == \`BA\`).
- **\`permutations(seq, r)\`:** Order matters (\`AB\` != \`BA\`).
- **\`groupby(sorted_seq, key=...)\`:** Groups *consecutive* items with the same key.
- **\`islice(stream, n)\`:** Takes first \`n\` items from any generator.

### 3. Execution Trace Walkthrough
\`groupby([("INFO", "start"), ("INFO", "ready"), ("ERR", "timeout")], key=lambda x: x[0])\`:
1. First two share \`"INFO"\` -> grouped together as \`['start', 'ready']\`.
2. Key changes to \`"ERR"\` -> new group \`['timeout']\`.

### 4. Best Practices & Pitfalls
- **Sort before \`groupby()\`** if matching keys aren’t already adjacent!`,
    syntax: `\`\`\`python
from itertools import combinations
list(combinations(["A", "B", "C"], 2))
\`\`\``,
    realWorldExample: 'Generating team pairings, A/B feature combinations, or grouping sorted log events by status.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Round-Robin Matchups',
        scenario: 'Generating unique 2-team tournament pairings.',
        code: `from itertools import combinations\nteams = ["Red", "Blue", "Green"]\nprint(list(combinations(teams, 2)))`,
        output: "[('Red', 'Blue'), ('Red', 'Green'), ('Blue', 'Green')]",
      },
      {
        title: 'Real-Time Example 2: Taking First N Items from Any Stream',
        scenario: 'Using islice() to peek at the first 3 items of a generator.',
        code: `from itertools import islice\ngen = (x * 10 for x in range(1000))\nprint(list(islice(gen, 3)))`,
        output: '[0, 10, 20]',
      },
    ],
    runnableCode: `from itertools import combinations, groupby\n\nteam = ["Ada", "Bob", "Cara", "Dan"]\npairs = list(combinations(team, 2))\nprint("Pairings:", pairs)\n\nlogs = [("INFO", "start"), ("INFO", "ready"), ("ERR", "timeout")]\nfor level, group in groupby(logs, key=lambda x: x[0]):\n    print(level, "->", [msg for _, msg in group])\n`,
    expectedOutput: "Pairings: [('Ada', 'Bob'), ('Ada', 'Cara'), ('Ada', 'Dan'), ('Bob', 'Cara'), ('Bob', 'Dan'), ('Cara', 'Dan')]\nINFO -> ['start', 'ready']\nERR -> ['timeout']",
    commonMistakes: ['Calling groupby() on unsorted data creates separate groups for non-adjacent keys.'],
    exercise: {
      prompt: 'Print all 2-element combinations of [1, 2, 3, 4].',
      starterCode: 'from itertools import combinations\nprint(list(combinations([1, 2, 3, 4], 2)))\n',
      hint: 'Use combinations([1, 2, 3, 4], 2).',
    },
    relatedLessonIds: ['py-regex-groups-045'],
  },
  {
    id: 'py-regex-groups-045',
    title: 'Regex Named Groups & Text Redaction',
    topic: 'Regex',
    estimatedMinutes: 15,
    description: 'Extract structured fields from logs and redact sensitive PII using re.sub.',
    objectives: [
      'Use named capture groups (?P<name>...)',
      'Mask emails or card digits with re.sub()',
    ],
    concept: `### 1. Mental Model: Structured Field Extraction & PII Scrubbing
Instead of fragile \`match.group(1)\`, \`match.group(2)\` index numbers, **named capture groups** \`(?P<name>...)\` extract matched substrings straight into a dictionary via \`.groupdict()\`.

### 2. Step-by-Step Mechanics
- **Named group:** \`r"user=(?P<user>\\w+)"\` -> \`match.groupdict()["user"]\`.
- **Null-safe check:** \`re.search()\` returns \`None\` on no match—always check \`if match:\`.
- **Redaction:** \`re.sub(pattern, "[REDACTED]", text)\` scrubs sensitive tokens before logging.

### 3. Execution Trace Walkthrough
1. Regex scans \`"2026-12-19 user=vinay_k action=checkout ip=192.168.1.42"\`.
2. \`match.groupdict()\` returns \`{'user': 'vinay_k', 'action': 'checkout', 'ip': '192.168.1.42'}\`.

### 4. Best Practices & Pitfalls
- **Always scrub PII** (emails, tokens, phone numbers) before sending logs to external dashboards.`,
    syntax: `\`\`\`python
m = re.search(r"(?P<user>\\w+)@(?P<domain>[\\w.]+)", text)
\`\`\``,
    realWorldExample: 'Parsing structured Nginx/app logs and redacting email addresses in analytics pipelines.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Parsing Key-Value Log Line',
        scenario: 'Extracting method, path, and status code into a dict.',
        code: `import re\nline = "GET /api/users status=200"\nm = re.search(r"(?P<method>\\w+) (?P<path>/\\S+) status=(?P<status>\\d+)", line)\nprint(m.groupdict() if m else {})`,
        output: "{'method': 'GET', 'path': '/api/users', 'status': '200'}",
      },
      {
        title: 'Real-Time Example 2: Redacting API Bearer Tokens',
        scenario: 'Masking secret tokens before writing logs.',
        code: `import re\nraw = "Authorization: Bearer tok_live_987654"\nprint(re.sub(r"tok_live_\\w+", "[REDACTED]", raw))`,
        output: 'Authorization: Bearer [REDACTED]',
      },
    ],
    runnableCode: `import re\n\nlog = "2026-12-19 user=vinay_k action=checkout ip=192.168.1.42"\npattern = r"user=(?P<user>\\w+) action=(?P<action>\\w+) ip=(?P<ip>[\\d.]+)"\nmatch = re.search(pattern, log)\nprint("Parsed:", match.groupdict())\n\nmessage = "Contact support@pythonlab.dev or admin@site.org"\nredacted = re.sub(r"[\\w.]+@[\\w.]+", "[REDACTED_EMAIL]", message)\nprint("Safe:", redacted)\n`,
    expectedOutput: "Parsed: {'user': 'vinay_k', 'action': 'checkout', 'ip': '192.168.1.42'}\nSafe: Contact [REDACTED_EMAIL] or [REDACTED_EMAIL]",
    commonMistakes: ['Calling match.groupdict() when re.search() returned None raises AttributeError.'],
    exercise: {
      prompt: 'Replace all 4-digit years in "Born 1998, graduated 2020" with "XXXX" using re.sub.',
      starterCode: 'import re\ntext = "Born 1998, graduated 2020"\nprint(re.sub(r"\\b\\d{4}\\b", "XXXX", text))\n',
      hint: 'Use r"\\b\\d{4}\\b".',
    },
    relatedLessonIds: ['py-gen-pipelines-077'],
  },
  {
    id: 'py-gen-pipelines-077',
    title: 'Streaming Generator Pipelines (yield from)',
    topic: 'Generators',
    estimatedMinutes: 15,
    description: 'Chain lazy generators together to process massive log streams in constant memory.',
    objectives: ['Chain generator stages without intermediate lists', 'Delegate iteration with yield from'],
    concept: `### 1. Mental Model: Assembly-Line Data Processing in O(1) Memory
When you chain generators (\`stage2(stage1(source))\`), each item travels one at a time through every stage like a factory conveyor belt—never storing intermediate lists in RAM.

### 2. Step-by-Step Mechanics
- **Pull-driven:** Nothing executes until the consumer (\`list()\`, \`for\`, \`sum()\`) asks for the next item.
- **\`yield from iterable\`:** Delegates directly to a sub-generator or nested list without writing \`for x in sub: yield x\`.

### 3. Execution Trace Walkthrough
\`extract_path(errors_only(logs))\`:
1. Consumer asks \`extract_path\` for 1 item -> asks \`errors_only\` -> pulls \`"200 /home"\` (skipped), pulls \`"500 /checkout"\` (yielded).
2. \`extract_path\` splits it and yields \`"/checkout"\`.

### 4. Best Practices & Pitfalls
- **Ideal for multi-stage ETL** and log filtering over large datasets.`,
    syntax: `\`\`\`python
def flatten(nested):
    for sub in nested:
        yield from sub
\`\`\``,
    realWorldExample: 'Streaming server access logs to filter 500 errors and extract URLs.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Flattening Paginated Batches',
        scenario: 'Streaming individual records out of page chunks with yield from.',
        code: `def stream_records(pages):\n    for page in pages:\n        yield from page\nprint(list(stream_records([[1, 2], [3, 4]])))`,
        output: '[1, 2, 3, 4]',
      },
      {
        title: 'Real-Time Example 2: 2-Stage Log Filter',
        scenario: 'Filtering ERROR lines and stripping prefixes lazily.',
        code: `lines = ["INFO ok", "ERROR disk full", "ERROR timeout"]\nerrs = (l.replace("ERROR ", "") for l in lines if l.startswith("ERROR"))\nprint(list(errs))`,
        output: "['disk full', 'timeout']",
      },
    ],
    runnableCode: `logs = ["200 /home", "500 /checkout", "200 /docs", "500 /pay"]\n\ndef errors_only(lines):\n    for line in lines:\n        if line.startswith("500"):\n            yield line\n\ndef extract_path(lines):\n    for line in lines:\n        yield line.split()[1]\n\npipeline = extract_path(errors_only(logs))\nprint("Failed routes:", list(pipeline))\n`,
    expectedOutput: "Failed routes: ['/checkout', '/pay']",
    commonMistakes: ['Attempting to index a generator with gen[0] raises TypeError.'],
    exercise: { prompt: 'Use yield from to flatten [[1, 2], [3, 4]] and print list(result).', starterCode: 'def flat(lists):\n    for sub in lists:\n        yield from sub\nprint(list(flat([[1, 2], [3, 4]])))\n', hint: 'yield from sub' },
    relatedLessonIds: ['py-dec-params-078'],
  },
  {
    id: 'py-dec-params-078',
    title: 'Parameterized Decorators & functools.wraps',
    topic: 'Decorators',
    estimatedMinutes: 16,
    description: 'Write configurable decorators like @retry(times=3) while preserving function metadata.',
    objectives: ['Preserve __name__ and __doc__ with @wraps(fn)', 'Build decorator factories taking arguments'],
    concept: `### 1. Mental Model: Configurable Decorators That Preserve Identity
To pass arguments to a decorator (like \`@repeat(3)\` or \`@retry(times=3)\`), wrap the decorator in an outer factory function. Always apply \`@functools.wraps(fn)\` so the decorated function keeps its real \`__name__\` and \`__doc__\`.

### 2. Step-by-Step Mechanics
- **3 nested levels:** \`factory(config) -> decorator(fn) -> wrapper(*args, **kwargs)\`.
- **\`@wraps(fn)\`:** Copies \`__name__\`, \`__doc__\`, and \`__annotations__\` onto \`wrapper\`.

### 3. Execution Trace Walkthrough
1. \`@repeat(3)\` calls \`repeat(3)\` -> returns \`decorator\`.
2. \`decorator(ping)\` returns \`wrapper\` (decorated with \`@wraps(ping)\`).
3. \`ping.__name__\` is still \`"ping"\`, and \`ping("api")\` returns 3 results.

### 4. Best Practices & Pitfalls
- **Never omit \`@wraps(fn)\`**—without it, stack traces and docs show every function as \`"wrapper"\`.`,
    syntax: `\`\`\`python
from functools import wraps
def retry(times=3):
    def dec(fn):
        @wraps(fn)
        def wrapper(*a, **k): ...
        return wrapper
    return dec
\`\`\``,
    realWorldExample: 'Retrying flaky network calls or enforcing role-based permissions.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Configurable Retry Decorator',
        scenario: 'Retrying a flaky operation up to N times.',
        code: `from functools import wraps\ndef retry(times=2):\n    def dec(fn):\n        @wraps(fn)\n        def w(*a, **k):\n            for i in range(times):\n                try: return fn(*a, **k)\n                except Exception:\n                    if i == times - 1: raise\n        return w\n    return dec\n@retry(times=3)\ndef ok(): return "connected"\nprint(ok(), "| name:", ok.__name__)`,
        output: 'connected | name: ok',
      },
      {
        title: 'Real-Time Example 2: Prefix Tagging Decorator',
        scenario: 'Prepending a configurable log prefix to returned strings.',
        code: `from functools import wraps\ndef tag(prefix):\n    def dec(fn):\n        @wraps(fn)\n        def w(*a, **k): return f"[{prefix}] {fn(*a, **k)}"\n        return w\n    return dec\n@tag("AUTH")\ndef msg(): return "User signed in"\nprint(msg())`,
        output: '[AUTH] User signed in',
      },
    ],
    runnableCode: `from functools import wraps\n\ndef repeat(times):\n    def decorator(fn):\n        @wraps(fn)\n        def wrapper(*args, **kwargs):\n            return [fn(*args, **kwargs) for _ in range(times)]\n        return wrapper\n    return decorator\n\n@repeat(3)\ndef ping(host):\n    return f"pong:{host}"\n\nprint(ping.__name__, "->", ping("api"))\n`,
    expectedOutput: "ping -> ['pong:api', 'pong:api', 'pong:api']",
    commonMistakes: ['Omitting @wraps(fn) renames every decorated function to "wrapper".'],
    exercise: { prompt: 'Wrap greet() with @repeat(2) and print the list.', starterCode: 'from functools import wraps\ndef repeat(n):\n    def d(fn):\n        @wraps(fn)\n        def w(*a, **k): return [fn(*a, **k) for _ in range(n)]\n        return w\n    return d\n@repeat(2)\ndef hi(): return "hi"\nprint(hi())\n', hint: 'Use @repeat(2).' },
    relatedLessonIds: ['py-iter-protocol-079'],
  },
  {
    id: 'py-iter-protocol-079',
    title: 'Custom Iterators (__iter__ & __next__)',
    topic: 'Generators',
    estimatedMinutes: 14,
    description: 'Implement the Python iterator protocol from scratch to understand how for loops work under the hood.',
    objectives: ['Implement __iter__ and __next__', 'Signal exhaustion with StopIteration'],
    concept: `### 1. Mental Model: How Python’s \`for\` Loop Works Under the Hood
Every \`for\` loop in Python is powered by two dunder methods: \`__iter__()\` (returns the iterator) and \`__next__()\` (produces the next value or raises \`StopIteration\`).

### 2. Step-by-Step Mechanics
- **\`iter(obj)\`:** Calls \`obj.__iter__()\`.
- **\`next(it)\`:** Calls \`it.__next__()\`.
- **\`StopIteration\`:** Signals cleanly to \`for\` or \`list()\` that no more items exist.

### 3. Execution Trace Walkthrough
\`list(Countdown(3))\`:
1. Calls \`__iter__()\` -> returns \`self\`.
2. Calls \`__next__()\` -> returns \`3\`, then \`2\`, then \`1\`.
3. Fourth \`__next__()\` sees \`cur <= 0\` -> raises \`StopIteration\` -> \`list()\` returns \`[3, 2, 1]\`.

### 4. Best Practices & Pitfalls
- **Prefer \`yield\` generators** for simple iterators; use a class with \`__iter__/__next__\` when you need extra methods or inspectable state.`,
    syntax: `\`\`\`python
class Countdown:
    def __iter__(self): return self
    def __next__(self): ...
\`\`\``,
    realWorldExample: 'Building a custom paginated API cursor iterator.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Bounded Step Range Iterator',
        scenario: 'Stepping through numeric IDs with explicit iterator state.',
        code: `class StepIter:\n    def __init__(self, stop): self.i, self.stop = 0, stop\n    def __iter__(self): return self\n    def __next__(self):\n        if self.i >= self.stop: raise StopIteration\n        v = self.i; self.i += 2; return v\nprint(list(StepIter(6)))`,
        output: '[0, 2, 4]',
      },
      {
        title: 'Real-Time Example 2: Manual next() with Default',
        scenario: 'Safely reading the first match from an iterator without StopIteration.',
        code: `it = iter([10, 20])\nprint(next(it, None), next(it, None), next(it, "done"))`,
        output: '10 20 done',
      },
    ],
    runnableCode: `class Countdown:\n    def __init__(self, start):\n        self.cur = start\n    def __iter__(self):\n        return self\n    def __next__(self):\n        if self.cur <= 0:\n            raise StopIteration\n        val = self.cur\n        self.cur -= 1\n        return val\n\nprint(list(Countdown(4)))\n`,
    expectedOutput: '[4, 3, 2, 1]',
    commonMistakes: ['Forgetting to raise StopIteration causes an infinite loop.'],
    exercise: { prompt: 'Run list(Countdown(3)) and print it.', starterCode: 'class Countdown:\n    def __init__(self, n): self.n = n\n    def __iter__(self): return self\n    def __next__(self):\n        if self.n <= 0: raise StopIteration\n        v = self.n; self.n -= 1; return v\nprint(list(Countdown(3)))\n', hint: 'Raise StopIteration when n <= 0.' },
    relatedLessonIds: ['py-regex-compile-080'],
  },
  {
    id: 'py-regex-compile-080',
    title: 'Compiled Regex, Lookaheads & Validation',
    topic: 'Regex',
    estimatedMinutes: 15,
    description: 'Pre-compile frequently used regex patterns and validate password strength with lookaheads.',
    objectives: ['Pre-compile patterns with re.compile()', 'Use positive lookaheads (?=...)'],
    concept: `### 1. Mental Model: Pre-Compiled Patterns & Multi-Rule Lookaheads
\`re.compile()\` parses a regex once so you can reuse it across thousands of inputs. **Positive lookaheads** \`(?=pattern)\` check that a condition exists anywhere ahead without consuming characters.

### 2. Step-by-Step Mechanics
- **Anchors \`^\` and \`$\`:** Force the *entire* string to match, not just a substring.
- **Lookaheads:** \`(?=.*[A-Z])(?=.*\\d)\` verifies both "contains uppercase" and "contains digit" regardless of order.

### 3. Execution Trace Walkthrough
Testing \`"Python123"\` against \`r"^(?=.*[A-Z])(?=.*\\d).{8,}$"\`:
1. \`(?=.*[A-Z])\` -> \`P\` found -> passes.
2. \`(?=.*\\d)\` -> \`1\` found -> passes.
3. \`.{8,}$\` -> length 9 >= 8 -> full match!

### 4. Best Practices & Pitfalls
- **Never omit \`^\` and \`$\`** on input validators, or \`"Python123!!!"\` will still match.`,
    syntax: `\`\`\`python
STRONG_PW = re.compile(r"^(?=.*[A-Z])(?=.*\\d).{8,}$")
\`\`\``,
    realWorldExample: 'Validating strong user passwords or SKU product codes.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Product SKU Validator',
        scenario: 'Checking format AAA-1234 with compiled regex.',
        code: `import re\nSKU = re.compile(r"^[A-Z]{3}-\\d{4}$")\nprint(bool(SKU.match("ELE-2048")), bool(SKU.match("ele-12")))`,
        output: 'True False',
      },
      {
        title: 'Real-Time Example 2: Username Format Rule',
        scenario: 'Enforcing 3-15 alphanumeric/underscore characters.',
        code: `import re\nUSER = re.compile(r"^[a-zA-Z0-9_]{3,15}$")\nprint(bool(USER.match("vinay_k")), bool(USER.match("a!")))`,
        output: 'True False',
      },
    ],
    runnableCode: `import re\n\nSTRONG_PW = re.compile(r"^(?=.*[A-Z])(?=.*\\d).{8,}$")\nfor pw in ["weak", "Python123", "alllower12"]:\n    print(f"{pw:<12} -> {'Strong' if STRONG_PW.match(pw) else 'Weak'}")\n`,
    expectedOutput: 'weak         -> Weak\nPython123    -> Strong\nalllower12   -> Weak',
    commonMistakes: ['Forgetting ^ and $ anchors lets invalid trailing characters match.'],
    exercise: { prompt: 'Compile a regex matching 3 uppercase letters followed by 3 digits (e.g., "ABC123").', starterCode: 'import re\nsku = re.compile(r"^[A-Z]{3}\\d{3}$")\nprint(bool(sku.match("ABC123")), bool(sku.match("ab123")))\n', hint: 'r"^[A-Z]{3}\\d{3}$"' },
    relatedLessonIds: ['py-itertools-chain-081'],
  },
  {
    id: 'py-itertools-chain-081',
    title: 'itertools.chain, product & accumulate',
    topic: 'Itertools',
    estimatedMinutes: 14,
    description: 'Compute running totals, Cartesian products, and seamless multi-list iteration.',
    objectives: ['Compute prefix sums with itertools.accumulate', 'Iterate multiple sequences with chain'],
    concept: `### 1. Mental Model: Combining Streams, Running Totals & Cartesian Grids
\`itertools.chain\`, \`accumulate\`, and \`product\` replace nested loops and \`list_a + list_b\` copies with fast, zero-copy lazy iterators.

### 2. Step-by-Step Mechanics
- **\`chain(a, b)\`:** Iterates \`a\` then \`b\` without allocating a combined list.
- **\`accumulate(nums)\`:** Yields running prefix sums (or custom binary reductions).
- **\`product(a, b)\`:** Yields all \`(x, y)\` pairs cleanly, replacing nested \`for\` loops.

### 3. Execution Trace Walkthrough
\`accumulate([1200, 1500, 1800])\`:
1. Yields \`1200\`.
2. \`1200 + 1500\` -> yields \`2700\`.
3. \`2700 + 1800\` -> yields \`4500\`.

### 4. Best Practices & Pitfalls
- **Iterate \`product()\` lazily** on large inputs instead of wrapping it in \`list()\`.`,
    syntax: `\`\`\`python
from itertools import accumulate, product
list(accumulate([10, 20, 30]))
\`\`\``,
    realWorldExample: 'Computing cumulative monthly revenue or generating size/color product variants.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Iterating Multiple Queues Without Copying',
        scenario: 'Processing high-priority and normal queues sequentially via chain().',
        code: `from itertools import chain\nhigh = ["p1-alert"]\nnormal = ["email-1", "email-2"]\nprint(list(chain(high, normal)))`,
        output: "['p1-alert', 'email-1', 'email-2']",
      },
      {
        title: 'Real-Time Example 2: Running Balance Ledger',
        scenario: 'Computing running account balance from signed transactions.',
        code: `from itertools import accumulate\ntxns = [100, -25, -15, 50]\nprint("Balances:", list(accumulate(txns)))`,
        output: 'Balances: [100, 75, 60, 110]',
      },
    ],
    runnableCode: `from itertools import accumulate, product\n\nmonthly = [1200, 1500, 1800, 2100]\nprint("Cumulative revenue:", list(accumulate(monthly)))\n\nsizes = ["S", "M"]\ncolors = ["Black", "Indigo"]\nprint("SKUs:", [f"{s}-{c}" for s, c in product(sizes, colors)])\n`,
    expectedOutput: "Cumulative revenue: [1200, 2700, 4500, 6600]\nSKUs: ['S-Black', 'S-Indigo', 'M-Black', 'M-Indigo']",
    commonMistakes: ['Materializing product() over huge lists can exhaust memory—iterate lazily instead.'],
    exercise: { prompt: 'Use accumulate to compute running sums of [5, 10, 15].', starterCode: 'from itertools import accumulate\nprint(list(accumulate([5, 10, 15])))\n', hint: 'list(accumulate([5, 10, 15]))' },
    relatedLessonIds: ['py-context-suppress-082'],
  },
  {
    id: 'py-context-suppress-082',
    title: 'contextlib.suppress & Multiple Context Managers',
    topic: 'Context Managers',
    estimatedMinutes: 12,
    description: 'Write concise, readable cleanup blocks using contextlib.suppress and nested with statements.',
    objectives: ['Ignore specific expected errors cleanly with suppress()', 'Combine multiple resources in one with'],
    concept: `### 1. Mental Model: Expressive No-Op Error Handling
Writing \`try: del cache[k] except KeyError: pass\` is noisy. \`contextlib.suppress(KeyError)\` expresses the exact intent ("ignore \`KeyError\` here if it happens") in one readable line.

### 2. Step-by-Step Mechanics
- **Targeted only:** Only the exact exception class(es) passed to \`suppress()\` are ignored; all other errors propagate normally.
- **Multi-context \`with\`:** Combine multiple context managers cleanly inside \`with (a as x, b as y):\`.

### 3. Execution Trace Walkthrough
1. Enters \`with suppress(KeyError):\`.
2. \`del cache["missing_session"]\` raises \`KeyError\`.
3. \`suppress.__exit__\` sees \`KeyError\` matches -> returns \`True\` (swallows it) and execution continues cleanly.

### 4. Best Practices & Pitfalls
- **Never write \`suppress(Exception)\`**—only suppress specific, expected, harmless errors.`,
    syntax: `\`\`\`python
from contextlib import suppress
with suppress(KeyError):
    del cache[key]
\`\`\``,
    realWorldExample: 'Safely evicting an optional key from a cache or removing a temporary entry.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Idempotent Cache Eviction',
        scenario: 'Deleting a key if present without checking membership first.',
        code: `from contextlib import suppress\ncache = {"a": 1}\nwith suppress(KeyError): del cache["missing"]\nprint("Done:", cache)`,
        output: "Done: {'a': 1}",
      },
      {
        title: 'Real-Time Example 2: Combined Stream Buffers',
        scenario: 'Managing two StringIO buffers in a single parenthesized with statement.',
        code: `import io\nwith io.StringIO("a") as b1, io.StringIO("b") as b2:\n    print(b1.read() + b2.read())`,
        output: 'ab',
      },
    ],
    runnableCode: `from contextlib import suppress\n\ncache = {"session_1": "active"}\nwith suppress(KeyError):\n    del cache["missing_session"]\nprint("Cache safely intact:", cache)\n`,
    expectedOutput: "Cache safely intact: {'session_1': 'active'}",
    commonMistakes: ['Never suppress broad Exception—only suppress specific expected error types.'],
    exercise: { prompt: 'Use suppress(ValueError) around int("bad") and print "Continued".', starterCode: 'from contextlib import suppress\nwith suppress(ValueError):\n    int("bad")\nprint("Continued")\n', hint: 'with suppress(ValueError):' },
    relatedLessonIds: ['py-logging-018'],
  },
];
