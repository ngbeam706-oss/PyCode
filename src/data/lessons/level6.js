import { LEVEL6_EXTRA } from './level6_extra.js';

export const LESSONS = [
  {
    id: 'py-logging-018',
    title: 'Structured Logging',
    topic: 'Logging',
    estimatedMinutes: 12,
    description: 'Use Python’s logging module instead of print() for production diagnostics.',
    objectives: ['Configure log levels (INFO, WARNING, ERROR)', 'Format log messages'],
    concept: `### 1. Mental Model: Production Diagnostics With Severity & Filtering
\`print()\` writes everything unconditionally with no severity or module context. Python’s \`logging\` module lets you tag messages (\`INFO\`, \`WARNING\`, \`ERROR\`), format timestamps, and filter out noise in production without editing code.

### 2. Step-by-Step Mechanics
- **5 standard levels:** \`DEBUG < INFO < WARNING < ERROR < CRITICAL\`.
- **Threshold filtering:** Setting \`level=logging.WARNING\` suppresses \`DEBUG\` and \`INFO\`.
- **\`basicConfig(force=True)\`:** Configures formatting and root level cleanly.

### 3. Execution Trace Walkthrough
1. \`basicConfig(level=logging.INFO, format="%(levelname)s: %(message)s")\`.
2. \`logging.info("Service started")\` -> \`INFO >= INFO\` -> prints \`INFO: Service started\`.
3. \`logging.debug("...")\` -> \`DEBUG < INFO\` -> suppressed.

### 4. Best Practices & Pitfalls
- **Never log secrets** (passwords, API keys, tokens) in info or error logs.`,
    syntax: `\`\`\`python
import logging
logging.basicConfig(level=logging.INFO)
\`\`\``,
    realWorldExample: 'Monitoring production services and debugging batch jobs.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Filtering Debug Noise in Prod',
        scenario: 'Setting log level to WARNING so only warnings and errors emit.',
        code: `import logging\nlogging.basicConfig(level=logging.WARNING, format="%(levelname)s: %(message)s", force=True)\nlogging.info("Routine ping")  # hidden\nlogging.warning("High memory usage")`,
        output: 'WARNING: High memory usage',
      },
      {
        title: 'Real-Time Example 2: Logging Exception Tracebacks',
        scenario: 'Using logging.exception() inside an except block.',
        code: `import logging\nlogging.basicConfig(level=logging.ERROR, format="%(levelname)s: %(message)s", force=True)\ntry: int("bad")\nexcept ValueError: logging.error("Failed to parse user age")`,
        output: 'ERROR: Failed to parse user age',
      },
    ],
    runnableCode: `import logging\nlogging.basicConfig(level=logging.INFO, format="%(levelname)s: %(message)s", force=True)\nlogging.info("Service started")\nlogging.warning("Cache miss")\n`,
    expectedOutput: 'INFO: Service started\nWARNING: Cache miss',
    commonMistakes: ['Using print() for errors instead of logging.error() makes filtering hard in real apps.'],
    exercise: {
      prompt: 'Log an ERROR message using logging.error("Disk full").',
      starterCode: 'import logging\nlogging.basicConfig(level=logging.INFO, format="%(levelname)s: %(message)s", force=True)\nlogging.error("Disk full")\n',
      hint: 'Call logging.error(...).',
    },
    relatedLessonIds: ['py-testing-019'],
  },
  {
    id: 'py-testing-019',
    title: 'Writing Unit Tests with unittest',
    topic: 'Testing',
    estimatedMinutes: 15,
    description: 'Verify function behavior automatically with Python’s built-in unittest.',
    objectives: ['Write TestCase subclasses', 'Use assertEqual and assertTrue'],
    concept: `### 1. Mental Model: Automated Regression Safety Net
Manual testing breaks as soon as a codebase grows. Unit tests automatically verify that each function produces exact expected outputs—catching regressions in milliseconds.

### 2. Step-by-Step Mechanics
- **\`unittest.TestCase\`:** Group related tests as methods starting with \`test_\`.
- **Assertions:** \`assertEqual(actual, expected)\`, \`assertTrue(cond)\`, \`assertIn(item, seq)\`, \`assertRaises(Err)\`.
- **Isolation:** Each \`test_*\` method should be independent so test order never matters.

### 3. Execution Trace Walkthrough
1. \`TestAdd.test_positive\` calls \`add(2, 3)\` -> \`5\`.
2. \`self.assertEqual(5, 5)\` passes and reports \`test_positive ... ok\`.

### 4. Best Practices & Pitfalls
- **Test method names must start with \`test_\`** or the test runner will silently skip them.`,
    syntax: `\`\`\`python
import unittest
class TestMath(unittest.TestCase):
    def test_add(self):
        self.assertEqual(1 + 1, 2)
\`\`\``,
    realWorldExample: 'CI/CD pipelines validating every pull request.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Testing a Discount Function',
        scenario: 'Verifying regular and 0% discount cases.',
        code: `import unittest\ndef discount(p, pct): return round(p * (1 - pct/100), 2)\nclass T(unittest.TestCase):\n    def test_ten_pct(self): self.assertEqual(discount(100, 10), 90.0)\nunittest.TextTestRunner(verbosity=2).run(unittest.defaultTestLoader.loadTestsFromTestCase(T))`,
        output: 'test_ten_pct ... ok',
      },
      {
        title: 'Real-Time Example 2: Testing Email Domain Helper',
        scenario: 'Using assertIn / assertEqual to verify domain extraction.',
        code: `import unittest\ndef domain(e): return e.split("@")[1].lower()\nclass T(unittest.TestCase):\n    def test_domain(self): self.assertEqual(domain("A@Py.ORG"), "py.org")\nunittest.TextTestRunner(verbosity=2).run(unittest.defaultTestLoader.loadTestsFromTestCase(T))`,
        output: 'test_domain ... ok',
      },
    ],
    runnableCode: `import unittest\n\ndef add(a, b):\n    return a + b\n\nclass TestAdd(unittest.TestCase):\n    def test_positive(self):\n        self.assertEqual(add(2, 3), 5)\n\nsuite = unittest.defaultTestLoader.loadTestsFromTestCase(TestAdd)\nunittest.TextTestRunner(verbosity=2).run(suite)\n`,
    expectedOutput: 'test_positive ... ok',
    commonMistakes: ['Test method names must start with test_ to be discovered automatically.'],
    exercise: {
      prompt: 'Add a test_negative method to TestAdd checking add(-2, -3) == -5.',
      starterCode: 'import unittest\ndef add(a, b): return a + b\nclass TestAdd(unittest.TestCase):\n    def test_negative(self):\n        self.assertEqual(add(-2, -3), -5)\n\nunittest.TextTestRunner(verbosity=2).run(unittest.defaultTestLoader.loadTestsFromTestCase(TestAdd))\n',
      hint: 'Use self.assertEqual(add(-2, -3), -5).',
    },
    relatedLessonIds: ['py-type-hints-031'],
  },
  {
    id: 'py-type-hints-031',
    title: 'Type Hints & Clean Interfaces',
    topic: 'Code Quality',
    estimatedMinutes: 13,
    description: 'Document function inputs and outputs clearly using Python type annotations.',
    objectives: [
      'Annotate parameters and return types',
      'Use list[str], dict[str, int], and Optional / | None',
    ],
    concept: `### 1. Mental Model: Self-Documenting Contracts for Humans & Tools
Type hints (\`name: str -> bool\`) declare what types a function expects and returns. Python ignores them at runtime, while IDEs and static checkers (mypy, Pyright) use them to catch type bugs before code ever runs.

### 2. Step-by-Step Mechanics
- **Modern built-in generics (Python 3.9+):** Write \`list[float]\`, \`dict[str, int]\`, \`tuple[int, str]\`.
- **Union / Optional (Python 3.10+):** Write \`str | None\` for values that may be \`None\`.
- **Runtime metadata:** Stored in \`fn.__annotations__\`.

### 3. Execution Trace Walkthrough
\`def apply_discount(prices: list[float], discount_pct: float) -> list[float]:\`:
1. IDE knows \`prices\` is a list of floats and \`apply_discount\` returns a list of floats.
2. At runtime, Python executes the body at full speed with zero type-check overhead.

### 4. Best Practices & Pitfalls
- **Remember hints don’t validate untrusted input:** Validate external JSON/user data explicitly at runtime.`,
    syntax: `\`\`\`python
def format_price(amount: float, currency: str = "USD") -> str:
    return f"{currency} {amount:.2f}"
\`\`\``,
    realWorldExample: 'Defining clear service boundaries in production Python APIs and libraries.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Optional Lookup Signature',
        scenario: 'Using str | None to show a user lookup may return None.',
        code: `def find_email(users: dict[int, str], uid: int) -> str | None:\n    return users.get(uid)\nprint(find_email({1: "ada@py.org"}, 1), find_email({}, 2))`,
        output: 'ada@py.org None',
      },
      {
        title: 'Real-Time Example 2: Inspecting __annotations__',
        scenario: 'Viewing runtime type metadata attached to a function.',
        code: `def area(w: float, h: float) -> float:\n    return w * h\nprint(area.__annotations__)`,
        output: "{'w': <class 'float'>, 'h': <class 'float'>, 'return': <class 'float'>}",
      },
    ],
    runnableCode: `def apply_discount(prices: list[float], discount_pct: float) -> list[float]:\n    factor = 1.0 - (discount_pct / 100.0)\n    return [round(p * factor, 2) for p in prices]\n\nprint(apply_discount([100.0, 45.5, 19.99], 15))\n`,
    expectedOutput: '[85.0, 38.68, 16.99]',
    commonMistakes: [
      'Expecting Python to enforce type hints at runtime—annotations are metadata unless checked by a tool or validator.',
    ],
    exercise: {
      prompt: 'Add type hints to def full_name(first, last) returning a str.',
      starterCode: 'def full_name(first: str, last: str) -> str:\n    return f"{first} {last}"\n\nprint(full_name("Ada", "Lovelace"))\n',
      hint: 'Use : str for parameters and -> str for return type.',
    },
    relatedLessonIds: ['py-enums-046'],
  },
  ...LEVEL6_EXTRA,
];
