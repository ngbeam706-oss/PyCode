export const LEVEL6_EXTRA = [
  {
    id: 'py-enums-046',
    title: 'Readable Constants with enum.Enum',
    topic: 'Code Quality',
    estimatedMinutes: 12,
    description: 'Replace magic strings and numbers with type-safe Enum members.',
    objectives: [
      'Define Enum and IntEnum classes',
      'Compare and iterate over enum members',
    ],
    concept: `### 1. Mental Model: Eliminating Magic Strings With Type-Safe States
Raw strings like \`"shipped"\` vs \`"SHIPPED"\` invite silent typo bugs. \`enum.Enum\` groups valid states into one inspectable class so invalid states are impossible to misspell.

### 2. Step-by-Step Mechanics
- **Members:** Each member has \`.name\` (\`"SHIPPED"\`) and \`.value\` (\`"shipped"\`).
- **Identity:** Compare \`status is OrderStatus.SHIPPED\` or \`==\`.
- **\`IntEnum\`:** Subclasses \`int\` when numeric ordering (\`HIGH > LOW\`) is needed.

### 3. Execution Trace Walkthrough
1. \`status = OrderStatus.SHIPPED\`
2. \`status.name\` -> \`"SHIPPED"\`, \`status.value\` -> \`"shipped"\`.
3. \`[s.value for s in OrderStatus]\` lists all valid states automatically.

### 4. Best Practices & Pitfalls
- **Don’t compare \`Enum\` directly to a raw string** (\`OrderStatus.SHIPPED == "shipped"\` is \`False\` unless using \`StrEnum\` or \`.value\`).`,
    syntax: `\`\`\`python
from enum import Enum
class Status(Enum):
    PENDING = "pending"
    PAID = "paid"
\`\`\``,
    realWorldExample: 'Modeling order statuses, HTTP job states, and feature flags.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Job Queue State Machine',
        scenario: 'Tracking background job status with Enum members.',
        code: `from enum import Enum\nclass JobState(Enum):\n    QUEUED = "queued"; RUNNING = "running"; DONE = "done"\nstate = JobState.RUNNING\nprint(state.name, state == JobState.RUNNING)`,
        output: 'RUNNING True',
      },
      {
        title: 'Real-Time Example 2: Priority Levels with IntEnum',
        scenario: 'Comparing numeric severity levels cleanly.',
        code: `from enum import IntEnum\nclass Severity(IntEnum):\n    LOW = 1; HIGH = 3\nprint("Urgent?", Severity.HIGH > Severity.LOW)`,
        output: 'Urgent? True',
      },
    ],
    runnableCode: `from enum import Enum\n\nclass OrderStatus(Enum):\n    PENDING = "pending"\n    SHIPPED = "shipped"\n    DELIVERED = "delivered"\n\nstatus = OrderStatus.SHIPPED\nprint("Name:", status.name, "| Value:", status.value)\nprint("All states:", [s.value for s in OrderStatus])\n`,
    expectedOutput: "Name: SHIPPED | Value: shipped\nAll states: ['pending', 'shipped', 'delivered']",
    commonMistakes: ['Comparing an Enum member directly with a raw string returns False unless you use StrEnum or .value.'],
    exercise: {
      prompt: 'Create an Enum Priority with LOW = 1, MEDIUM = 2, HIGH = 3 and print Priority.HIGH.value.',
      starterCode: 'from enum import Enum\nclass Priority(Enum):\n    LOW = 1\n    MEDIUM = 2\n    HIGH = 3\nprint(Priority.HIGH.value)\n',
      hint: 'Access .value on Priority.HIGH.',
    },
    relatedLessonIds: ['py-unittest-mock-047'],
  },
  {
    id: 'py-unittest-mock-047',
    title: 'Testing Edge Cases & Exceptions',
    topic: 'Testing',
    estimatedMinutes: 15,
    description: 'Verify boundary inputs and assert that invalid inputs raise expected exceptions.',
    objectives: [
      'Use self.assertRaises() in unittest',
      'Test empty inputs, negatives, and boundary values',
    ],
    concept: `### 1. Mental Model: Testing Failure Paths as Rigorously as Happy Paths
Code that handles valid inputs is only half tested—production bugs happen on empty lists, out-of-range numbers, and invalid strings. \`self.assertRaises()\` verifies that bad inputs fail with the exact expected exception.

### 2. Step-by-Step Mechanics
- **Context manager:** \`with self.assertRaises(ValueError): parse_port("70000")\` passes *only* if \`ValueError\` is raised inside the \`with\` block.
- **Boundary cases:** Always test empty inputs (\`""\`, \`[]\`), \`0\`, negatives, and min/max limits.

### 3. Execution Trace Walkthrough
1. \`test_out_of_range\` enters \`with self.assertRaises(ValueError):\`.
2. \`parse_port("70000")\` raises \`ValueError("Port out of range")\`.
3. \`assertRaises\` catches it and marks the test \`ok\`.

### 4. Best Practices & Pitfalls
- **Keep the \`with\` block tight:** Put only the single failing call inside \`assertRaises\`, not setup code.`,
    syntax: `\`\`\`python
with self.assertRaises(ValueError):
    parse_port(-1)
\`\`\``,
    realWorldExample: 'Testing configuration validators and financial rounding edge cases.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Testing Negative Price Rejection',
        scenario: 'Verifying calc_total(-5) raises ValueError.',
        code: `import unittest\ndef calc_total(p):\n    if p < 0: raise ValueError("Negative")\n    return p\nclass T(unittest.TestCase):\n    def test_neg(self):\n        with self.assertRaises(ValueError): calc_total(-5)\nunittest.TextTestRunner(verbosity=2).run(unittest.defaultTestLoader.loadTestsFromTestCase(T))`,
        output: 'test_neg ... ok',
      },
      {
        title: 'Real-Time Example 2: Testing Empty Input Boundary',
        scenario: 'Confirming average([]) returns 0 instead of ZeroDivisionError.',
        code: `import unittest\ndef avg(xs): return sum(xs)/len(xs) if xs else 0\nclass T(unittest.TestCase):\n    def test_empty(self): self.assertEqual(avg([]), 0)\nunittest.TextTestRunner(verbosity=2).run(unittest.defaultTestLoader.loadTestsFromTestCase(T))`,
        output: 'test_empty ... ok',
      },
    ],
    runnableCode: `import unittest\n\ndef parse_port(val):\n    port = int(val)\n    if not (1 <= port <= 65535):\n        raise ValueError("Port out of range")\n    return port\n\nclass TestPort(unittest.TestCase):\n    def test_valid(self):\n        self.assertEqual(parse_port("8080"), 8080)\n    def test_out_of_range(self):\n        with self.assertRaises(ValueError):\n            parse_port("70000")\n\nunittest.TextTestRunner(verbosity=2).run(unittest.defaultTestLoader.loadTestsFromTestCase(TestPort))\n`,
    expectedOutput: 'test_out_of_range ... ok\ntest_valid ... ok',
    commonMistakes: ['Calling the function directly inside assertRaises without a with block or callable.'],
    exercise: {
      prompt: 'Add a test checking parse_port("0") raises ValueError.',
      starterCode: 'import unittest\ndef parse_port(v):\n    p = int(v)\n    if not (1 <= p <= 65535): raise ValueError("Bad")\n    return p\nclass T(unittest.TestCase):\n    def test_zero(self):\n        with self.assertRaises(ValueError): parse_port("0")\nunittest.TextTestRunner(verbosity=2).run(unittest.defaultTestLoader.loadTestsFromTestCase(T))\n',
      hint: 'Use with self.assertRaises(ValueError):.',
    },
    relatedLessonIds: ['py-assert-defensive-083'],
  },
  {
    id: 'py-assert-defensive-083',
    title: 'Assertions, Invariants & Defensive Programming',
    topic: 'Code Quality',
    estimatedMinutes: 12,
    description: 'Use assertions for internal invariants and explicit ValueError checks for user inputs.',
    objectives: ['Know when to use assert vs. raise', 'Guard function preconditions cleanly'],
    concept: `### 1. Mental Model: External Validation (raise) vs. Internal Invariants (assert)
**Defensive programming** separates untrusted external inputs from internal logic guarantees. Validate user/API inputs with explicit \`if ... raise ValueError\`, and check internal impossible-to-violate invariants with \`assert\`.

### 2. Step-by-Step Mechanics
- **\`raise ValueError(...)\`:** Always active in production, even if Python runs with \`-O\` (optimize flag).
- **\`assert condition, msg\`:** Raises \`AssertionError\` during development/testing, but can be stripped by \`python -O\`.

### 3. Execution Trace Walkthrough
\`calc_discount(120.0, 25)\`:
1. Checks \`0 <= 25 <= 100\` -> valid.
2. Computes \`final = 90.0\`.
3. \`assert final >= 0\` passes -> returns \`90.0\`.

### 4. Best Practices & Pitfalls
- **Never use \`assert\` for auth or user input validation** because \`python -O\` disables assertions.`,
    syntax: `\`\`\`python
if rate < 0:
    raise ValueError("rate must be non-negative")
\`\`\``,
    realWorldExample: 'Validating billing inputs at API boundaries while asserting internal algorithm invariants.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Billing Percentage Guard',
        scenario: 'Rejecting out-of-range discounts with ValueError.',
        code: `def apply_pct(price, pct):\n    if not (0 <= pct <= 100): raise ValueError("Invalid %")\n    return round(price * (1 - pct/100), 2)\nprint(apply_pct(80, 25))`,
        output: '60.0',
      },
      {
        title: 'Real-Time Example 2: Internal Sorted Invariant',
        scenario: 'Asserting a helper receives sorted input during testing.',
        code: `def median_sorted(xs):\n    assert xs == sorted(xs), "Input must be sorted"\n    return xs[len(xs)//2]\nprint(median_sorted([10, 20, 30]))`,
        output: '20',
      },
    ],
    runnableCode: `def calc_discount(price: float, pct: float) -> float:\n    if not (0 <= pct <= 100):\n        raise ValueError("Discount must be 0..100")\n    final = round(price * (1 - pct / 100), 2)\n    assert final >= 0, "Final price invariant violated"\n    return final\n\nprint("Discounted:", calc_discount(120.0, 25))\n`,
    expectedOutput: 'Discounted: 90.0',
    commonMistakes: ['Using assert for security or user input validation.'],
    exercise: { prompt: 'Raise ValueError if n <= 0 in positive_only(n).', starterCode: 'def positive_only(n):\n    if n <= 0: raise ValueError("Must be > 0")\n    return n\nprint(positive_only(5))\n', hint: 'Use if n <= 0: raise ValueError(...).' },
    relatedLessonIds: ['py-typing-protocols-084'],
  },
  {
    id: 'py-typing-protocols-084',
    title: 'TypedDict, Literal & Protocol Annotations',
    topic: 'Code Quality',
    estimatedMinutes: 15,
    description: 'Describe structured JSON dicts and duck-typed interfaces using typing.',
    objectives: ['Define dict schemas with TypedDict', 'Restrict string options with Literal'],
    concept: `### 1. Mental Model: Typing JSON Dictionaries & Structural Interfaces
Plain \`dict[str, Any]\` tells tools nothing about what keys exist. \`TypedDict\` defines exact key names and value types for JSON dicts, while \`Literal\` restricts allowed string constants and \`Protocol\` enables typed duck typing.

### 2. Step-by-Step Mechanics
- **\`TypedDict\`:** Creates a schema for dictionaries without changing runtime representation (still a plain \`dict\`).
- **\`Literal["admin", "learner"]\`:** Flags invalid role strings in static type checkers.
- **\`Protocol\`:** Any class with matching methods satisfies the interface without inheriting from it.

### 3. Execution Trace Walkthrough
1. \`UserPayload\` declares \`id: int\` and \`role: Literal["admin", "learner"]\`.
2. \`format_badge({"id": 7, "role": "learner"})\` reads \`u["id"]\` and \`u["role"]\` with full IDE autocomplete.

### 4. Best Practices & Pitfalls
- **Use \`TypedDict\` for JSON payloads** and \`@dataclass\` for internal Python objects.`,
    syntax: `\`\`\`python
from typing import TypedDict, Literal
class ThemeCfg(TypedDict):
    mode: Literal["light", "dark"]
\`\`\``,
    realWorldExample: 'Typing REST API payloads and app configuration dictionaries.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Webhook Event Schema',
        scenario: 'Typing a structured event dict with TypedDict.',
        code: `from typing import TypedDict, Literal\nclass Event(TypedDict):\n    kind: Literal["signup", "purchase"]\n    uid: int\ne: Event = {"kind": "signup", "uid": 42}\nprint(e)`,
        output: "{'kind': 'signup', 'uid': 42}",
      },
      {
        title: 'Real-Time Example 2: Structural Duck Typing with Protocol',
        scenario: 'Defining a Printable interface without requiring inheritance.',
        code: `from typing import Protocol\nclass Renderable(Protocol):\n    def render(self) -> str: ...\nclass Badge:\n    def render(self) -> str: return "[PRO]"\nprint(Badge().render())`,
        output: '[PRO]',
      },
    ],
    runnableCode: `from typing import TypedDict, Literal\n\nclass UserPayload(TypedDict):\n    id: int\n    role: Literal["admin", "learner"]\n\ndef format_badge(u: UserPayload) -> str:\n    return f"#{u['id']} ({u['role']})"\n\nprint(format_badge({"id": 7, "role": "learner"}))\n`,
    expectedOutput: '#7 (learner)',
    commonMistakes: ['Remember TypedDict is still a regular Python dict at runtime.'],
    exercise: { prompt: 'Define a TypedDict Book with title: str and pages: int and print a sample dict.', starterCode: 'from typing import TypedDict\nclass Book(TypedDict):\n    title: str\n    pages: int\nb: Book = {"title": "Python", "pages": 320}\nprint(b)\n', hint: 'Subclass TypedDict.' },
    relatedLessonIds: ['py-logging-structured-085'],
  },
  {
    id: 'py-logging-structured-085',
    title: 'Custom Loggers & Contextual Log Formatting',
    topic: 'Logging',
    estimatedMinutes: 13,
    description: 'Create named module loggers with structured key=value context.',
    objectives: ['Use logging.getLogger(__name__)', 'Include module name and severity in log format'],
    concept: `### 1. Mental Model: Component-Scoped Logs for Fast Root-Cause Tracing
In multi-module apps, root \`logging.info()\` hides *where* a message came from. Creating a named logger per module (\`logging.getLogger(__name__)\`) tags every log line with its exact subsystem.

### 2. Step-by-Step Mechanics
- **Hierarchy:** \`logging.getLogger("app.payments")\` inherits handlers from \`"app"\`.
- **Lazy formatting:** \`logger.info("User %s", uid)\` skips string formatting when \`INFO\` is disabled.
- **Key=value context:** \`"Token verified user=42"\` is easy to search in log aggregators.

### 3. Execution Trace Walkthrough
1. \`auth_log = logging.getLogger("auth")\`, \`pay_log = logging.getLogger("payments")\`.
2. Outputs \`[auth] INFO: Token verified user=42\` and \`[payments] WARNING: Gateway latency=420ms\`.

### 4. Best Practices & Pitfalls
- **Pass \`__name__\`** to \`getLogger(__name__)\` in real modules so logger names match your package tree.`,
    syntax: `\`\`\`python
logger = logging.getLogger("payments")
\`\`\``,
    realWorldExample: 'Tracing which microservice component emitted a warning during checkout.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Module-Scoped Loggers',
        scenario: 'Distinguishing auth vs db logs in shared output.',
        code: `import logging\nlogging.basicConfig(level=logging.INFO, format="[%(name)s] %(message)s", force=True)\nlogging.getLogger("db").info("Pool ready size=5")`,
        output: '[db] Pool ready size=5',
      },
      {
        title: 'Real-Time Example 2: Lazy %s Formatting',
        scenario: 'Using %s placeholders so skipped debug logs cost almost nothing.',
        code: `import logging\nlogging.basicConfig(level=logging.INFO, format="%(levelname)s: %(message)s", force=True)\nlogging.getLogger("api").info("Processed %d items in %dms", 42, 18)`,
        output: 'INFO: Processed 42 items in 18ms',
      },
    ],
    runnableCode: `import logging\nlogging.basicConfig(level=logging.INFO, format="[%(name)s] %(levelname)s: %(message)s", force=True)\nauth_log = logging.getLogger("auth")\npay_log = logging.getLogger("payments")\nauth_log.info("Token verified user=42")\npay_log.warning("Gateway latency=420ms")\n`,
    expectedOutput: '[auth] INFO: Token verified user=42\n[payments] WARNING: Gateway latency=420ms',
    commonMistakes: ['Formatting strings eagerly with f-strings in debug logs instead of lazy %s placeholders.'],
    exercise: { prompt: 'Create a logger named "worker" and emit an INFO message.', starterCode: 'import logging\nlogging.basicConfig(level=logging.INFO, format="[%(name)s] %(levelname)s: %(message)s", force=True)\nlogging.getLogger("worker").info("Ready")\n', hint: 'logging.getLogger("worker").info("Ready")' },
    relatedLessonIds: ['py-unittest-param-086'],
  },
  {
    id: 'py-unittest-param-086',
    title: 'Table-Driven Tests with unittest.subTest',
    topic: 'Testing',
    estimatedMinutes: 14,
    description: 'Test dozens of input/expected pairs cleanly inside one test method using self.subTest().',
    objectives: ['Run parameterized cases with self.subTest()', 'Continue checking remaining cases if one fails'],
    concept: `### 1. Mental Model: Parameterized Test Tables Without Duplicate Methods
Copy-pasting 10 nearly identical test methods clutters test suites. Looping over a table of \`(input, expected)\` cases inside \`with self.subTest(...):\` keeps tests compact while still reporting each failure individually.

### 2. Step-by-Step Mechanics
- **Independent execution:** If row 1 fails, \`subTest\` records the failure and *continues* testing rows 2, 3, and 4.
- **Context labels:** Arguments passed to \`subTest(raw=raw)\` appear in failure reports.

### 3. Execution Trace Walkthrough
1. Loop tests \`("Hello World", "hello-world")\` inside \`subTest(raw="Hello World")\`.
2. Next iteration tests \`("  Python Lab ", "python-lab")\` independently.

### 4. Best Practices & Pitfalls
- **Always use \`self.subTest()\`** inside loops in \`unittest\` so one failure doesn’t hide later failures.`,
    syntax: `\`\`\`python
for inp, exp in cases:
    with self.subTest(inp=inp):
        self.assertEqual(fn(inp), exp)
\`\`\``,
    realWorldExample: 'Testing URL slugifiers, email validators, or tax brackets across many edge cases.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Parameterized Email Check',
        scenario: 'Testing valid and invalid emails in a compact table.',
        code: `import unittest\ndef is_email(s): return "@" in s and "." in s.split("@")[-1]\nclass T(unittest.TestCase):\n    def test_emails(self):\n        for s, ok in [("a@b.com", True), ("bad", False)]:\n            with self.subTest(s=s): self.assertEqual(is_email(s), ok)\nunittest.TextTestRunner(verbosity=2).run(unittest.defaultTestLoader.loadTestsFromTestCase(T))`,
        output: 'test_emails ... ok',
      },
      {
        title: 'Real-Time Example 2: Testing Tax Brackets',
        scenario: 'Verifying multiple income tiers in one test method.',
        code: `import unittest\ndef tax_rate(inc): return 0.1 if inc < 50000 else 0.2\nclass T(unittest.TestCase):\n    def test_tiers(self):\n        for inc, r in [(20000, 0.1), (80000, 0.2)]:\n            with self.subTest(inc=inc): self.assertEqual(tax_rate(inc), r)\nunittest.TextTestRunner(verbosity=2).run(unittest.defaultTestLoader.loadTestsFromTestCase(T))`,
        output: 'test_tiers ... ok',
      },
    ],
    runnableCode: `import unittest\n\ndef slugify(text):\n    return text.strip().lower().replace(" ", "-")\n\nclass TestSlug(unittest.TestCase):\n    def test_cases(self):\n        cases = [("Hello World", "hello-world"), ("  Python Lab ", "python-lab")]\n        for raw, expected in cases:\n            with self.subTest(raw=raw):\n                self.assertEqual(slugify(raw), expected)\n\nunittest.TextTestRunner(verbosity=2).run(unittest.defaultTestLoader.loadTestsFromTestCase(TestSlug))\n`,
    expectedOutput: 'test_cases ... ok',
    commonMistakes: ['Without subTest, the first failing loop iteration aborts the remaining test cases.'],
    exercise: { prompt: 'Add ("DSA Practice", "dsa-practice") to the subTest cases and run.', starterCode: 'import unittest\nclass T(unittest.TestCase):\n    def test_slug(self):\n        for a, b in [("DSA Practice", "dsa-practice")]:\n            with self.subTest(a=a): self.assertEqual(a.lower().replace(" ", "-"), b)\nunittest.TextTestRunner(verbosity=2).run(unittest.defaultTestLoader.loadTestsFromTestCase(T))\n', hint: 'Use self.subTest.' },
    relatedLessonIds: ['py-benchmark-timeit-087'],
  },
  {
    id: 'py-benchmark-timeit-087',
    title: 'Micro-Benchmarking with time.perf_counter',
    topic: 'Performance',
    estimatedMinutes: 13,
    description: 'Measure real execution speed differences between O(n) list lookups and O(1) set lookups.',
    objectives: ['Measure elapsed time with time.perf_counter()', 'Compare list vs. set membership speed'],
    concept: `### 1. Mental Model: Measure First, Optimize Second
Guessing which code is slow leads to wasted effort. \`time.perf_counter()\` provides sub-microsecond monotonic timing so you can measure real speedups—such as **O(1) set lookup** vs. **O(n) list scan**.

### 2. Step-by-Step Mechanics
- **Monotonic clock:** \`perf_counter()\` never jumps backward if the system clock syncs.
- **Elapsed time:** \`(time.perf_counter() - t0) * 1000\` gives milliseconds.

### 3. Execution Trace Walkthrough
1. Searches \`9999 in data_list\` 50 times -> scans up to 10,000 items each time.
2. Searches \`9999 in data_set\` 50 times -> hashes \`9999\` in O(1) -> dramatically faster!

### 4. Best Practices & Pitfalls
- **Don’t use \`time.time()\`** for benchmarks—it has lower resolution and can jump on NTP sync.`,
    syntax: `\`\`\`python
t0 = time.perf_counter()
# work
elapsed = time.perf_counter() - t0
\`\`\``,
    realWorldExample: 'Optimizing blocklist/allowlist checks in request middleware.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: String Join vs += Concatenation',
        scenario: 'Timing "".join() against repeated + concatenation.',
        code: `import time\nparts = ["a"] * 5000\nt0 = time.perf_counter()\ns = "".join(parts)\nprint(f"join took {(time.perf_counter()-t0)*1000:.3f} ms")`,
        output: 'join took ... ms',
      },
      {
        title: 'Real-Time Example 2: Set Membership Speed',
        scenario: 'Comparing O(1) set lookup for blocked IPs.',
        code: `import time\nblocked = {f"10.0.0.{i}" for i in range(1000)}\nt0 = time.perf_counter()\nprint("Found?", "10.0.0.999" in blocked, f"in {(time.perf_counter()-t0)*1e6:.1f} us")`,
        output: 'Found? True in ... us',
      },
    ],
    runnableCode: `import time\n\ndata_list = list(range(10000))\ndata_set = set(data_list)\n\nt0 = time.perf_counter()\n_ = [9999 in data_list for _ in range(50)]\nlist_ms = (time.perf_counter() - t0) * 1000\n\nt0 = time.perf_counter()\n_ = [9999 in data_set for _ in range(50)]\nset_ms = (time.perf_counter() - t0) * 1000\n\nprint(f"List lookup: {list_ms:.3f} ms | Set lookup: {set_ms:.3f} ms")\nprint("Set faster?", set_ms < list_ms)\n`,
    expectedOutput: 'Set faster? True',
    commonMistakes: ['Using time.time() instead of time.perf_counter() for short benchmarks.'],
    exercise: { prompt: 'Time sum(range(50000)) using time.perf_counter() and print the sum.', starterCode: 'import time\nt0 = time.perf_counter()\ns = sum(range(50000))\nprint("Sum:", s, f"in {(time.perf_counter()-t0)*1000:.2f}ms")\n', hint: 'Capture t0 before sum().' },
    relatedLessonIds: ['py-clean-refactor-088'],
  },
  {
    id: 'py-clean-refactor-088',
    title: 'Guard Clauses & Reducing Nesting',
    topic: 'Code Quality',
    estimatedMinutes: 12,
    description: 'Flatten deeply nested if-pyramids into clean early-return guard clauses.',
    objectives: ['Return early on invalid states', 'Keep the happy path unindented'],
    concept: `### 1. Mental Model: Flat Is Better Than Nested (Guard Clauses)
Deeply nested \`if / else\` pyramids force readers to remember 4+ conditions at once. **Guard clauses** handle invalid or edge cases at the top of the function with early \`return\`, leaving the main logic unindented.

### 2. Step-by-Step Mechanics
- **Invert & return early:** Change \`if user: if user.verified: ...\` into \`if not user: return ...\`.
- **Single flat path:** By the time execution reaches the bottom, every precondition is guaranteed true.

### 3. Execution Trace Walkthrough
\`can_publish(None)\`:
1. Hits \`if not user: return "Denied: not signed in"\` on line 2 and exits immediately.
2. Valid editor skips all 3 guards and reaches \`return "Allowed"\`.

### 4. Best Practices & Pitfalls
- **Refactor any function with 3+ levels of \`if\` nesting** using guard clauses.`,
    syntax: `\`\`\`python
if not user:
    return "Guest"
if not user.active:
    return "Inactive"
return "Welcome"
\`\`\``,
    realWorldExample: 'Cleaning up authentication middleware and form submission handlers.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Flat Checkout Validator',
        scenario: 'Checking cart emptiness and stock before charging.',
        code: `def process_order(cart, in_stock):\n    if not cart: return "Empty cart"\n    if not in_stock: return "Out of stock"\n    return "Order placed"\nprint(process_order([], True), "|", process_order(["Book"], True))`,
        output: 'Empty cart | Order placed',
      },
      {
        title: 'Real-Time Example 2: Early Return in Parser',
        scenario: 'Skipping null payloads immediately.',
        code: `def extract_name(payload):\n    if not payload or "user" not in payload: return "Anonymous"\n    return payload["user"].get("name", "Anonymous")\nprint(extract_name(None), extract_name({"user": {"name": "Ada"}}))`,
        output: 'Anonymous Ada',
      },
    ],
    runnableCode: `def can_publish(user):\n    if not user:\n        return "Denied: not signed in"\n    if not user.get("verified"):\n        return "Denied: verify email first"\n    if user.get("role") not in {"editor", "admin"}:\n        return "Denied: insufficient role"\n    return "Allowed"\n\nprint(can_publish(None))\nprint(can_publish({"verified": True, "role": "editor"}))\n`,
    expectedOutput: 'Denied: not signed in\nAllowed',
    commonMistakes: ['Nesting 4+ levels of if/else makes logic hard to trace and test.'],
    exercise: { prompt: 'Write safe_ratio(a, b) with a guard clause returning 0 if b == 0.', starterCode: 'def safe_ratio(a, b):\n    if b == 0: return 0\n    return a / b\nprint(safe_ratio(10, 2), safe_ratio(10, 0))\n', hint: 'Check if b == 0 first.' },
    relatedLessonIds: ['py-json-020'],
  },
];
