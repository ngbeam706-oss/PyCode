import { LEVEL7_EXTRA } from './level7_extra.js';

export const LESSONS = [
  {
    id: 'py-json-020',
    title: 'Working with JSON Data',
    topic: 'JSON',
    estimatedMinutes: 12,
    description: 'Serialize and parse JSON payloads with json.dumps() and json.loads().',
    objectives: ['Parse JSON strings into Python dicts', 'Serialize dicts with pretty indentation'],
    concept: `### 1. Mental Model: Universal Web Data Interchange
JSON (JavaScript Object Notation) is the standard wire format for REST APIs and config files. Python’s \`json\` module translates seamlessly between JSON text and native Python \`dict\`/\`list\`/\`bool\`/\`None\` values.

### 2. Step-by-Step Mechanics
- **\`json.loads(text)\`:** Parses JSON text into Python (\`true -> True\`, \`null -> None\`).
- **\`json.dumps(obj, indent=2)\`:** Serializes Python into formatted JSON text.
- **Strict syntax:** JSON requires double quotes \`"\` and forbids trailing commas.

### 3. Execution Trace Walkthrough
1. \`json.loads('{"course": "PythonLab", "modules": 8}')\` -> Python \`dict\`.
2. \`data["course"]\` -> \`"PythonLab"\`.
3. \`json.dumps(data, indent=2)\` -> pretty-printed JSON string.

### 4. Best Practices & Pitfalls
- **Wrap untrusted JSON** in \`try / except json.JSONDecodeError:\` to avoid crashes on malformed responses.`,
    syntax: `\`\`\`python
import json
data = json.loads('{"ok": true}')
\`\`\``,
    realWorldExample: 'Reading API responses and writing configuration files.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Parsing an API Response',
        scenario: 'Extracting user info and status from a JSON API string.',
        code: `import json\nresp = '{"ok": true, "user": {"name": "Ada", "tier": "pro"}}'\ndata = json.loads(resp)\nprint(data["user"]["name"], "-> ok:", data["ok"])`,
        output: 'Ada -> ok: True',
      },
      {
        title: 'Real-Time Example 2: Pretty-Printing Config JSON',
        scenario: 'Formatting a Python dict with sorted keys for readable output.',
        code: `import json\ncfg = {"port": 8080, "debug": False}\nprint(json.dumps(cfg, indent=2, sort_keys=True))`,
        output: '{\n  "debug": false,\n  "port": 8080\n}',
      },
    ],
    runnableCode: `import json\npayload = '{"course": "PythonLab", "modules": 8}'\ndata = json.loads(payload)\nprint("Course:", data["course"])\nprint(json.dumps(data, indent=2))\n`,
    expectedOutput: 'Course: PythonLab\n{\n  "course": "PythonLab",\n  "modules": 8\n}',
    commonMistakes: ['JSON requires double quotes around keys and strings, unlike Python dicts which allow single quotes.'],
    exercise: {
      prompt: 'Convert {"status": "ready", "count": 3} to a JSON string and print it.',
      starterCode: 'import json\nobj = {"status": "ready", "count": 3}\nprint(json.dumps(obj))\n',
      hint: 'Use json.dumps(obj).',
    },
    relatedLessonIds: ['py-automation-021'],
  },
  {
    id: 'py-automation-021',
    title: 'Scripting & Data Pipelines',
    topic: 'Automation',
    estimatedMinutes: 14,
    description: 'Aggregate, clean, and summarize structured records in Python.',
    objectives: ['Use collections.Counter and defaultdict', 'Build clean transformation pipelines'],
    concept: `### 1. Mental Model: Extract -> Transform -> Aggregate Pipelines
Automation scripts turn raw, noisy event streams into actionable summaries. Structuring scripts as clean **Extract -> Transform -> Aggregate** stages keeps them fast and easy to maintain.

### 2. Step-by-Step Mechanics
- **Transform:** Normalize strings (\`.strip().lower()\`) and filter invalid entries.
- **Aggregate:** Use \`Counter\` for frequencies and \`defaultdict\` for grouped totals in a single O(n) pass.

### 3. Execution Trace Walkthrough
\`Counter(["login", "run", "run", "submit", "run"]).most_common(2)\`:
1. Tallies counts: \`run: 3, login: 1, submit: 1\`.
2. Returns top 2: \`[('run', 3), ('login', 1)]\`.

### 4. Best Practices & Pitfalls
- **Keep transformations pure** so each pipeline step can be tested independently.`,
    syntax: `\`\`\`python
from collections import Counter
Counter(["a", "b", "a"])
\`\`\``,
    realWorldExample: 'Summarizing sales by category or counting log events.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: API Endpoint Hit Counter',
        scenario: 'Finding the top 2 busiest routes from access logs.',
        code: `from collections import Counter\nhits = ["/home", "/api/users", "/home", "/api/orders", "/home"]\nprint("Top routes:", Counter(hits).most_common(2))`,
        output: "Top routes: [('/home', 3), ('/api/users', 1)]",
      },
      {
        title: 'Real-Time Example 2: Cleaning & Deduplicating Emails',
        scenario: 'Normalizing a raw signup list in one pipeline.',
        code: `raw = ["  Ada@Co.com", "bob@co.com ", "ada@co.com"]\nclean = sorted({e.strip().lower() for e in raw})\nprint("Clean list:", clean)`,
        output: "Clean list: ['ada@co.com', 'bob@co.com']",
      },
    ],
    runnableCode: `from collections import Counter\nevents = ["login", "run", "run", "submit", "run"]\ncounts = Counter(events)\nprint("Most common:", counts.most_common(2))\n`,
    expectedOutput: "Most common: [('run', 3), ('login', 1)]",
    commonMistakes: ['Mutating a list while iterating over it directly can skip elements.'],
    exercise: {
      prompt: 'Count character frequencies in "banana" using Counter.',
      starterCode: 'from collections import Counter\nprint(dict(Counter("banana")))\n',
      hint: 'Pass "banana" directly to Counter().',
    },
    relatedLessonIds: ['py-csv-reports-032'],
  },
  {
    id: 'py-csv-reports-032',
    title: 'Parsing CSV & Generating Reports',
    topic: 'Data Processing',
    estimatedMinutes: 15,
    description: 'Parse tabular CSV data with csv.DictReader and summarize revenue by category.',
    objectives: [
      'Read CSV text streams using io.StringIO and csv.DictReader',
      'Aggregate metrics using defaultdict',
    ],
    concept: `### 1. Mental Model: Safe Tabular Parsing vs. Fragile split(",")
Splitting CSV lines with \`line.split(",")\` breaks immediately when a cell contains a quoted comma like \`"Keyboard, Mechanical"\`. \`csv.DictReader\` handles quotes, escaping, and header mapping automatically.

### 2. Step-by-Step Mechanics
- **Header-keyed rows:** Each row is yielded as a \`dict\` (\`row["category"]\`, \`row["amount"]\`).
- **String values:** All CSV fields arrive as \`str\`—cast numeric columns explicitly with \`float()\` or \`int()\`.
- **In-memory streams:** Wrap CSV text in \`io.StringIO(text)\` to feed \`DictReader\`.

### 3. Execution Trace Walkthrough
1. Reads row \`101,Electronics,299.50\` -> \`{"order_id": "101", "category": "Electronics", "amount": "299.50"}\`.
2. Adds \`float("299.50")\` into \`revenue_by_cat["Electronics"]\`.

### 4. Best Practices & Pitfalls
- **Always use \`csv.DictReader\`** (never manual \`.split(",")\`) for real CSV data.`,
    syntax: `\`\`\`python
import csv, io
reader = csv.DictReader(io.StringIO(csv_text))
\`\`\``,
    realWorldExample: 'Summarizing daily sales exports or server metrics into a category breakdown.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Handling Quoted Commas Safely',
        scenario: 'Parsing product names that contain commas inside quotes.',
        code: `import csv, io\ntext = 'item,price\\n"Keyboard, Mechanical",79.99'\nfor row in csv.DictReader(io.StringIO(text)):\n    print(row["item"], "->", float(row["price"]))`,
        output: 'Keyboard, Mechanical -> 79.99',
      },
      {
        title: 'Real-Time Example 2: Counting Active Users in CSV',
        scenario: 'Filtering CSV rows by status column.',
        code: `import csv, io\ntext = "user,active\\nada,true\\nbob,false\\ncara,true"\nactive = [r["user"] for r in csv.DictReader(io.StringIO(text)) if r["active"] == "true"]\nprint("Active:", active)`,
        output: "Active: ['ada', 'cara']",
      },
    ],
    runnableCode: `# Real-time example: Sales CSV Summary Report\nimport csv\nimport io\nfrom collections import defaultdict\n\ncsv_data = """order_id,category,amount\n101,Electronics,299.50\n102,Books,24.00\n103,Electronics,120.00\n104,Books,18.50\n"""\n\nrevenue_by_cat = defaultdict(float)\nfor row in csv.DictReader(io.StringIO(csv_data)):\n    revenue_by_cat[row["category"]] += float(row["amount"])\n\nfor cat, total in sorted(revenue_by_cat.items()):\n    print(f"{cat}: \${total:.2f}")\n`,
    expectedOutput: 'Books: $42.50\nElectronics: $419.50',
    commonMistakes: [
      'Forgetting that csv.DictReader values are always strings—convert numeric fields with int() or float().',
    ],
    exercise: {
      prompt: 'Count how many rows have status == "OK" in the CSV string below.',
      starterCode: 'import csv, io\ndata = "id,status\\n1,OK\\n2,FAIL\\n3,OK\\n"\n# Count OK rows\nok_count = sum(1 for r in csv.DictReader(io.StringIO(data)) if r["status"] == "OK")\nprint(ok_count)\n',
      hint: 'Use csv.DictReader(io.StringIO(data)).',
    },
    relatedLessonIds: ['py-statistics-048'],
  },
  ...LEVEL7_EXTRA,
];
