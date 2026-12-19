export const LEVEL2_EXTRA = [
  {
    id: 'py-enum-zip-036',
    title: 'enumerate(), zip(), any() & all()',
    topic: 'Iteration Helpers',
    estimatedMinutes: 14,
    description: 'Write cleaner loops and boolean checks without manual index counters.',
    objectives: [
      'Iterate with index + value using enumerate()',
      'Pair parallel lists with zip()',
      'Validate conditions across lists with any() and all()',
    ],
    concept: `### 1. Mental Model: Pythonic Iteration Without Index Bookkeeping
Manually writing \`for i in range(len(items)):\` is verbose and error-prone. Python’s built-in helpers let you loop over indices, pair parallel lists, and test conditions declaratively.

### 2. Step-by-Step Mechanics
- **\`enumerate(seq, start=1)\`:** Yields \`(index, item)\` pairs cleanly.
- **\`zip(a, b)\`:** Pairs elements at matching positions across multiple iterables, stopping at the shortest.
- **\`all(conds)\` / \`any(conds)\`:** Short-circuit boolean checks—\`all\` stops on the first \`False\`, \`any\` stops on the first \`True\`.

### 3. Execution Trace Walkthrough
\`for rank, (name, score) in enumerate(zip(["Ada", "Bob"], [98, 91]), start=1):\`:
1. \`zip\` yields \`("Ada", 98)\`, \`enumerate\` pairs it with \`1\` -> \`rank=1, name="Ada", score=98\`.
2. Next iteration yields \`rank=2, name="Bob", score=91\`.

### 4. Best Practices & Pitfalls
- **Pass generator expressions to \`any()\`/\`all()\`:** \`all(x > 0 for x in nums)\` uses O(1) memory and short-circuits immediately.`,
    syntax: `\`\`\`python
for rank, name in enumerate(leaders, start=1):
    print(rank, name)
\`\`\``,
    realWorldExample: 'Displaying ranked leaderboards, merging column headers with row values, and checking form validation rules.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Building a Dict from Headers & Row',
        scenario: 'Combining CSV column names and a data row using zip().',
        code: `headers = ["id", "name", "plan"]\nrow = [101, "Ada", "Pro"]\nrecord = dict(zip(headers, row))\nprint(record)`,
        output: "{'id': 101, 'name': 'Ada', 'plan': 'Pro'}",
      },
      {
        title: 'Real-Time Example 2: Pre-Flight Deployment Checks',
        scenario: 'Verifying all health checks pass before deploying.',
        code: `checks = [("db", True), ("redis", True), ("disk", False)]\nready = all(ok for _, ok in checks)\nprint("Ready to deploy?", ready)`,
        output: 'Ready to deploy? False',
      },
    ],
    runnableCode: `# Real-time example: Leaderboard & Form Validation\nplayers = ["Ada", "Bob", "Cara"]\nscores = [98, 91, 87]\n\nfor rank, (name, score) in enumerate(zip(players, scores), start=1):\n    print(f"#{rank} {name}: {score} pts")\n\nchecks = [True, True, False]\nprint("All passed?", all(checks))\nprint("Any passed?", any(checks))\n`,
    expectedOutput: '#1 Ada: 98 pts\n#2 Bob: 91 pts\n#3 Cara: 87 pts\nAll passed? False\nAny passed? True',
    commonMistakes: ['zip() stops at the shortest iterable if lengths differ.'],
    exercise: {
      prompt: 'Use all() to check if every number in [4, 8, 12, 16] is even.',
      starterCode: 'nums = [4, 8, 12, 16]\nprint(all(n % 2 == 0 for n in nums))\n',
      hint: 'Pass a generator expression to all().',
    },
    relatedLessonIds: ['py-set-ops-037'],
  },
  {
    id: 'py-set-ops-037',
    title: 'Set Operations (Union, Intersection, Diff)',
    topic: 'Sets',
    estimatedMinutes: 12,
    description: 'Compare audiences, permissions, and tags in O(1) average lookup time using sets.',
    objectives: [
      'Compute union (|), intersection (&), and difference (-)',
      'Deduplicate lists fast while checking membership',
    ],
    concept: `### 1. Mental Model: Mathematical Set Algebra in O(1) Lookup Time
Sets store unique, hashable elements and support direct set operators (\`|\`, \`&\`, \`-\`, \`^\`) to compare groups of IDs, permissions, or tags in linear time.

### 2. Step-by-Step Mechanics
- **Union (\`A | B\`):** Everything in \`A\` or \`B\`.
- **Intersection (\`A & B\`):** Only items present in *both* \`A\` and \`B\`.
- **Difference (\`A - B\`):** Items in \`A\` that are missing from \`B\`.
- **Symmetric Diff (\`A ^ B\`):** Items in either \`A\` or \`B\`, but not both.

### 3. Execution Trace Walkthrough
Given \`required = {"read", "write", "export"}\` and \`user = {"read", "comment"}\`:
1. \`required - user\` -> \`{"write", "export"}\` (missing permissions).
2. \`required & user\` -> \`{"read"}\` (shared permissions).

### 4. Best Practices & Pitfalls
- **Empty set syntax:** Always write \`set()\`, never \`{}\` (which is an empty dictionary).`,
    syntax: `\`\`\`python
common = skills_a & skills_b
missing = required - user_skills
\`\`\``,
    realWorldExample: 'Finding mutual friends, comparing required vs. granted user permissions, or finding missing tags.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Detecting Missing Config Keys',
        scenario: 'Checking which required environment variables are missing.',
        code: `required = {"DB_URL", "API_KEY", "PORT"}\nprovided = {"DB_URL", "PORT"}\nprint("Missing env vars:", required - provided)`,
        output: "Missing env vars: {'API_KEY'}",
      },
      {
        title: 'Real-Time Example 2: Mutual Interests',
        scenario: 'Finding overlapping topics between two users.',
        code: `alice = {"python", "ml", "sql"}\nbob = {"rust", "python", "sql"}\nprint("Common:", sorted(alice & bob))`,
        output: "Common: ['python', 'sql']",
      },
    ],
    runnableCode: `# Real-time example: Role Permission Audit\nrequired_perms = {"read", "write", "export"}\nuser_perms = {"read", "comment"}\n\nprint("Missing:", sorted(required_perms - user_perms))\nprint("Shared:", sorted(required_perms & user_perms))\nprint("Combined:", sorted(required_perms | user_perms))\n`,
    expectedOutput: "Missing: ['export', 'write']\nShared: ['read']\nCombined: ['comment', 'export', 'read', 'write']",
    commonMistakes: ['Creating an empty set with {} creates a dict—always use set().'],
    exercise: {
      prompt: 'Find common tags between post_a = {"python", "web", "api"} and post_b = {"api", "sql", "python"}.',
      starterCode: 'post_a = {"python", "web", "api"}\npost_b = {"api", "sql", "python"}\nprint(sorted(post_a & post_b))\n',
      hint: 'Use & for intersection.',
    },
    relatedLessonIds: ['py-unpacking-038'],
  },
  {
    id: 'py-unpacking-038',
    title: 'Sequence Unpacking & Slicing Tricks',
    topic: 'Unpacking',
    estimatedMinutes: 12,
    description: 'Unpack records cleanly with starred expressions (*rest) and swap variables in one line.',
    objectives: [
      'Unpack tuples and lists into named variables',
      'Use *rest to capture remaining elements',
    ],
    concept: `### 1. Mental Model: Destructuring Sequences Into Meaningful Names
Instead of indexing \`parts[0]\`, \`parts[1]\`, and \`parts[2:]\`, Python lets you unpack sequences directly into named variables on the left side of \`=\`.

### 2. Step-by-Step Mechanics
- **Positional unpacking:** \`lat, lon = (17.38, 78.48)\` binds each element in order.
- **Starred capture (\`*rest\`):** Captures zero or more remaining items into a \`list\`—works at the start, middle, or end (\`head, *tail = items\`).

### 3. Execution Trace Walkthrough
\`date_str, level, *msg = ["2026-12-19", "ERROR", "Database", "timeout"]\`:
1. \`date_str = "2026-12-19"\`
2. \`level = "ERROR"\`
3. \`msg = ["Database", "timeout"]\`

### 4. Best Practices & Pitfalls
- **Ignore unused values with \`_\`:** \`name, _, role = record\` signals clearly that the middle field is intentionally ignored.`,
    syntax: `\`\`\`python
first, *middle, last = [10, 20, 30, 40]
\`\`\``,
    realWorldExample: 'Parsing CSV header + rows, swapping two elements in sorting algorithms, and unpacking RGB/coordinate tuples.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Splitting CSV Header & Rows',
        scenario: 'Separating the header row from data rows in one line.',
        code: `rows = ["id,name", "1,Ada", "2,Bob"]\nheader, *data_rows = rows\nprint("Header:", header, "| Rows:", data_rows)`,
        output: "Header: id,name | Rows: ['1,Ada', '2,Bob']",
      },
      {
        title: 'Real-Time Example 2: Parsing CLI Command & Args',
        scenario: 'Extracting the subcommand and variable-length arguments.',
        code: `tokens = ["deploy", "--prod", "--region=us"]\ncmd, *flags = tokens\nprint("Cmd:", cmd, "| Flags:", flags)`,
        output: "Cmd: deploy | Flags: ['--prod', '--region=us']",
      },
    ],
    runnableCode: `# Real-time example: Parsing a Log Line\nlog_parts = ["2026-12-19", "ERROR", "Database", "timeout", "after", "5s"]\ndate_str, level, *message_words = log_parts\n\nprint("Date:", date_str)\nprint("Level:", level)\nprint("Message:", " ".join(message_words))\n`,
    expectedOutput: 'Date: 2026-12-19\nLevel: ERROR\nMessage: Database timeout after 5s',
    commonMistakes: ['Using more than one starred expression in a single unpacking target raises SyntaxError.'],
    exercise: {
      prompt: 'Unpack head and tail from nums = [100, 200, 300, 400] using *tail.',
      starterCode: 'nums = [100, 200, 300, 400]\nhead, *tail = nums\nprint(head, tail)\n',
      hint: 'head, *tail = nums',
    },
    relatedLessonIds: ['py-ternary-match-059'],
  },
  {
    id: 'py-ternary-match-059',
    title: 'Conditional Expressions & Structural match/case',
    topic: 'Control Flow',
    estimatedMinutes: 13,
    description: 'Use inline ternary expressions and Python 3.10+ match/case for clean command routing.',
    objectives: ['Write value_if_true if cond else value_if_false', 'Route commands with match/case'],
    concept: `### 1. Mental Model: Concise Value Selection & Structural Pattern Matching
Python provides **ternary expressions** for simple 2-way inline assignments and **\`match/case\`** (Python 3.10+) for clean multi-branch command or status routing.

### 2. Step-by-Step Mechanics
- **Ternary expression:** \`val = A if condition else B\` evaluates \`condition\` first, then only the chosen branch.
- **\`match / case\`:** Compares a subject against literal values, OR patterns (\`200 | 201\`), or even tuple/dict shapes. Unlike C/Java \`switch\`, Python **does not fall through**—no \`break\` needed!

### 3. Execution Trace Walkthrough
\`describe_http(404)\`:
1. Checks \`case 200 | 201:\` -> no match.
2. Checks \`case 400 | 422:\` -> no match.
3. Checks \`case 404:\` -> match! Returns \`"Not Found"\` and exits \`match\`.

### 4. Best Practices & Pitfalls
- **Always include \`case _:\`** at the bottom as a safe default fallback.`,
    syntax: `\`\`\`python
match status:
    case 200: msg = "OK"
    case 404: msg = "Not Found"
    case _: msg = "Other"
\`\`\``,
    realWorldExample: 'Handling HTTP status codes or CLI subcommands cleanly.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: HTTP Status Classifier',
        scenario: 'Routing status codes with OR patterns in match/case.',
        code: `def classify(code):\n    match code:\n        case 200 | 201: return "OK"\n        case 401 | 403: return "Auth Error"\n        case _: return "Other"\nprint(classify(201), classify(403))`,
        output: 'OK Auth Error',
      },
      {
        title: 'Real-Time Example 2: Inline UI Badge Label',
        scenario: 'Choosing a display label with a ternary expression.',
        code: `unread = 3\nbadge = f"{unread} new" if unread > 0 else "All caught up"\nprint(badge)`,
        output: '3 new',
      },
    ],
    runnableCode: `def describe_http(code):\n    match code:\n        case 200 | 201:\n            return "Success"\n        case 400 | 422:\n            return "Client Error"\n        case 404:\n            return "Not Found"\n        case _:\n            return "Server/Other"\n\nfor c in [200, 404, 500]:\n    badge = "OK" if c < 400 else "ERR"\n    print(c, badge, "->", describe_http(c))\n`,
    expectedOutput: '200 OK -> Success\n404 ERR -> Not Found\n500 ERR -> Server/Other',
    commonMistakes: ['Forgetting the wildcard case _: to handle unexpected values.'],
    exercise: { prompt: 'Use a ternary expression to set label = "Even" if n % 2 == 0 else "Odd" for n = 7.', starterCode: 'n = 7\nlabel = "Even" if n % 2 == 0 else "Odd"\nprint(label)\n', hint: '"Even" if n % 2 == 0 else "Odd"' },
    relatedLessonIds: ['py-conditions-006'],
  },
  {
    id: 'py-loop-else-break-060',
    title: 'Loop Control: break, continue & for-else',
    topic: 'Loops',
    estimatedMinutes: 12,
    description: 'Exit loops early with break, skip items with continue, and detect "not found" with for-else.',
    objectives: ['Skip invalid records with continue', 'Use for-else when searching without a flag variable'],
    concept: `### 1. Mental Model: Fine-Grained Loop Flow Control
\`continue\` skips the rest of the current iteration and jumps to the next item; \`break\` exits the loop immediately; and \`for...else\` runs a fallback block **only if \`break\` was never triggered**.

### 2. Step-by-Step Mechanics
- **\`continue\`:** Acts as a guard clause inside loops, keeping code flat.
- **\`break\`:** Stops searching the instant a target is found.
- **\`for ... else:\`:** Think of \`else\` as **"if no \`break\` occurred."**

### 3. Execution Trace Walkthrough
Searching \`servers = [("us-1", False), ("eu-1", True)]\`:
1. \`("us-1", False)\` -> \`not healthy\` is \`True\` -> \`continue\` skips to next server.
2. \`("eu-1", True)\` -> prints \`"Routing traffic to: eu-1"\` and hits \`break\`.
3. Because \`break\` ran, the \`else:\` block is skipped!

### 4. Best Practices & Pitfalls
- **Eliminate \`found = False\` flags:** \`for ... break ... else:\` is cleaner and more Pythonic.`,
    syntax: `\`\`\`python
for item in items:
    if found(item): break
else:
    print("Not found")
\`\`\``,
    realWorldExample: 'Searching a batch of servers for the first healthy node or checking primality.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Finding First Available Seat',
        scenario: 'Using break + else to handle both found and sold-out states cleanly.',
        code: `seats = [("A1", True), ("A2", True)]\nfor seat, taken in seats:\n    if not taken:\n        print("Assigned:", seat)\n        break\nelse:\n    print("All seats sold out")`,
        output: 'All seats sold out',
      },
      {
        title: 'Real-Time Example 2: Skipping Blank Log Lines',
        scenario: 'Using continue to ignore empty or comment lines while parsing.',
        code: `lines = ["# comment", "", "ERROR: timeout", "INFO: ok"]\nfor line in lines:\n    if not line or line.startswith("#"): continue\n    print("Processing:", line)`,
        output: 'Processing: ERROR: timeout | Processing: INFO: ok',
      },
    ],
    runnableCode: `servers = [("us-1", False), ("eu-1", True), ("ap-1", True)]\nfor name, healthy in servers:\n    if not healthy:\n        continue\n    print("Routing traffic to:", name)\n    break\nelse:\n    print("No healthy servers!")\n`,
    expectedOutput: 'Routing traffic to: eu-1',
    commonMistakes: ['Confusing for-else with if-else; the else belongs to the loop and only runs if break was NOT executed.'],
    exercise: { prompt: 'Print all positive numbers from [-2, 5, -1, 8] using continue to skip negatives.', starterCode: 'for n in [-2, 5, -1, 8]:\n    if n < 0: continue\n    print(n)\n', hint: 'Use if n < 0: continue.' },
    relatedLessonIds: ['py-loops-007'],
  },
  {
    id: 'py-list-methods-061',
    title: 'List Operations, Slicing & Sorting In-Place',
    topic: 'Collections',
    estimatedMinutes: 14,
    description: 'Master append, extend, insert, pop, slice assignment, and reversing lists.',
    objectives: ['Distinguish append() vs extend()', 'Reverse lists with [::-1] or .reverse()'],
    concept: `### 1. Mental Model: In-Place List Mutation vs. Returning New Lists
Python lists are dynamic arrays that support fast O(1) operations at the end (\`.append()\`, \`.pop()\`). Knowing which methods mutate in place (returning \`None\`) vs. return new lists avoids bugs.

### 2. Step-by-Step Mechanics
- **\`append(x)\` vs \`extend(xs)\`:** \`append([3, 4])\` adds *one* nested list; \`extend([3, 4])\` unpacks and adds \`3\` and \`4\` individually.
- **\`sort()\` vs \`sorted()\`:** \`nums.sort()\` mutates in place and returns \`None\`; \`sorted(nums)\` returns a new sorted list.
- **\`pop(0)\` vs \`pop()\`:** \`pop()\` from the end is O(1); \`pop(0)\` shifts all elements in O(n) (use \`collections.deque\` for queues).

### 3. Execution Trace Walkthrough
1. \`all_items.extend(["item1", "item2"])\` -> \`["item1", "item2"]\`.
2. \`all_items.extend(["item3", "item4"])\` -> \`["item1", "item2", "item3", "item4"]\`.
3. \`all_items.pop()\` -> removes and returns \`"item4"\`.

### 4. Best Practices & Pitfalls
- **Never write \`nums = nums.sort()\`**—that overwrites \`nums\` with \`None\`!`,
    syntax: `\`\`\`python
queue = [1, 2]
queue.extend([3, 4])
\`\`\``,
    realWorldExample: 'Merging paginated API results into a single master list.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Combining Paginated API Pages',
        scenario: 'Merging multiple response pages into a flat list with extend().',
        code: `all_users = []\nfor page in [["Ada", "Bob"], ["Cara", "Dan"]]:\n    all_users.extend(page)\nprint("Total users:", all_users)`,
        output: "Total users: ['Ada', 'Bob', 'Cara', 'Dan']",
      },
      {
        title: 'Real-Time Example 2: Undo Stack with pop()',
        scenario: 'Reverting the most recent editor action.',
        code: `history = ["type 'hi'", "bold", "delete"]\nundone = history.pop()\nprint("Undid:", undone, "| Remaining:", history)`,
        output: "Undid: delete | Remaining: [\"type 'hi'\", 'bold']",
      },
    ],
    runnableCode: `page1 = ["item1", "item2"]\npage2 = ["item3", "item4"]\nall_items = []\nall_items.extend(page1)\nall_items.extend(page2)\nlast = all_items.pop()\nprint("Remaining:", all_items, "| Popped:", last)\n`,
    expectedOutput: "Remaining: ['item1', 'item2', 'item3'] | Popped: item4",
    commonMistakes: ['Using list.append(page2) creates a nested list instead of extending it.'],
    exercise: { prompt: 'Merge [1, 2] and [3, 4] using .extend() and print the reversed list.', starterCode: 'a = [1, 2]\na.extend([3, 4])\nprint(a[::-1])\n', hint: 'Use a.extend([3, 4]) and a[::-1].' },
    relatedLessonIds: ['py-lists-dicts-008'],
  },
  {
    id: 'py-dict-patterns-062',
    title: 'Dictionary Merging, setdefault & Counting',
    topic: 'Collections',
    estimatedMinutes: 14,
    description: 'Merge config dicts with | (Python 3.9+) and group items cleanly with setdefault().',
    objectives: ['Merge dicts using a | b', 'Group records using dict.setdefault()'],
    concept: `### 1. Mental Model: Combining Configs & Grouping Without Boilerplate
Python dictionaries provide clean built-in operators for merging (\`|\`) and safe initialization (\`.setdefault()\`), avoiding verbose \`if key not in d:\` checks.

### 2. Step-by-Step Mechanics
- **Merge operator (\`a | b\`):** Creates a new dict; if a key appears in both, \`b\`’s value wins.
- **In-place merge (\`a |= b\`):** Updates \`a\` in place with keys from \`b\`.
- **\`d.setdefault(k, [])\`:** Returns \`d[k]\` if \`k\` exists; otherwise sets \`d[k] = []\` and returns it.

### 3. Execution Trace Walkthrough
Grouping \`[("Eng", "Ada"), ("Eng", "Cara")]\`:
1. \`"Eng"\` missing -> \`by_dept["Eng"] = []\`, appends \`"Ada"\`.
2. \`"Eng"\` exists -> returns existing \`["Ada"]\`, appends \`"Cara"\`.

### 4. Best Practices & Pitfalls
- **Prefer \`|\` over \`{**a, **b}\`** in Python 3.9+ for clearer config merging.`,
    syntax: `\`\`\`python
config = defaults | user_overrides
\`\`\``,
    realWorldExample: 'Merging default application settings with user overrides and grouping users by department.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Environment Config Override',
        scenario: 'Applying production overrides over base configuration.',
        code: `base = {"debug": True, "timeout": 5}\nprod = {"debug": False}\nprint(base | prod)`,
        output: "{'debug': False, 'timeout': 5}",
      },
      {
        title: 'Real-Time Example 2: Grouping Logs by Severity',
        scenario: 'Bucketizing log messages without collections.defaultdict.',
        code: `logs = [("ERR", "timeout"), ("INFO", "ok"), ("ERR", "502")]\ngrouped = {}\nfor lvl, msg in logs:\n    grouped.setdefault(lvl, []).append(msg)\nprint(grouped)`,
        output: "{'ERR': ['timeout', '502'], 'INFO': ['ok']}",
      },
    ],
    runnableCode: `defaults = {"theme": "light", "timeout": 5, "minimap": False}\nuser_prefs = {"theme": "dark", "timeout": 10}\nmerged = defaults | user_prefs\nprint("Effective config:", merged)\n\nemployees = [("Eng", "Ada"), ("Design", "Bob"), ("Eng", "Cara")]\nby_dept = {}\nfor dept, name in employees:\n    by_dept.setdefault(dept, []).append(name)\nprint("By dept:", by_dept)\n`,
    expectedOutput: "Effective config: {'theme': 'dark', 'timeout': 10, 'minimap': False}\nBy dept: {'Eng': ['Ada', 'Cara'], 'Design': ['Bob']}",
    commonMistakes: ['Mutating a dict while iterating over its keys directly raises RuntimeError—iterate over list(d.keys()).'],
    exercise: { prompt: 'Merge {"a": 1, "b": 2} with {"b": 9, "c": 3} using | and print the result.', starterCode: 'print({"a": 1, "b": 2} | {"b": 9, "c": 3})\n', hint: 'Use the | operator.' },
    relatedLessonIds: ['py-nested-data-026'],
  },
  {
    id: 'py-tuples-named-063',
    title: 'Tuples & collections.namedtuple',
    topic: 'Collections',
    estimatedMinutes: 12,
    description: 'Use lightweight immutable records with named fields via namedtuple.',
    objectives: ['Create single-element tuples with trailing comma', 'Define readable records with namedtuple'],
    concept: `### 1. Mental Model: Lightweight Immutable Records With Named Fields
Plain tuples (\`coord[0]\`, \`coord[1]\`) are fast and immutable, but numeric indices are easy to mix up. \`collections.namedtuple\` gives you tuple speed and hashability *with* readable \`coord.lat\` field names.

### 2. Step-by-Step Mechanics
- **Hashable:** Tuples of immutable values can be used as dictionary keys or stored in sets.
- **Self-documenting:** \`namedtuple("Coord", ["lat", "lon"])\` generates a lightweight tuple subclass supporting both \`hyd.lat\` and \`hyd[0]\`.

### 3. Execution Trace Walkthrough
1. \`Coord = namedtuple("Coord", ["lat", "lon"])\` defines the record type.
2. \`hyd = Coord(17.385, 78.4867)\` creates an immutable instance.
3. \`visited = {hyd: "HQ"}\` uses \`hyd\` directly as a dict key!

### 4. Best Practices & Pitfalls
- **1-element tuple syntax:** \`(42,)\` is a tuple; \`(42)\` is an integer.`,
    syntax: `\`\`\`python
from collections import namedtuple
Point = namedtuple("Point", ["x", "y"])
\`\`\``,
    realWorldExample: 'Representing GPS coordinates, RGB colors, or database rows.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: RGB Brand Palette',
        scenario: 'Storing immutable color tuples with readable channel names.',
        code: `from collections import namedtuple\nRGB = namedtuple("RGB", ["r", "g", "b"])\nindigo = RGB(79, 70, 229)\nprint(f"rgb({indigo.r}, {indigo.g}, {indigo.b})")`,
        output: 'rgb(79, 70, 229)',
      },
      {
        title: 'Real-Time Example 2: Grid Coordinates as Dict Keys',
        scenario: 'Using immutable (row, col) tuples to store sparse board state.',
        code: `board = {(0, 0): "Rook", (0, 4): "King"}\nprint("Piece at (0,4):", board.get((0, 4)))`,
        output: 'Piece at (0,4): King',
      },
    ],
    runnableCode: `from collections import namedtuple\n\nCoord = namedtuple("Coord", ["lat", "lon"])\nhyd = Coord(17.385, 78.4867)\nprint(f"Hyderabad: lat={hyd.lat}, lon={hyd.lon}")\nvisited = {hyd: "HQ"}\nprint("Lookup:", visited[hyd])\n`,
    expectedOutput: 'Hyderabad: lat=17.385, lon=78.4867\nLookup: HQ',
    commonMistakes: ['Writing (42) creates an int, not a tuple—a 1-tuple needs a trailing comma: (42,).'],
    exercise: { prompt: 'Create a namedtuple Color(r, g, b) for pure indigo (79, 70, 229) and print it.', starterCode: 'from collections import namedtuple\nColor = namedtuple("Color", ["r", "g", "b"])\nprint(Color(79, 70, 229))\n', hint: 'Pass field names to namedtuple().' },
    relatedLessonIds: ['py-lists-dicts-008'],
  },
  {
    id: 'py-matrix-2d-064',
    title: '2D Grids & Matrices in Python',
    topic: 'Data Modeling',
    estimatedMinutes: 15,
    description: 'Create, transpose, and traverse 2D grids without the shared-row reference pitfall.',
    objectives: ['Initialize 2D grids safely with list comprehensions', 'Traverse row/col neighbors'],
    concept: `### 1. Mental Model: Lists of Lists & Avoiding the Shared-Row Trap
A 2D grid in Python is a list where each element is a row list: \`grid[row][col]\`. Because lists are references, multiplying a list of lists (\`[[0]*3]*2\`) duplicates the *same row reference*—so changing one cell mutates every row!

### 2. Step-by-Step Mechanics
- **Safe initialization:** \`[[0] * cols for _ in range(rows)]\` evaluates \`[0] * cols\` freshly for each row.
- **4-directional neighbors:** Check \`0 <= nr < rows and 0 <= nc < cols\` before indexing.
- **Transposing:** \`[list(col) for col in zip(*grid)]\` swaps rows and columns in one line.

### 3. Execution Trace Walkthrough
1. \`seats = [["O"] * 3 for _ in range(2)]\` creates two independent row lists.
2. \`seats[0][1] = "X"\` updates only Row 0; Row 1 stays \`["O", "O", "O"]\`.

### 4. Best Practices & Pitfalls
- **Never use \`[[0] * cols] * rows\`**—always use a list comprehension for 2D grids.`,
    syntax: `\`\`\`python
grid = [[0] * 3 for _ in range(3)]
\`\`\``,
    realWorldExample: 'Game boards, spreadsheet tables, image pixels, and graph adjacency matrices.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Cinema Seat Reservation Grid',
        scenario: 'Marking a single seat booked without accidentally mutating other rows.',
        code: `seats = [["O"] * 3 for _ in range(2)]\nseats[0][1] = "X"\nprint("Row 0:", seats[0], "| Row 1:", seats[1])`,
        output: "Row 0: ['O', 'X', 'O'] | Row 1: ['O', 'O', 'O']",
      },
      {
        title: 'Real-Time Example 2: Grid Neighbor Lookup',
        scenario: 'Finding valid 4-directional neighbors of cell (r, c).',
        code: `rows, cols = 3, 3\nr, c = 0, 1\nneighbors = [(r+dr, c+dc) for dr, dc in [(1,0),(-1,0),(0,1),(0,-1)] if 0 <= r+dr < rows and 0 <= c+dc < cols]\nprint("Neighbors of (0,1):", neighbors)`,
        output: 'Neighbors of (0,1): [(1, 1), (0, 2), (0, 0)]',
      },
    ],
    runnableCode: `grid = [[r * 3 + c + 1 for c in range(3)] for r in range(3)]\ntransposed = [list(col) for col in zip(*grid)]\nprint("Grid:", grid)\nprint("Transposed:", transposed)\n`,
    expectedOutput: 'Grid: [[1, 2, 3], [4, 5, 6], [7, 8, 9]]\nTransposed: [[1, 4, 7], [2, 5, 8], [3, 6, 9]]',
    commonMistakes: ['Using [[0]*3]*3 causes modifying grid[0][0] to change every row!'],
    exercise: { prompt: 'Create a 2x3 grid of zeros safely and set grid[0][1] = 9, then print grid.', starterCode: 'grid = [[0] * 3 for _ in range(2)]\ngrid[0][1] = 9\nprint(grid)\n', hint: 'Use list comprehension for rows.' },
    relatedLessonIds: ['py-nested-data-026'],
  },
];
