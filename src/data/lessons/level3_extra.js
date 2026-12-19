export const LEVEL3_EXTRA = [
  {
    id: 'py-args-kwargs-039',
    title: 'Flexible APIs with *args & **kwargs',
    topic: 'Functions',
    estimatedMinutes: 14,
    description: 'Accept arbitrary positional and keyword arguments in reusable helper functions.',
    objectives: [
      'Collect positional arguments with *args',
      'Collect keyword arguments with **kwargs',
      'Forward arguments to wrapped functions',
    ],
    concept: `### 1. Mental Model: Accepting Variable-Length & Optional Arguments
\`*args\` collects any extra positional arguments into a **tuple**, while \`**kwargs\` collects any extra keyword arguments into a **dictionary**. Together they let one function accept flexible call patterns.

### 2. Step-by-Step Mechanics
- **Signature order:** \`def fn(required, *args, kw_only=1, **kwargs):\`
- **Forwarding:** Inside a wrapper, call \`other_fn(*args, **kwargs)\` to unpack and forward everything transparently.

### 3. Execution Trace Walkthrough
\`send_alert("email", "ops@site.com", "dev@site.com", priority="high")\`:
1. \`channel = "email"\`
2. \`recipients = ("ops@site.com", "dev@site.com")\`
3. \`options = {"priority": "high"}\`

### 4. Best Practices & Pitfalls
- **Order error:** Putting \`**kwargs\` before \`*args\` raises \`SyntaxError\`.`,
    syntax: `\`\`\`python
def build_query(table, **filters):
    return table, filters
\`\`\``,
    realWorldExample: 'Building dynamic SQL/API query builders or configurable logger wrappers.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Dynamic URL Query Builder',
        scenario: 'Accepting arbitrary filter flags via **kwargs.',
        code: `def build_url(endpoint, **filters):\n    qs = "&".join(f"{k}={v}" for k, v in filters.items())\n    return f"{endpoint}?{qs}" if qs else endpoint\nprint(build_url("/users", role="admin", active=True))`,
        output: '/users?role=admin&active=True',
      },
      {
        title: 'Real-Time Example 2: Forwarding Arguments in a Wrapper',
        scenario: 'Logging any function call before forwarding *args and **kwargs.',
        code: `def trace(fn, *args, **kwargs):\n    print(f"Calling {fn.__name__}...")\n    return fn(*args, **kwargs)\nprint(trace(sorted, [3, 1, 2], reverse=True))`,
        output: 'Calling sorted... | [3, 2, 1]',
      },
    ],
    runnableCode: `# Real-time example: Dynamic Notification Builder\ndef send_alert(channel, *recipients, **options):\n    priority = options.get("priority", "normal")\n    retry = options.get("retry", 1)\n    print(f"[{channel.upper()}] To: {list(recipients)} | priority={priority}, retry={retry}")\n\nsend_alert("email", "ops@site.com", "dev@site.com", priority="high", retry=3)\n`,
    expectedOutput: "[EMAIL] To: ['ops@site.com', 'dev@site.com'] | priority=high, retry=3",
    commonMistakes: ['Putting **kwargs before *args in a function signature raises SyntaxError.'],
    exercise: {
      prompt: 'Write sum_all(*nums) returning the sum of any number of arguments.',
      starterCode: 'def sum_all(*nums):\n    return sum(nums)\n\nprint(sum_all(10, 20, 30))\n',
      hint: 'Use sum(nums) inside sum_all(*nums).',
    },
    relatedLessonIds: ['py-closures-040'],
  },
  {
    id: 'py-closures-040',
    title: 'Closures & Factory Functions',
    topic: 'Scope',
    estimatedMinutes: 14,
    description: 'Create specialized functions dynamically by capturing enclosing state.',
    objectives: [
      'Return inner functions from outer factory functions',
      'Use nonlocal to update enclosing variables',
    ],
    concept: `### 1. Mental Model: Functions That Remember Their Birth Environment
A **closure** is an inner function returned from an outer factory function that remembers variables from the outer scope—even after the outer function has finished running.

### 2. Step-by-Step Mechanics
- **Read-only capture:** Inner functions read enclosing variables automatically.
- **Updating state (\`nonlocal\`):** Declare \`nonlocal count\` if the inner function needs to rebind an enclosing variable.

### 3. Execution Trace Walkthrough
1. \`ca_tax = make_tax_calculator(0.0825)\` returns \`calculate\` with \`rate=0.0825\` captured.
2. Calling \`ca_tax(100)\` computes \`100 * 1.0825 = 108.25\`.

### 4. Best Practices & Pitfalls
- **Loop closure trap:** Creating lambdas in a loop (\`[lambda: i for i in range(3)]\`) captures the loop variable by reference; bind it with \`lambda i=i: i\`.`,
    syntax: `\`\`\`python
def make_multiplier(k):
    return lambda x: x * k
\`\`\``,
    realWorldExample: 'Generating tax calculators by region, rate limiters, or stateful step counters.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Stateful Request ID Counter',
        scenario: 'Using nonlocal to increment a private counter inside a closure.',
        code: `def make_id_gen(prefix):\n    n = 0\n    def next_id():\n        nonlocal n\n        n += 1\n        return f"{prefix}-{n:03d}"\n    return next_id\ngen = make_id_gen("REQ")\nprint(gen(), gen())`,
        output: 'REQ-001 REQ-002',
      },
      {
        title: 'Real-Time Example 2: Regional Discount Factory',
        scenario: 'Pre-configuring discount functions for different customer tiers.',
        code: `def make_discounter(pct):\n    return lambda price: round(price * (1 - pct / 100), 2)\nvip = make_discounter(20)\nprint("VIP price:", vip(150))`,
        output: 'VIP price: 120.0',
      },
    ],
    runnableCode: `# Real-time example: Regional Tax Calculator Factory\ndef make_tax_calculator(rate):\n    def calculate(amount):\n        return round(amount * (1 + rate), 2)\n    return calculate\n\nca_tax = make_tax_calculator(0.0825)\ntx_tax = make_tax_calculator(0.0625)\n\nprint("CA Total:", ca_tax(100))\nprint("TX Total:", tx_tax(100))\n`,
    expectedOutput: 'CA Total: 108.25\nTX Total: 106.25',
    commonMistakes: ['Reassigning an enclosing variable without nonlocal creates a new local variable instead.'],
    exercise: {
      prompt: 'Build make_greeter(prefix) returning a function that formats "{prefix}, {name}!".',
      starterCode: 'def make_greeter(prefix):\n    return lambda name: f"{prefix}, {name}!"\n\nhi = make_greeter("Welcome")\nprint(hi("Vinay"))\n',
      hint: 'Return a function or lambda taking name.',
    },
    relatedLessonIds: ['py-keyword-only-065'],
  },
  {
    id: 'py-keyword-only-065',
    title: 'Keyword-Only Arguments & Clean Signatures',
    topic: 'Functions',
    estimatedMinutes: 12,
    description: 'Prevent argument-order bugs in multi-flag functions using the * separator.',
    objectives: ['Enforce keyword-only parameters after *', 'Improve call-site readability'],
    concept: `### 1. Mental Model: Preventing Positional Flag Mix-Ups
Calls like \`create_report("Q4", "csv", False, True)\` are unreadable. Placing a bare \`*\` in a function signature forces every argument after \`*\` to be passed by keyword name.

### 2. Step-by-Step Mechanics
- **Syntax:** \`def fn(pos_arg, *, flag_a=True, flag_b=False):\`
- **Runtime enforcement:** Passing \`flag_a\` positionally raises \`TypeError\`.

### 3. Execution Trace Walkthrough
1. \`create_report("Q4 Sales", format="csv", include_charts=False)\` -> Valid!
2. \`create_report("Q4 Sales", "csv")\` -> Raises \`TypeError: takes 1 positional argument but 2 were given\`.

### 4. Best Practices & Pitfalls
- **Use \`*\` in public APIs** whenever a function takes 2 or more optional boolean/config flags.`,
    syntax: `\`\`\`python
def export(data, *, include_headers=True, delimiter=","):
    ...
\`\`\``,
    realWorldExample: 'Designing clean SDK functions and CLI helpers with boolean flags.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Database Connection Config',
        scenario: 'Forcing explicit ssl= and timeout= keyword arguments.',
        code: `def connect(dsn, *, ssl=True, timeout=5):\n    return f"{dsn} (ssl={ssl}, timeout={timeout}s)"\nprint(connect("pg://db", ssl=False, timeout=10))`,
        output: 'pg://db (ssl=False, timeout=10s)',
      },
      {
        title: 'Real-Time Example 2: CSV Export Options',
        scenario: 'Keeping export flags unambiguous at the call site.',
        code: `def export_csv(rows, *, delimiter=",", header=True):\n    return f"{len(rows)} rows | sep='{delimiter}' | header={header}"\nprint(export_csv([1, 2], delimiter=";"))`,
        output: "2 rows | sep=';' | header=True",
      },
    ],
    runnableCode: `def create_report(title, *, format="pdf", include_charts=True):\n    return f"Report '{title}' [{format}] charts={include_charts}"\n\nprint(create_report("Q4 Sales", format="csv", include_charts=False))\n`,
    expectedOutput: "Report 'Q4 Sales' [csv] charts=False",
    commonMistakes: ['Passing a keyword-only parameter positionally raises TypeError.'],
    exercise: { prompt: 'Call connect("localhost", port=5432, ssl=True) using keyword-only args.', starterCode: 'def connect(host, *, port=5432, ssl=True):\n    return f"{host}:{port} ssl={ssl}"\nprint(connect("localhost", port=5432, ssl=True))\n', hint: 'Place * before port.' },
    relatedLessonIds: ['py-partial-reduce-066'],
  },
  {
    id: 'py-partial-reduce-066',
    title: 'functools.partial & functools.reduce',
    topic: 'Functional Python',
    estimatedMinutes: 14,
    description: 'Pre-bind function arguments with partial() and fold sequences with reduce().',
    objectives: ['Specialize functions with functools.partial', 'Aggregate values with functools.reduce'],
    concept: `### 1. Mental Model: Pre-Binding Arguments & Folding Sequences
\`functools.partial\` freezes one or more arguments of a function to produce a simpler specialized callable. \`functools.reduce\` folds a sequence pairwise from left to right into a single value.

### 2. Step-by-Step Mechanics
- **\`partial(fn, *args, **kwargs)\`:** Stores preset arguments and merges them with new arguments when called.
- **\`reduce(fn, seq, initial)\`:** Computes \`fn(fn(initial, seq[0]), seq[1])...\`.

### 3. Execution Trace Walkthrough
1. \`parse_binary = partial(int, base=2)\`.
2. \`parse_binary("10110")\` calls \`int("10110", base=2)\` -> returns \`22\`.

### 4. Best Practices & Pitfalls
- **Always pass an \`initial\` value to \`reduce()\`** so empty lists don’t crash with \`TypeError\`.`,
    syntax: `\`\`\`python
from functools import partial
base2 = partial(int, base=2)
\`\`\``,
    realWorldExample: 'Creating specialized parsers, loggers, or retry helpers with preset defaults.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Specialized Hex & Binary Parsers',
        scenario: 'Binding base=16 to int() using partial().',
        code: `from functools import partial\nfrom_hex = partial(int, base=16)\nprint("0xFF ->", from_hex("FF"))`,
        output: '0xFF -> 255',
      },
      {
        title: 'Real-Time Example 2: Safe Nested Dict Lookup',
        scenario: 'Using reduce() to walk a path of keys in a config dict.',
        code: `from functools import reduce\ncfg = {"app": {"db": {"port": 5432}}}\nport = reduce(lambda d, k: d.get(k, {}), ["app", "db", "port"], cfg)\nprint("Port:", port)`,
        output: 'Port: 5432',
      },
    ],
    runnableCode: `from functools import partial, reduce\n\nparse_binary = partial(int, base=2)\nprint("10110 in decimal:", parse_binary("10110"))\n\nproduct = reduce(lambda acc, x: acc * x, [2, 3, 4, 5], 1)\nprint("Product:", product)\n`,
    expectedOutput: '10110 in decimal: 22\nProduct: 120',
    commonMistakes: ['Calling reduce() on an empty list without an initializer raises TypeError.'],
    exercise: { prompt: 'Use partial(round, ndigits=2) to round 3.14159.', starterCode: 'from functools import partial\nround2 = partial(round, ndigits=2)\nprint(round2(3.14159))\n', hint: 'partial(round, ndigits=2)' },
    relatedLessonIds: ['py-collections-deque-067'],
  },
  {
    id: 'py-collections-deque-067',
    title: 'collections.deque & Sliding Buffers',
    topic: 'Modules',
    estimatedMinutes: 13,
    description: 'Use double-ended queues with maxlen for fixed-size history and O(1) pops from both ends.',
    objectives: ['Use appendleft() and popleft()', 'Maintain bounded history with deque(maxlen=N)'],
    concept: `### 1. Mental Model: O(1) Double-Ended Queues & Rolling Buffers
A Python \`list\` is fast at the right end, but \`list.pop(0)\` shifts every remaining element in **O(n)** time. \`collections.deque\` is a doubly-linked block queue offering **O(1)** operations at **both** ends.

### 2. Step-by-Step Mechanics
- **Queue ops:** \`append()\` + \`popleft()\` for FIFO queues; \`appendleft()\` + \`pop()\` for reverse.
- **Bounded history (\`maxlen=N\`):** Automatically drops the oldest item when a new item exceeds \`maxlen\`.

### 3. Execution Trace Walkthrough
With \`recent = deque(maxlen=3)\`:
1. Append \`"boot"\`, \`"auth"\`, \`"query"\` -> \`["boot", "auth", "query"]\`.
2. Append \`"render"\` -> \`"boot"\` is evicted automatically -> \`["auth", "query", "render"]\`.

### 4. Best Practices & Pitfalls
- **Use \`deque\` for BFS and sliding windows**—never \`list.pop(0)\` in performance-critical loops.`,
    syntax: `\`\`\`python
from collections import deque
recent = deque(maxlen=3)
\`\`\``,
    realWorldExample: 'Keeping the last 5 visited pages or last 100 server log lines in memory.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: FIFO Print Job Queue',
        scenario: 'Processing queued tasks in strict arrival order with popleft().',
        code: `from collections import deque\njobs = deque(["invoice.pdf", "report.csv"])\nwhile jobs:\n    print("Printing:", jobs.popleft())`,
        output: 'Printing: invoice.pdf | Printing: report.csv',
      },
      {
        title: 'Real-Time Example 2: Last 3 Search Queries',
        scenario: 'Using maxlen=3 to cap search history automatically.',
        code: `from collections import deque\nhistory = deque(maxlen=3)\nfor q in ["loops", "dicts", "async", "pyodide"]:\n    history.append(q)\nprint("Recent:", list(history))`,
        output: "Recent: ['dicts', 'async', 'pyodide']",
      },
    ],
    runnableCode: `from collections import deque\n\nrecent_logs = deque(maxlen=3)\nfor event in ["boot", "auth", "query", "render", "logout"]:\n    recent_logs.append(event)\nprint("Last 3 events:", list(recent_logs))\n`,
    expectedOutput: "Last 3 events: ['query', 'render', 'logout']",
    commonMistakes: ['Indexing the middle of a deque is O(n); use it for ends, not random access.'],
    exercise: { prompt: 'Create a deque(maxlen=2), append 10, 20, 30, and print list(d).', starterCode: 'from collections import deque\nd = deque(maxlen=2)\nfor x in [10, 20, 30]: d.append(x)\nprint(list(d))\n', hint: 'deque(maxlen=2)' },
    relatedLessonIds: ['py-defaultdict-counter-068'],
  },
  {
    id: 'py-defaultdict-counter-068',
    title: 'Grouping & Counting with defaultdict & Counter',
    topic: 'Modules',
    estimatedMinutes: 14,
    description: 'Write bug-free frequency counters and inverted indexes using collections.',
    objectives: ['Group values with defaultdict(list)', 'Combine Counters with + and -'],
    concept: `### 1. Mental Model: Zero-Boilerplate Grouping & Frequency Counting
\`defaultdict\` and \`Counter\` eliminate repetitive \`if key not in d:\` checks when grouping records or counting frequencies.

### 2. Step-by-Step Mechanics
- **\`defaultdict(list)\`:** Calls \`list()\` automatically the first time a missing key is accessed.
- **\`Counter(seq)\`:** Tallies occurrences in O(n) and provides \`.most_common(k)\`, \`+\`, and \`-\` multiset math.

### 3. Execution Trace Walkthrough
1. \`index = defaultdict(list)\`.
2. \`index["python"].append(1)\` -> \`"python"\` missing, auto-creates \`[]\`, appends \`1\` -> \`[1]\`.
3. \`index["python"].append(2)\` -> appends \`2\` -> \`[1, 2]\`.

### 4. Best Practices & Pitfalls
- **Peek without mutating:** \`d[missing]\` on a \`defaultdict\` inserts a new entry; use \`d.get(missing)\` when you only want to read.`,
    syntax: `\`\`\`python
from collections import defaultdict
index = defaultdict(list)
\`\`\``,
    realWorldExample: 'Building a search inverted index mapping words to document IDs.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Top HTTP Error Codes',
        scenario: 'Finding the 2 most frequent error codes in server logs.',
        code: `from collections import Counter\ncodes = [500, 404, 500, 429, 404, 500]\nprint("Top 2:", Counter(codes).most_common(2))`,
        output: 'Top 2: [(500, 3), (404, 2)]',
      },
      {
        title: 'Real-Time Example 2: Grouping Orders by Customer',
        scenario: 'Collecting order IDs per customer with defaultdict(list).',
        code: `from collections import defaultdict\norders = [("ada", 101), ("bob", 102), ("ada", 103)]\nby_user = defaultdict(list)\nfor u, oid in orders: by_user[u].append(oid)\nprint(dict(by_user))`,
        output: "{'ada': [101, 103], 'bob': [102]}",
      },
    ],
    runnableCode: `from collections import defaultdict, Counter\n\ndocs = {1: "python web api", 2: "python data science", 3: "web api design"}\nindex = defaultdict(list)\nfor doc_id, text in docs.items():\n    for word in text.split():\n        index[word].append(doc_id)\n\nprint("Docs with 'python':", index["python"])\nprint("Top words:", Counter(" ".join(docs.values()).split()).most_common(3))\n`,
    expectedOutput: "Docs with 'python': [1, 2]\nTop words: [('python', 2), ('web', 2), ('api', 2)]",
    commonMistakes: ['Accessing a missing key on a defaultdict creates it—use .get() if you only want to peek.'],
    exercise: { prompt: 'Group words ["ant", "apple", "bat", "ball"] by first letter using defaultdict(list).', starterCode: 'from collections import defaultdict\ng = defaultdict(list)\nfor w in ["ant", "apple", "bat", "ball"]:\n    g[w[0]].append(w)\nprint(dict(g))\n', hint: 'Key by w[0].' },
    relatedLessonIds: ['py-datetime-parsing-069'],
  },
  {
    id: 'py-datetime-parsing-069',
    title: 'Parsing & Formatting Dates with strptime/strftime',
    topic: 'Modules',
    estimatedMinutes: 13,
    description: 'Convert ISO timestamps and human dates safely with datetime.',
    objectives: ['Parse strings with datetime.strptime()', 'Format dates with strftime()'],
    concept: `### 1. Mental Model: Converting Between Text Timestamps & Date Objects
Dates stored as strings cannot be subtracted or compared reliably across month boundaries. \`strptime\` parses text into a \`datetime\` object; \`strftime\` formats a \`datetime\` back into text.

### 2. Step-by-Step Mechanics
- **\`datetime.strptime(s, fmt)\`:** Parses formatted strings using directives (\`%Y\` year, \`%m\` month, \`%d\` day, \`%H\` hour, \`%M\` minute).
- **\`datetime.fromisoformat(s)\`:** Fast built-in parser for ISO-8601 strings (\`"2026-12-19T10:30:00"\`).
- **Subtraction:** \`dt2 - dt1\` returns a \`timedelta\` with \`.days\` and \`.total_seconds()\`.

### 3. Execution Trace Walkthrough
1. Parse \`"2026-12-19 09:30"\` and \`"2026-12-19 11:45"\`.
2. Subtract -> \`timedelta(seconds=8100)\` -> \`8100 // 60 = 135\` minutes.

### 4. Best Practices & Pitfalls
- **Watch case:** \`%m\` is month (01–12); \`%M\` is minute (00–59).`,
    syntax: `\`\`\`python
from datetime import datetime
dt = datetime.strptime("2026-12-19", "%Y-%m-%d")
\`\`\``,
    realWorldExample: 'Computing SLA turnaround times and formatting invoice dates.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: ISO Timestamp Parsing',
        scenario: 'Parsing an ISO-8601 timestamp from a JSON API.',
        code: `from datetime import datetime\ndt = datetime.fromisoformat("2026-12-19T14:30:00")\nprint(dt.strftime("%d %b %Y, %I:%M %p"))`,
        output: '19 Dec 2026, 02:30 PM',
      },
      {
        title: 'Real-Time Example 2: Ticket SLA Duration',
        scenario: 'Measuring hours elapsed between ticket open and close.',
        code: `from datetime import datetime\nt1 = datetime.strptime("2026-12-19 08:00", "%Y-%m-%d %H:%M")\nt2 = datetime.strptime("2026-12-19 10:30", "%Y-%m-%d %H:%M")\nprint("Hours:", (t2 - t1).total_seconds() / 3600)`,
        output: 'Hours: 2.5',
      },
    ],
    runnableCode: `from datetime import datetime\n\ncreated = datetime.strptime("2026-12-19 09:30", "%Y-%m-%d %H:%M")\nresolved = datetime.strptime("2026-12-19 11:45", "%Y-%m-%d %H:%M")\nmins = int((resolved - created).total_seconds() // 60)\nprint("Resolved on:", resolved.strftime("%b %d, %Y at %I:%M %p"))\nprint("Resolution time:", mins, "minutes")\n`,
    expectedOutput: 'Resolved on: Dec 19, 2026 at 11:45 AM\nResolution time: 135 minutes',
    commonMistakes: ['Confusing %m (month) with %M (minute).'],
    exercise: { prompt: 'Parse "2026-07-04" and print its weekday name using %A.', starterCode: 'from datetime import datetime\ndt = datetime.strptime("2026-07-04", "%Y-%m-%d")\nprint(dt.strftime("%A"))\n', hint: 'Use %A in strftime.' },
    relatedLessonIds: ['py-recursion-memo-070'],
  },
  {
    id: 'py-recursion-memo-070',
    title: 'Recursion Trees & Tailored Base Cases',
    topic: 'Recursion',
    estimatedMinutes: 15,
    description: 'Traverse nested JSON/folder trees recursively to compute total size or search keys.',
    objectives: ['Write recursive tree traversals', 'Accumulate results across nested dicts'],
    concept: `### 1. Mental Model: Mirroring Tree-Shaped Data With Recursion
When data is nested to an unknown depth (folders inside folders, nested JSON menus, threaded comments), fixed \`for\` loops cannot reach every level. A recursive function handles arbitrary depth naturally.

### 2. Step-by-Step Mechanics
- **Type-based base case:** \`if isinstance(node, int): return node\` stops when reaching a file/leaf.
- **Recursive aggregation:** \`sum(folder_size(c) for c in node.values())\` combines all child subtrees.

### 3. Execution Trace Walkthrough
1. \`folder_size(fs)\` recurses into \`"src"\` and \`"README.md"\` (\`30\`).
2. \`"src"\` recurses into \`"app.py"\` (\`120\`) and \`"utils"\` (\`45 + 80 = 125\`).
3. Returns \`120 + 125 + 30 = 275\`.

### 4. Best Practices & Pitfalls
- **Always handle unexpected leaf types** (e.g. \`None\` or \`str\`) so \`.values()\` never raises \`AttributeError\`.`,
    syntax: `\`\`\`python
def total_size(node):
    if isinstance(node, int): return node
    return sum(total_size(v) for v in node.values())
\`\`\``,
    realWorldExample: 'Calculating total disk usage of a nested folder structure.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Finding All Keys in Nested JSON',
        scenario: 'Collecting every "error" string buried at any depth in an API response.',
        code: `def find_errors(obj):\n    if isinstance(obj, dict):\n        res = [obj["error"]] if "error" in obj else []\n        for v in obj.values(): res.extend(find_errors(v))\n        return res\n    return []\nprint(find_errors({"auth": {"error": "expired"}, "db": {"ok": True}}))`,
        output: "['expired']",
      },
      {
        title: 'Real-Time Example 2: Counting Files in a Directory Tree',
        scenario: 'Counting leaf entries inside nested folders.',
        code: `tree = {"src": {"a.py": 1, "sub": {"b.py": 1}}, "README": 1}\ndef count_files(n): return 1 if isinstance(n, int) else sum(count_files(v) for v in n.values())\nprint("Files:", count_files(tree))`,
        output: 'Files: 3',
      },
    ],
    runnableCode: `fs = {\n    "src": {"app.py": 120, "utils": {"math.py": 45, "io.py": 80}},\n    "README.md": 30,\n}\n\ndef folder_size(node):\n    if isinstance(node, int):\n        return node\n    return sum(folder_size(child) for child in node.values())\n\nprint("Total project size (KB):", folder_size(fs))\n`,
    expectedOutput: 'Total project size (KB): 275',
    commonMistakes: ['Forgetting to check the leaf base case causes AttributeError on .values().'],
    exercise: { prompt: 'Compute folder_size(fs["src"]) and print it.', starterCode: 'fs = {"src": {"a.py": 10, "b.py": 25}}\ndef sz(n): return n if isinstance(n, int) else sum(sz(v) for v in n.values())\nprint(sz(fs["src"]))\n', hint: 'Call sz(fs["src"]).' },
    relatedLessonIds: ['py-exceptions-012'],
  },
];
