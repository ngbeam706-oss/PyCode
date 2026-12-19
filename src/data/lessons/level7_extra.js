export const LEVEL7_EXTRA = [
  {
    id: 'py-statistics-048',
    title: 'Metrics & Analytics with statistics',
    topic: 'Analytics',
    estimatedMinutes: 13,
    description: 'Compute mean, median, standard deviation, and percentiles on telemetry data.',
    objectives: [
      'Use statistics.mean, median, and stdev',
      'Detect latency spikes in response-time arrays',
    ],
    concept: `### 1. Mental Model: Descriptive Metrics Without Heavy Dependencies
Before reaching for NumPy or pandas, Python’s built-in \`statistics\` module computes \`mean\`, \`median\`, \`stdev\`, and \`quantiles\` cleanly on standard lists.

### 2. Step-by-Step Mechanics
- **Mean vs. Median:** A single 5,000ms timeout spike skews \`mean\` heavily, while \`median\` shows what typical users experience.
- **\`quantiles(data, n=20)\`:** Splits data into 5% buckets so \`[-1]\` approximates p95 latency.

### 3. Execution Trace Walkthrough
For \`latencies_ms = [42, 38, 45, 51, 39, 44, 310]\`:
1. \`mean\` = \`81.3 ms\` (pulled up by \`310\`).
2. \`median\` = \`44.0 ms\` (unaffected by the spike!).
3. Spike detector \`x > median * 2\` flags \`[310]\`.

### 4. Best Practices & Pitfalls
- **Guard empty lists:** \`statistics.mean([])\` raises \`StatisticsError\`.`,
    syntax: `\`\`\`python
import statistics
statistics.median([12, 15, 200])
\`\`\``,
    realWorldExample: 'Summarizing API response latencies (mean vs. median) and flagging outlier requests.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: P95 Latency Percentile',
        scenario: 'Computing the 95th percentile response time with quantiles().',
        code: `import statistics\nlat = [20, 22, 25, 28, 30, 32, 35, 40, 120, 250]\np95 = statistics.quantiles(lat, n=20)[-1]\nprint("Approx p95:", p95, "ms")`,
        output: 'Approx p95: 315.0 ms',
      },
      {
        title: 'Real-Time Example 2: Mean vs Median Outlier Guard',
        scenario: 'Seeing how one slow request distorts mean but not median.',
        code: `import statistics\nsamples = [10, 12, 11, 13, 500]\nprint("Mean:", statistics.mean(samples), "| Median:", statistics.median(samples))`,
        output: 'Mean: 109.2 | Median: 12',
      },
    ],
    runnableCode: `# Real-time example: API Latency Report\nimport statistics\n\nlatencies_ms = [42, 38, 45, 51, 39, 44, 310]\nmean_val = statistics.mean(latencies_ms)\nmedian_val = statistics.median(latencies_ms)\nstd_val = statistics.stdev(latencies_ms)\n\nprint(f"Mean: {mean_val:.1f} ms | Median: {median_val:.1f} ms | StdDev: {std_val:.1f} ms")\noutliers = [x for x in latencies_ms if x > median_val * 2]\nprint("Latency spikes:", outliers)\n`,
    expectedOutput: 'Mean: 81.3 ms | Median: 44.0 ms | StdDev: 100.9 ms\nLatency spikes: [310]',
    commonMistakes: ['Calling statistics.mean([]) on an empty list raises StatisticsError.'],
    exercise: {
      prompt: 'Compute the median of [10, 20, 30, 40, 1000] using statistics.median.',
      starterCode: 'import statistics\nprint(statistics.median([10, 20, 30, 40, 1000]))\n',
      hint: 'Pass the list to statistics.median().',
    },
    relatedLessonIds: ['py-inmemory-files-049'],
  },
  {
    id: 'py-inmemory-files-049',
    title: 'In-Memory Streams with io.StringIO',
    topic: 'Streams',
    estimatedMinutes: 12,
    description: 'Read and write file-like text buffers in memory for testing and browser execution.',
    objectives: [
      'Write text to io.StringIO buffers',
      'Reset stream cursor with .seek(0) before reading',
    ],
    concept: `### 1. Mental Model: File Objects Living Completely in RAM
\`io.StringIO\` implements Python’s full text-file interface (\`.write()\`, \`.read()\`, \`.seek()\`) in memory. Libraries like \`csv\` or \`json\` can read/write to it without touching disk—ideal for browser runtimes and unit tests.

### 2. Step-by-Step Mechanics
- **Cursor position:** Writing moves the cursor to the end; call \`buf.seek(0)\` before \`.read()\`, or call \`buf.getvalue()\` at any time.
- **Context manager:** Supports \`with io.StringIO() as buf:\` cleanly.

### 3. Execution Trace Walkthrough
1. \`buffer = io.StringIO()\` creates an empty in-memory text stream.
2. \`csv.writer(buffer)\` writes CSV rows into \`buffer\`.
3. \`buffer.getvalue()\` returns the full formatted CSV string.

### 4. Best Practices & Pitfalls
- **Calling \`.read()\` without \`.seek(0)\`** returns \`""\` because the cursor is at EOF.`,
    syntax: `\`\`\`python
buf = io.StringIO()
buf.write("line 1\\n")
buf.seek(0)
\`\`\``,
    realWorldExample: 'Generating downloadable CSV/report exports in memory without touching disk.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Capturing stdout in Tests',
        scenario: 'Redirecting print() output into a StringIO buffer.',
        code: `import io, contextlib\nbuf = io.StringIO()\nwith contextlib.redirect_stdout(buf):\n    print("Captured line")\nprint("Got:", buf.getvalue().strip())`,
        output: 'Got: Captured line',
      },
      {
        title: 'Real-Time Example 2: Rewinding with seek(0)',
        scenario: 'Writing lines then iterating them like an open file.',
        code: `import io\nf = io.StringIO()\nf.write("row1\\nrow2\\n")\nf.seek(0)\nprint([line.strip() for line in f])`,
        output: "['row1', 'row2']",
      },
    ],
    runnableCode: `import io\nimport csv\n\nbuffer = io.StringIO()\nwriter = csv.writer(buffer)\nwriter.writerow(["user", "score"])\nwriter.writerow(["Ada", 99])\nwriter.writerow(["Bob", 88])\n\nprint(buffer.getvalue())\n`,
    expectedOutput: 'user,score\nAda,99\nBob,88',
    commonMistakes: ['Calling .read() without .seek(0) returns "" because the cursor is at the end of the buffer.'],
    exercise: {
      prompt: 'Write "hello\\nworld" to a StringIO buffer and print .getvalue().',
      starterCode: 'import io\nbuf = io.StringIO()\nbuf.write("hello\\nworld")\nprint(buf.getvalue())\n',
      hint: 'Use buf.write(...) and buf.getvalue().',
    },
    relatedLessonIds: ['py-json-nested-089'],
  },
  {
    id: 'py-json-nested-089',
    title: 'Transforming Nested API JSON Payloads',
    topic: 'JSON',
    estimatedMinutes: 14,
    description: 'Extract, flatten, and normalize nested REST API responses into clean tables.',
    objectives: ['Safely traverse nested JSON dicts', 'Handle missing optional fields gracefully'],
    concept: `### 1. Mental Model: Defensive Traversal of Real-World JSON Envelopes
Production APIs wrap records in nested objects and omit optional fields (or send \`null\` / \`None\`). Chaining \`.get(key, {})\` lets you extract deeply nested values without \`KeyError\`.

### 2. Step-by-Step Mechanics
- **Missing key:** \`item.get("meta", {}).get("city", "N/A")\` safely returns \`"N/A"\`.
- **Explicit \`null\` key:** If \`"meta": null\` is present, \`.get("meta", {})\` returns \`None\`! Guard with \`(item.get("meta") or {}).get("city", "N/A")\`.

### 3. Execution Trace Walkthrough
1. Item 1 \`{"id": 1, "meta": {"city": "Hyderabad"}}\` -> \`"Hyderabad"\`.
2. Item 2 \`{"id": 2}\` -> \`item.get("meta", {})\` returns \`{}\` -> \`.get("city", "N/A")\` returns \`"N/A"\`.

### 4. Best Practices & Pitfalls
- **Use \`(d.get("k") or {})\`** when APIs may send explicit \`null\` values.`,
    syntax: `\`\`\`python
city = user.get("address", {}).get("city", "Unknown")
\`\`\``,
    realWorldExample: 'Normalizing GitHub or Stripe API webhook JSON payloads.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Flattening Stripe-Style Event',
        scenario: 'Extracting customer email and amount from a nested webhook.',
        code: `evt = {"data": {"object": {"amount": 2500, "customer": {"email": "a@b.com"}}}}\nobj = evt.get("data", {}).get("object", {})\nprint(obj.get("customer", {}).get("email"), obj.get("amount", 0) / 100)`,
        output: 'a@b.com 25.0',
      },
      {
        title: 'Real-Time Example 2: Guarding None Sub-Objects',
        scenario: 'Using (obj.get("meta") or {}) when a key exists with value null.',
        code: `item = {"id": 5, "meta": None}\ncity = (item.get("meta") or {}).get("city", "Unknown")\nprint("City:", city)`,
        output: 'City: Unknown',
      },
    ],
    runnableCode: `import json\n\nraw = '{"items":[{"id":1,"meta":{"city":"Hyderabad"}},{"id":2}]}'\npayload = json.loads(raw)\nnormalized = [\n    {"id": item["id"], "city": item.get("meta", {}).get("city", "N/A")}\n    for item in payload.get("items", [])\n]\nprint(normalized)\n`,
    expectedOutput: "[{'id': 1, 'city': 'Hyderabad'}, {'id': 2, 'city': 'N/A'}]",
    commonMistakes: ['Calling item["meta"]["city"] directly crashes when "meta" is omitted.'],
    exercise: { prompt: 'Safely read user.get("profile", {}).get("bio", "No bio") from {"id": 1}.', starterCode: 'user = {"id": 1}\nprint(user.get("profile", {}).get("bio", "No bio"))\n', hint: 'Chain .get("profile", {}).get("bio", "No bio").' },
    relatedLessonIds: ['py-url-parsing-090'],
  },
  {
    id: 'py-url-parsing-090',
    title: 'Parsing URLs & Query Strings (urllib.parse)',
    topic: 'Web Concepts',
    estimatedMinutes: 13,
    description: 'Inspect URLs, parse query parameters, and build safe encoded URLs with urllib.parse.',
    objectives: ['Parse URLs with urlparse()', 'Build query strings with urlencode()'],
    concept: `### 1. Mental Model: Structured URL Decomposition & Safe Encoding
Building URLs with string concatenation breaks on spaces, \`&\`, and \`?\`. \`urllib.parse\` splits URLs into structured components and percent-encodes query parameters safely.

### 2. Step-by-Step Mechanics
- **\`urlparse(url)\`:** Splits into \`.scheme\`, \`.netloc\`, \`.path\`, \`.query\`.
- **\`parse_qs(query)\`:** Parses query params into a dict of **lists** (since keys like \`?tag=a&tag=b\` can repeat).
- **\`urlencode(params)\`:** Encodes spaces as \`+\` or \`%20\` and escapes special symbols.

### 3. Execution Trace Walkthrough
1. \`urlparse("https://pythonlab.dev/dsa?category=Graphs&difficulty=Hard")\`.
2. \`parse_qs(parsed.query)\` -> \`{'category': ['Graphs'], 'difficulty': ['Hard']}\`.
3. \`urlencode({"q": "two sum", "page": 2})\` -> \`"q=two+sum&page=2"\`.

### 4. Best Practices & Pitfalls
- **Never hand-concatenate query parameters**—always use \`urlencode()\`.`,
    syntax: `\`\`\`python
from urllib.parse import urlparse, parse_qs, urlencode
\`\`\``,
    realWorldExample: 'Building search API URLs and extracting UTM tracking parameters.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Extracting UTM Campaign Params',
        scenario: 'Reading marketing attribution parameters from a landing URL.',
        code: `from urllib.parse import urlparse, parse_qs\nu = "https://site.com/?utm_source=docs&tag=py"\nprint(parse_qs(urlparse(u).query))`,
        output: "{'utm_source': ['docs'], 'tag': ['py']}",
      },
      {
        title: 'Real-Time Example 2: Safe Search API Query',
        scenario: 'Encoding user search text with spaces and symbols.',
        code: `from urllib.parse import urlencode\nprint("https://api.dev/search?" + urlencode({"q": "c++ & python", "limit": 10}))`,
        output: 'https://api.dev/search?q=c%2B%2B+%26+python&limit=10',
      },
    ],
    runnableCode: `from urllib.parse import urlparse, parse_qs, urlencode\n\nurl = "https://pythonlab.dev/dsa?category=Graphs&difficulty=Hard"\nparsed = urlparse(url)\nparams = parse_qs(parsed.query)\nprint("Path:", parsed.path, "| Params:", params)\n\nquery = urlencode({"q": "two sum", "page": 2})\nprint("Encoded:", f"/search?{query}")\n`,
    expectedOutput: "Path: /dsa | Params: {'category': ['Graphs'], 'difficulty': ['Hard']}\nEncoded: /search?q=two+sum&page=2",
    commonMistakes: ['Remember parse_qs returns a list of values per key because query keys can repeat.'],
    exercise: { prompt: 'Encode {"lang": "python 3", "sort": "asc"} using urlencode.', starterCode: 'from urllib.parse import urlencode\nprint(urlencode({"lang": "python 3", "sort": "asc"}))\n', hint: 'Call urlencode(dict).' },
    relatedLessonIds: ['py-hashing-091'],
  },
  {
    id: 'py-hashing-091',
    title: 'Checksums & Hashing with hashlib',
    topic: 'Security & Integrity',
    estimatedMinutes: 13,
    description: 'Compute deterministic SHA-256 digests for file integrity and cache keys.',
    objectives: ['Encode strings to UTF-8 bytes before hashing', 'Generate hex digests with hashlib.sha256'],
    concept: `### 1. Mental Model: Deterministic Digital Fingerprints
A cryptographic hash function (\`hashlib.sha256\`) maps any input bytes to a fixed-size 64-character hex digest. Even a 1-character edit produces a completely different fingerprint.

### 2. Step-by-Step Mechanics
- **Bytes input required:** Convert \`str\` with \`.encode("utf-8")\` before passing to \`sha256()\`.
- **\`.hexdigest()\`:** Returns the lowercase hexadecimal string.
- **One-way:** You cannot reverse a SHA-256 hash back into the original text.

### 3. Execution Trace Walkthrough
1. \`content_hash("print('hello')")\` -> \`"06728305a5c4"\`.
2. Adding \`!\` -> \`"539b9fb12f07"\` (completely different!).

### 4. Best Practices & Pitfalls
- **For passwords, use \`scrypt\`/\`argon2\`/salted PBKDF2**, not raw unsalted SHA-256.`,
    syntax: `\`\`\`python
import hashlib
hashlib.sha256(b"hello").hexdigest()
\`\`\``,
    realWorldExample: 'Generating content-addressed cache keys or verifying downloaded file checksums.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Content-Addressed Asset Name',
        scenario: 'Hashing CSS/JS content to produce a cache-busting filename.',
        code: `import hashlib\ncss = "body { color: #0F172A; }"\nh = hashlib.sha256(css.encode()).hexdigest()[:8]\nprint(f"styles.{h}.css")`,
        output: 'styles.d2c1...css',
      },
      {
        title: 'Real-Time Example 2: Verifying Payload Integrity',
        scenario: 'Comparing expected vs actual SHA-256 checksums.',
        code: `import hashlib\npayload = b'{"ok":true}'\ndigest = hashlib.sha256(payload).hexdigest()\nprint("Matches?", digest == hashlib.sha256(b'{"ok":true}').hexdigest())`,
        output: 'Matches? True',
      },
    ],
    runnableCode: `import hashlib\n\ndef content_hash(text: str) -> str:\n    return hashlib.sha256(text.encode("utf-8")).hexdigest()[:12]\n\nprint("v1:", content_hash("print('hello')"))\nprint("v2:", content_hash("print('hello!')"))\n`,
    expectedOutput: 'v1: 06728305a5c4\nv2: 539b9fb12f07',
    commonMistakes: ['Passing a str directly to sha256() without .encode("utf-8") raises TypeError.'],
    exercise: { prompt: 'Compute the first 8 hex chars of sha256("pythonlab".encode()).', starterCode: 'import hashlib\nprint(hashlib.sha256("pythonlab".encode()).hexdigest()[:8])\n', hint: 'Encode string first.' },
    relatedLessonIds: ['py-base64-encoding-092'],
  },
  {
    id: 'py-base64-encoding-092',
    title: 'Base64 Encoding & Decoding',
    topic: 'Web Concepts',
    estimatedMinutes: 11,
    description: 'Encode binary or text tokens safely for JSON/HTTP transport using base64.',
    objectives: ['Encode bytes with base64.b64encode', 'Decode back to UTF-8 strings'],
    concept: `### 1. Mental Model: Transport-Safe ASCII Encoding (Not Encryption!)
Binary bytes or special characters can break inside JSON, URLs, or HTTP headers. **Base64** encodes arbitrary bytes using 64 safe ASCII characters so they survive text-only transport intact.

### 2. Step-by-Step Mechanics
- **Encode:** \`base64.b64encode(raw.encode("utf-8")).decode("ascii")\`
- **Decode:** \`base64.b64decode(b64_str).decode("utf-8")\`
- **URL-safe variant:** \`urlsafe_b64encode\` replaces \`+\`/\`/\` with \`-\`/\`_\`.

### 3. Execution Trace Walkthrough
1. \`"user:pythonlab"\` -> UTF-8 bytes -> \`b64encode\` -> \`"dXNlcjpweXRob25sYWI="\`.
2. \`b64decode\` reverses it back to \`"user:pythonlab"\`.

### 4. Best Practices & Pitfalls
- **Base64 is NOT security or encryption**—anyone can decode it in one line.`,
    syntax: `\`\`\`python
import base64
b64 = base64.b64encode(b"token").decode()
\`\`\``,
    realWorldExample: 'Inspecting JWT payload segments or encoding Basic Auth headers.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Building Basic Auth Header',
        scenario: 'Encoding client_id:client_secret for an HTTP Authorization header.',
        code: `import base64\ncreds = base64.b64encode(b"client1:secret99").decode()\nprint("Authorization: Basic", creds)`,
        output: 'Authorization: Basic Y2xpZW50MTpzZWNyZXQ5OQ==',
      },
      {
        title: 'Real-Time Example 2: URL-Safe Token Encoding',
        scenario: 'Using urlsafe_b64encode so + and / don’t break URLs.',
        code: `import base64\ntoken = base64.urlsafe_b64encode(b"user=42&role=admin").decode()\nprint("URL-safe:", token)`,
        output: 'URL-safe: dXNlcj00MiZyb2xlPWFkbWlu',
      },
    ],
    runnableCode: `import base64\n\nraw = "user:pythonlab"\nencoded = base64.b64encode(raw.encode("utf-8")).decode("ascii")\ndecoded = base64.b64decode(encoded).decode("utf-8")\nprint("Encoded:", encoded)\nprint("Decoded:", decoded)\n`,
    expectedOutput: 'Encoded: dXNlcjpweXRob25sYWI=\nDecoded: user:pythonlab',
    commonMistakes: ['Base64 is encoding, NOT encryption—anyone can decode it trivially.'],
    exercise: { prompt: 'Base64-encode "hello" and decode it back.', starterCode: 'import base64\ne = base64.b64encode(b"hello").decode()\nprint(e, "->", base64.b64decode(e).decode())\n', hint: 'Use b64encode and b64decode.' },
    relatedLessonIds: ['py-textwrap-templates-093'],
  },
  {
    id: 'py-textwrap-templates-093',
    title: 'Text Formatting & Templating (string.Template)',
    topic: 'Automation',
    estimatedMinutes: 12,
    description: 'Generate emails, invoices, and code snippets safely using string.Template and textwrap.',
    objectives: ['Substitute placeholders safely with string.Template', 'Clean multiline indentation with textwrap.dedent'],
    concept: `### 1. Mental Model: Safe User-Facing Templates & Clean Multiline Indentation
Unlike f-strings or \`.format()\`, \`string.Template\` only substitutes \`$name\` placeholders—never executing Python expressions—making it safe for user-editable templates. \`textwrap.dedent()\` strips common leading indentation from triple-quoted blocks.

### 2. Step-by-Step Mechanics
- **\`safe_substitute(...)\`:** Leaves unmatched \`$placeholders\` as-is instead of raising \`KeyError\`.
- **\`textwrap.dedent(...)\`:** Keeps source indentation clean while producing flush-left output.

### 3. Execution Trace Walkthrough
1. \`textwrap.dedent\` removes 4-space source indentation from the template string.
2. \`tpl.safe_substitute(name="Vinay", order_id=402, status="Shipped")\` fills all 3 placeholders cleanly.

### 4. Best Practices & Pitfalls
- **Prefer \`safe_substitute()\`** over \`.substitute()\` for resilient notification rendering.`,
    syntax: `\`\`\`python
from string import Template
Template("Hi \$name").safe_substitute(name="Ada")
\`\`\``,
    realWorldExample: 'Rendering customizable email notifications or automated report banners.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Safe Missing Placeholder Handling',
        scenario: 'Rendering a template when an optional field is omitted.',
        code: `from string import Template\nprint(Template("Hi \$name, code: \$code").safe_substitute(name="Ada"))`,
        output: 'Hi Ada, code: $code',
      },
      {
        title: 'Real-Time Example 2: Wrapping Long Paragraphs',
        scenario: 'Formatting help text to 40 columns using textwrap.fill().',
        code: `import textwrap\ntext = "PythonLab runs Python code directly inside your browser using Pyodide."\nprint(textwrap.fill(text, width=36))`,
        output: 'PythonLab runs Python code directly\ninside your browser using Pyodide.',
      },
    ],
    runnableCode: `from string import Template\nimport textwrap\n\ntpl = Template(textwrap.dedent("""\n    Hello \$name,\n    Your order #\$order_id is \$status.\n""").strip())\nprint(tpl.safe_substitute(name="Vinay", order_id=402, status="Shipped"))\n`,
    expectedOutput: 'Hello Vinay,\nYour order #402 is Shipped.',
    commonMistakes: ['Using .substitute() instead of .safe_substitute() raises KeyError if a placeholder is missing.'],
    exercise: { prompt: 'Render Template("Welcome to \$app!") with app="PythonLab".', starterCode: 'from string import Template\nprint(Template("Welcome to \$app!").safe_substitute(app="PythonLab"))\n', hint: 'Use safe_substitute.' },
    relatedLessonIds: ['py-sqlite-concepts-094'],
  },
  {
    id: 'py-sqlite-concepts-094',
    title: 'In-Memory Relational Queries with sqlite3',
    topic: 'Databases',
    estimatedMinutes: 16,
    description: 'Create tables, insert rows, and run parameterized SQL queries in memory using Python’s sqlite3.',
    objectives: ['Connect to ":memory:" SQLite database', 'Use ? parameter placeholders to prevent SQL injection'],
    concept: `### 1. Mental Model: Embedded Relational SQL Without a Server
Python’s built-in \`sqlite3\` module embeds a complete SQL database engine right inside your process. Connecting to \`":memory:"\` spins up an instant RAM database for SQL queries, joins, and tests.

### 2. Step-by-Step Mechanics
- **Parameterized queries (\`?\`):** Always pass values as a tuple \`(...,)\` instead of f-strings so SQLite escapes quotes and prevents **SQL injection**.
- **\`executemany()\`:** Bulk-inserts rows efficiently.
- **\`fetchall()\` / \`fetchone()\`:** Retrieves query results as tuples.

### 3. Execution Trace Walkthrough
1. Creates \`courses\` table in RAM and inserts \`("Foundations", 12)\` and \`("DSA", 39)\`.
2. \`SELECT name, lessons FROM courses WHERE lessons > ?\` with \`(10,)\` returns both rows.

### 4. Best Practices & Pitfalls
- **Never build SQL strings with \`+\` or f-strings**—always use \`?\` placeholders.`,
    syntax: `\`\`\`python
import sqlite3
conn = sqlite3.connect(":memory:")
\`\`\``,
    realWorldExample: 'Querying structured datasets with SQL joins/aggregations directly in Python.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: SQL GROUP BY Aggregation',
        scenario: 'Summarizing sales totals by category using SQL.',
        code: `import sqlite3\nc = sqlite3.connect(":memory:")\nc.execute("CREATE TABLE sales (cat TEXT, amt REAL)")\nc.executemany("INSERT INTO sales VALUES (?, ?)", [("Books", 15), ("Books", 25), ("Tech", 99)])\nprint(c.execute("SELECT cat, SUM(amt) FROM sales GROUP BY cat").fetchall())`,
        output: "[('Books', 40.0), ('Tech', 99.0)]",
      },
      {
        title: 'Real-Time Example 2: Safe Parameterized Lookup',
        scenario: 'Preventing SQL injection with ? placeholders.',
        code: `import sqlite3\nc = sqlite3.connect(":memory:")\nc.execute("CREATE TABLE users (name TEXT)")\nc.execute("INSERT INTO users VALUES (?)", ("Ada",))\nprint(c.execute("SELECT * FROM users WHERE name = ?", ("Ada",)).fetchone())`,
        output: "('Ada',)",
      },
    ],
    runnableCode: `import sqlite3\n\nconn = sqlite3.connect(":memory:")\ncur = conn.cursor()\ncur.execute("CREATE TABLE courses (name TEXT, lessons INT)")\ncur.executemany("INSERT INTO courses VALUES (?, ?)", [("Foundations", 12), ("DSA", 39)])\nrows = cur.execute("SELECT name, lessons FROM courses WHERE lessons > ?", (10,)).fetchall()\nprint("Courses:", rows)\nconn.close()\n`,
    expectedOutput: "Courses: [('Foundations', 12), ('DSA', 39)]",
    commonMistakes: ['Formatting SQL with f-strings opens SQL injection vulnerabilities—always pass a parameter tuple.'],
    exercise: { prompt: 'Sum total lessons across all rows using SELECT SUM(lessons) FROM courses.', starterCode: 'import sqlite3\nc = sqlite3.connect(":memory:")\nc.execute("CREATE TABLE t (n INT)")\nc.executemany("INSERT INTO t VALUES (?)", [(10,), (25,)])\nprint(c.execute("SELECT SUM(n) FROM t").fetchone()[0])\n', hint: 'Use fetchone()[0].' },
    relatedLessonIds: ['py-searching-022'],
  },
];
