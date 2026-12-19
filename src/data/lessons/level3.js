import { LEVEL3_EXTRA } from './level3_extra.js';

export const LESSONS = [
  {
    id: 'py-functions-009',
    title: 'Defining & Calling Functions',
    topic: 'Functions',
    estimatedMinutes: 12,
    description: 'Write reusable blocks of code with def and return.',
    objectives: ['Define functions with parameters', 'Return values vs. printing'],
    concept: `### 1. Mental Model: Reusable Logic Contracts
A function is a named, reusable unit of computation: it accepts inputs (parameters), performs work, and hands back a result via \`return\`.

### 2. Step-by-Step Mechanics
- **\`def\` vs. call:** \`def calculate_area(w, h):\` defines the function; \`calculate_area(5, 4)\` executes it.
- **\`return\` vs. \`print\`:** \`print()\` only displays text on screen; \`return\` passes data back to the caller so it can be stored, tested, or composed.
- **Implicit \`None\`:** If execution reaches the end of a function without hitting \`return\`, Python returns \`None\`.

### 3. Execution Trace Walkthrough
1. \`area = calculate_area(5, 4)\` binds \`width=5, height=4\`.
2. Evaluates \`5 * 4 -> 20\`, returns \`20\`.
3. \`area\` is now \`20\`.

### 4. Best Practices & Pitfalls
- **Keep functions focused:** One clear responsibility per function makes unit testing effortless.`,
    syntax: `\`\`\`python
def add(a, b):
    return a + b
\`\`\``,
    realWorldExample: 'Breaking down business logic into small, testable units.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Tax & Discount Calculator',
        scenario: 'Separating pure pricing logic from display formatting.',
        code: `def final_price(price, tax_rate=0.08):\n    return round(price * (1 + tax_rate), 2)\n\nprint("Total:", final_price(50.0))`,
        output: 'Total: 54.0',
      },
      {
        title: 'Real-Time Example 2: Password Length Guard',
        scenario: 'Returning a boolean validation result for reuse across forms.',
        code: `def is_valid_length(pw, min_len=8):\n    return len(pw) >= min_len\n\nprint(is_valid_length("abc"), is_valid_length("python123"))`,
        output: 'False True',
      },
    ],
    runnableCode: `def calculate_area(width, height):\n    return width * height\n\narea = calculate_area(5, 4)\nprint("Area:", area)\n`,
    expectedOutput: 'Area: 20',
    commonMistakes: ['Forgetting return causes a function to return None implicitly.'],
    exercise: {
      prompt: 'Write a function square(n) that returns n * n and print square(7).',
      starterCode: 'def square(n):\n    return n * n\n\nprint(square(7))\n',
      hint: 'Multiply n by n and return it.',
    },
    relatedLessonIds: ['py-scope-010'],
  },
  {
    id: 'py-scope-010',
    title: 'Arguments, *args, **kwargs & Scope',
    topic: 'Scope',
    estimatedMinutes: 14,
    description: 'Master default arguments, *args, **kwargs, and local vs. global scope.',
    objectives: ['Use default parameter values', 'Understand LEGB scope resolution'],
    concept: `### 1. Mental Model: How Python Resolves Variable Names (LEGB)
Every variable lives in a scope. When Python sees a name inside a function, it searches in **LEGB** order: **L**ocal -> **E**nclosing -> **G**lobal -> **B**uilt-in.

### 2. Step-by-Step Mechanics
- **Local isolation:** Variables assigned inside a function are local and vanish when the function returns.
- **Default parameters:** Evaluated **once** at function definition time (\`def\`), not on every call.
- **Mutable default trap:** \`def add(x, items=[]):\` reuses the *same* list across all calls! Always default to \`None\` and create \`[]\` inside.

### 3. Execution Trace Walkthrough
Calling \`power(5)\` on \`def power(base, exp=2):\`:
1. \`base\` binds to \`5\`; \`exp\` falls back to default \`2\`.
2. Returns \`5 ** 2 = 25\`.

### 4. Best Practices & Pitfalls
- **Never mutate globals** inside helpers—pass inputs as parameters and return new outputs.`,
    syntax: `\`\`\`python
def greet(name="Guest"):
    return f"Hi, {name}"
\`\`\``,
    realWorldExample: 'Designing flexible APIs with sensible defaults.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Safe Default List Pattern',
        scenario: 'Using None as default so each call gets a fresh list.',
        code: `def add_tag(tag, tags=None):\n    if tags is None:\n        tags = []\n    tags.append(tag)\n    return tags\n\nprint(add_tag("py"), add_tag("web"))`,
        output: "['py'] ['web']",
      },
      {
        title: 'Real-Time Example 2: Paginated Query Defaults',
        scenario: 'Providing default page and limit parameters for API callers.',
        code: `def fetch_users(page=1, limit=20):\n    return f"Fetching page {page} (limit={limit})"\n\nprint(fetch_users())\nprint(fetch_users(page=3, limit=50))`,
        output: 'Fetching page 1 (limit=20) | Fetching page 3 (limit=50)',
      },
    ],
    runnableCode: `def power(base, exp=2):\n    return base ** exp\n\nprint(power(5))\nprint(power(2, 5))\n`,
    expectedOutput: '25\n32',
    commonMistakes: ['Using a mutable default argument like def f(items=[]) shares the same list across calls.'],
    exercise: {
      prompt: 'Write greet(name, greeting="Hello") and call it with and without greeting.',
      starterCode: 'def greet(name, greeting="Hello"):\n    return f"{greeting}, {name}!"\n\nprint(greet("Sam"))\nprint(greet("Sam", "Welcome"))\n',
      hint: 'Provide a default string for greeting.',
    },
    relatedLessonIds: ['py-recursion-011'],
  },
  {
    id: 'py-recursion-011',
    title: 'Recursion Fundamentals',
    topic: 'Recursion',
    estimatedMinutes: 15,
    description: 'Solve problems by breaking them into smaller self-similar subproblems.',
    objectives: ['Identify base cases and recursive cases', 'Avoid RecursionError'],
    concept: `### 1. Mental Model: Self-Similar Divide & Conquer
Recursion solves a problem by having a function call **itself** on a smaller version of the input until reaching a trivial **base case**.

### 2. Step-by-Step Mechanics
- **Base case:** Condition that returns immediately without recursing (prevents infinite recursion).
- **Recursive step:** Shrinks the problem toward the base case on every call.
- **Call stack:** Each call waits on Python’s stack (~1,000 frames max) until inner calls return.

### 3. Execution Trace Walkthrough
Tracing \`factorial(3)\`:
1. \`factorial(3)\` -> waits for \`3 * factorial(2)\`
2. \`factorial(2)\` -> waits for \`2 * factorial(1)\`
3. \`factorial(1)\` -> base case! returns \`1\`
4. Unwinds: \`2 * 1 = 2\` -> \`3 * 2 = 6\`.

### 4. Best Practices & Pitfalls
- **Always verify termination:** If the input doesn’t strictly move toward the base case, Python raises \`RecursionError\`.`,
    syntax: `\`\`\`python
def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)
\`\`\``,
    realWorldExample: 'Traversing directory trees, JSON nested structures, and binary trees.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Recursive Countdown',
        scenario: 'Stopping cleanly at base case 0.',
        code: `def countdown(n):\n    if n <= 0: return ["Go!"]\n    return [str(n)] + countdown(n - 1)\nprint(" -> ".join(countdown(3)))`,
        output: '3 -> 2 -> 1 -> Go!',
      },
      {
        title: 'Real-Time Example 2: Counting Nested Comments',
        scenario: 'Summing replies inside a threaded comment tree.',
        code: `thread = {"text": "Hi", "replies": [{"text": "Hey", "replies": []}, {"text": "Yo", "replies": []}]}\ndef count_comments(node):\n    return 1 + sum(count_comments(r) for r in node["replies"])\nprint("Total comments:", count_comments(thread))`,
        output: 'Total comments: 3',
      },
    ],
    runnableCode: `def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\n\nprint("5! =", factorial(5))\n`,
    expectedOutput: '5! = 120',
    commonMistakes: ['Omitting the base case causes RecursionError: maximum recursion depth exceeded.'],
    exercise: {
      prompt: 'Write a recursive sum_to_n(n) function and print sum_to_n(5).',
      starterCode: 'def sum_to_n(n):\n    if n <= 0:\n        return 0\n    return n + sum_to_n(n - 1)\n\nprint(sum_to_n(5))\n',
      hint: 'Base case: n <= 0 returns 0.',
    },
    relatedLessonIds: ['py-lambda-hof-027'],
  },
  {
    id: 'py-lambda-hof-027',
    title: 'Lambda, map(), filter() & sorted()',
    topic: 'Functional Python',
    estimatedMinutes: 14,
    description: 'Write concise inline transformations and custom sorting keys with lambda functions.',
    objectives: [
      'Write single-expression lambda functions',
      'Use sorted(items, key=...) for multi-field sorting',
      'Filter and transform collections with filter() and map()',
    ],
    concept: `### 1. Mental Model: Functions as First-Class Data
In Python, functions can be passed as arguments to other functions. \`lambda\` creates a lightweight, anonymous single-expression function right where you need it.

### 2. Step-by-Step Mechanics
- **\`lambda args: expr\`:** Evaluates and returns \`expr\` automatically (no \`return\` keyword).
- **\`sorted(items, key=fn)\`:** Calls \`fn(item)\` once per element and sorts by the result.
- **\`map()\` & \`filter()\`:** Return lazy iterators; wrap in \`list()\` or prefer list comprehensions for readability.

### 3. Execution Trace Walkthrough
\`sorted([("Bob", 90), ("Ada", 95)], key=lambda p: -p[1])\`:
1. Computes keys: \`-90\` for Bob, \`-95\` for Ada.
2. Sorts ascending by key (\`-95 < -90\`) -> \`[("Ada", 95), ("Bob", 90)]\`.

### 4. Best Practices & Pitfalls
- **Keep lambdas short:** If a \`lambda\` needs multiple lines or complex logic, write a named \`def\` instead.`,
    syntax: `\`\`\`python
sorted_users = sorted(users, key=lambda u: u["score"], reverse=True)
\`\`\``,
    realWorldExample: 'Sorting product listings by rating and price, or filtering active high-priority support tickets.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Multi-Field Leaderboard Sort',
        scenario: 'Sorting players by score descending, then name alphabetically.',
        code: `players = [("Bob", 90), ("Ada", 95), ("Cara", 95)]\nranked = sorted(players, key=lambda p: (-p[1], p[0]))\nprint(ranked)`,
        output: "[('Ada', 95), ('Cara', 95), ('Bob', 90)]",
      },
      {
        title: 'Real-Time Example 2: Filtering High-Priority Tickets',
        scenario: 'Selecting urgent open tickets using filter().',
        code: `tickets = [{"id": 1, "prio": "low"}, {"id": 2, "prio": "high"}]\nurgent = list(filter(lambda t: t["prio"] == "high", tickets))\nprint(urgent)`,
        output: "[{'id': 2, 'prio': 'high'}]",
      },
    ],
    runnableCode: `# Real-time example: Ranking Products by Price & Rating\nproducts = [\n    {"name": "Monitor", "price": 240, "rating": 4.7},\n    {"name": "Webcam", "price": 65, "rating": 4.3},\n    {"name": "Mic", "price": 110, "rating": 4.9},\n]\n\ntop_rated = sorted(products, key=lambda p: p["rating"], reverse=True)\naffordable = list(filter(lambda p: p["price"] <= 120, products))\n\nprint("Top Rated:", [p["name"] for p in top_rated])\nprint("Under $120:", [p["name"] for p in affordable])\n`,
    expectedOutput: "Top Rated: ['Mic', 'Monitor', 'Webcam']\nUnder $120: ['Webcam', 'Mic']",
    commonMistakes: [
      'Forgetting that map() and filter() return lazy iterators—wrap them in list() when you need to print or index.',
    ],
    exercise: {
      prompt: 'Sort tasks = [("Write tests", 2), ("Deploy", 1), ("Fix bug", 3)] by priority (second element).',
      starterCode: 'tasks = [("Write tests", 2), ("Deploy", 1), ("Fix bug", 3)]\nprint(sorted(tasks, key=lambda t: t[1]))\n',
      hint: 'Use key=lambda t: t[1].',
    },
    relatedLessonIds: ['py-modules-028'],
  },
  {
    id: 'py-modules-028',
    title: 'Standard Library Modules (math, datetime, random)',
    topic: 'Modules',
    estimatedMinutes: 12,
    description: 'Leverage Python’s batteries-included standard library for dates, math, and randomized sampling.',
    objectives: [
      'Compute dates and deadlines with datetime and timedelta',
      'Perform rounding and ceiling math with math',
      'Generate random tokens or samples with random',
    ],
    concept: `### 1. Mental Model: Python’s Batteries-Included Standard Library
Python ships with hundreds of battle-tested modules. Knowing \`math\`, \`datetime\`, and \`random\` saves you from writing fragile date-math or pagination code from scratch.

### 2. Step-by-Step Mechanics
- **\`math.ceil\` / \`math.floor\`:** Exact ceiling/floor rounding for pagination and capacity sizing.
- **\`datetime.date\` + \`timedelta\`:** Handles leap years and month rollovers automatically.
- **\`random.sample(pop, k)\`:** Picks \`k\` unique items without replacement; \`random.seed(42)\` makes runs reproducible.

### 3. Execution Trace Walkthrough
1. \`math.ceil(47 / 10)\` -> \`47 / 10 = 4.7\` -> rounds up to \`5\` pages.
2. \`date(2026, 12, 19) + timedelta(days=30)\` -> rolls cleanly into \`2027-01-18\`.

### 4. Best Practices & Pitfalls
- **Never name your file \`random.py\` or \`math.py\`**—it will shadow the standard library module!`,
    syntax: `\`\`\`python
from datetime import date, timedelta
next_week = date.today() + timedelta(days=7)
\`\`\``,
    realWorldExample: 'Calculating subscription renewal dates, pagination page counts with math.ceil, and A/B test bucket assignment.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Pagination Page Count',
        scenario: 'Computing total pages needed for 47 search results at 10 per page.',
        code: `import math\ntotal_items, per_page = 47, 10\nprint("Total pages:", math.ceil(total_items / per_page))`,
        output: 'Total pages: 5',
      },
      {
        title: 'Real-Time Example 2: Trial Expiration Date',
        scenario: 'Adding 14 days to a signup date across month boundaries.',
        code: `from datetime import date, timedelta\nsignup = date(2026, 12, 25)\nprint("Trial ends:", (signup + timedelta(days=14)).isoformat())`,
        output: 'Trial ends: 2027-01-08',
      },
    ],
    runnableCode: `import math\nfrom datetime import date, timedelta\nimport random\n\ntotal_items = 47\npage_size = 10\ntotal_pages = math.ceil(total_items / page_size)\n\nstart_date = date(2026, 12, 19)\nrenewal_date = start_date + timedelta(days=30)\n\nrandom.seed(42)\nsample_users = random.sample(["Ada", "Bob", "Cara", "Dan", "Eli"], 2)\n\nprint("Pages needed:", total_pages)\nprint("Renewal date:", renewal_date.isoformat())\nprint("Beta testers:", sample_users)\n`,
    expectedOutput: "Pages needed: 5\nRenewal date: 2027-01-18\nBeta testers: ['Ada', 'Eli']",
    commonMistakes: [
      'Naming your own file random.py or math.py shadows the standard library module!',
    ],
    exercise: {
      prompt: 'Calculate how many days are between 2026-01-01 and 2026-12-31 using date.',
      starterCode: 'from datetime import date\nd1 = date(2026, 1, 1)\nd2 = date(2026, 12, 31)\nprint((d2 - d1).days)\n',
      hint: 'Subtract two date objects and read .days.',
    },
    relatedLessonIds: ['py-args-kwargs-039'],
  },
  ...LEVEL3_EXTRA,
];
