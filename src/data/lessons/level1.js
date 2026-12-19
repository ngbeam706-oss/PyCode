import { LEVEL1_EXTRA } from './level1_extra.js';

export const LESSONS = [
  {
    id: 'py-intro-001',
    title: 'Introduction to Python',
    topic: 'Getting Started',
    estimatedMinutes: 12,
    description: 'Understand what Python is, how the interpreter executes code, how indentation defines blocks, and run your first program.',
    objectives: [
      'Understand how Python executes statements top-to-bottom',
      'Use 4-space indentation to structure code blocks cleanly',
      'Write meaningful comments with # and output text with print()',
    ],
    concept: `### 1. Mental Model: What Is Python & Why Use It?
Think of Python as **executable pseudocode**. Created by Guido van Rossum, Python prioritizes human readability over punctuation. Where languages like C++ or Java wrap every block in curly braces \`{ ... }\` and end lines with semicolons \`;\`, Python uses **newlines** and **indentation** so the visual structure of your code *is* its logical structure.

### 2. Step-by-Step Mechanics
- **Interpreted execution:** Python reads your file from top to bottom, compiles it to bytecode behind the scenes, and executes each statement in order.
- **Significant whitespace (PEP 8):** Any statement ending with a colon (\`:\`)—such as \`if\`, \`for\`, \`while\`, \`def\`, or \`class\`—starts an indented block. Every line inside that block must share the exact same indentation (standard: **4 spaces**).
- **Case sensitivity:** \`print\` works, while \`Print\` or \`PRINT\` raises a \`NameError\`.
- **Comments (\`#\`):** Everything after \`#\` on a line is ignored by Python and exists purely for human readers.

### 3. Execution Trace Walkthrough
Consider how Python processes this 4-line script:
1. Line 1: \`# Check environment\` -> Comment, skipped by interpreter.
2. Line 2: \`env = "production"\` -> Binds the name \`env\` to the string \`"production"\`.
3. Line 3: \`if env == "production":\` -> Evaluates to \`True\`, so Python enters the 4-space indented block.
4. Line 4: \`    print("Telemetry enabled")\` -> Prints \`Telemetry enabled\`.

### 4. Best Practices & Pitfalls
- **Never mix tabs and spaces:** Configure your editor to insert 4 spaces per Tab (PythonLab’s Monaco editor does this automatically).
- **Write comments that explain *why*, not *what*:** \`# Retry 3x to handle transient network blips\` is helpful; \`# Add 1 to x\` is noise.`,
    syntax: `\`\`\`python
# Single-line comment
print("Hello, PythonLab!")

if True:
    print("Inside 4-space indented block")
\`\`\``,
    realWorldExample: 'Python powers web backends (Django/FastAPI), data pipelines, DevOps automation scripts, and AI/ML workflows.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Service Startup Diagnostic Banner',
        scenario: 'When a backend API boots in production, it logs its version, active environment, and readiness state.',
        code: `# Startup diagnostics for a Python microservice\nservice_name = "BillingAPI"\nversion = "2.4.1"\nenvironment = "production"\n\nprint("=== Service Boot ===")\nprint("Service:", service_name, "| Version:", version)\nif environment == "production":\n    print("Mode: Strict logging & telemetry enabled")\n    print("Status: READY")`,
        output: '=== Service Boot === | Service: BillingAPI | Version: 2.4.1 | Mode: Strict logging & telemetry enabled | Status: READY',
      },
      {
        title: 'Real-Time Example 2: Guarded Maintenance Mode Check',
        scenario: 'Using indentation to run maintenance notifications only when the maintenance flag is active.',
        code: `maintenance_mode = True\n\nif maintenance_mode:\n    print("[503] Scheduled maintenance in progress.")\n    print("Estimated downtime: 10 minutes.")\nprint("Health check endpoint responded.")`,
        output: '[503] Scheduled maintenance in progress. | Estimated downtime: 10 minutes. | Health check endpoint responded.',
      },
    ],
    runnableCode: `# Your first Python program\nprint("Hello, PythonLab!")\nprint("Python makes code readable.")\n`,
    expectedOutput: 'Hello, PythonLab!\nPython makes code readable.',
    commonMistakes: [
      'Forgetting quotation marks around text strings: print(Hello) raises NameError.',
      'Misspelling print with a capital P: Print("Hi") raises NameError.',
      'Inconsistent indentation inside the same block raises IndentationError.',
    ],
    exercise: {
      prompt: 'Print two lines: your name on the first line and "Learning Python" on the second line.',
      starterCode: '# Print two lines below\nprint("Alex")\n',
      hint: 'Call print() twice, once for each line.',
    },
    relatedLessonIds: ['py-variables-002', 'py-io-004'],
  },
  {
    id: 'py-variables-002',
    title: 'Python Variables & Assignment',
    topic: 'Variables',
    estimatedMinutes: 12,
    description: 'Understand how Python binds names to objects, dynamic typing, naming conventions, and multiple assignment.',
    objectives: [
      'Create and rebind variables using the = assignment operator',
      'Follow PEP 8 snake_case naming rules and avoid reserved keywords',
      'Use multiple assignment and in-place swapping',
    ],
    concept: `### 1. Mental Model: Labels, Not Boxes
In many languages, a variable is a fixed-size box in memory that holds a specific type. In Python, a variable is a **name tag (reference)** attached to an object in memory. When you write \`score = 100\`, Python creates the integer object \`100\` and attaches the label \`score\` to it.

### 2. Step-by-Step Mechanics
- **Dynamic typing:** You do not declare \`int score = 100\`. Python infers the type from the value on the right side of \`=\`. You can even rebind \`score = "A+"\` later, though keeping a variable’s type consistent is cleaner.
- **Naming rules:** Names can contain letters, digits, and underscores (\`_\`), **cannot** start with a digit (\`1st_item\` is invalid), and **cannot** be a Python keyword (\`class\`, \`for\`, \`if\`, \`return\`).
- **PEP 8 convention:** Use \`snake_case\` for variables (\`user_email\`, \`total_price\`) and \`UPPER_CASE\` for constants (\`MAX_RETRIES = 3\`).
- **Multiple & tuple assignment:** \`a, b = 10, 20\` assigns both in one step; \`a, b = b, a\` swaps them without a temporary variable.

### 3. Execution Trace Walkthrough
1. \`price = 50\` -> Creates \`50\`, binds \`price -> 50\`.
2. \`discount = 10\` -> Creates \`10\`, binds \`discount -> 10\`.
3. \`price = price - discount\` -> Evaluates right side (\`50 - 10 = 40\`), creates \`40\`, and moves the \`price\` label to \`40\`.

### 4. Best Practices & Pitfalls
- **Never shadow built-ins:** Avoid naming variables \`list\`, \`dict\`, \`sum\`, \`str\`, or \`id\`, or you will overwrite Python’s built-in functions!`,
    syntax: `\`\`\`python
user_name = "Vinay"
item_count = 3
a, b = 10, 20
a, b = b, a  # Swap
\`\`\``,
    realWorldExample: 'Tracking cart item counts, active server ports, and user session state.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: E-Commerce Cart State Updates',
        scenario: 'Tracking item count, subtotal, and discount application as a user updates their cart.',
        code: `item_count = 2\nsubtotal = 89.98\ndiscount = 10.00\n\n# User adds one more $25 item and applies discount\nitem_count += 1\nsubtotal = subtotal + 25.00 - discount\n\nprint("Items in cart:", item_count)\nprint("Updated subtotal:", subtotal)`,
        output: 'Items in cart: 3 | Updated subtotal: 104.98',
      },
      {
        title: 'Real-Time Example 2: Zero-Downtime Blue/Green Port Swap',
        scenario: 'Swapping active and standby server ports atomically using Python tuple unpacking.',
        code: `active_port = 8080\nstandby_port = 8081\nprint("Before swap -> Active:", active_port, "Standby:", standby_port)\n\nactive_port, standby_port = standby_port, active_port\nprint("After swap  -> Active:", active_port, "Standby:", standby_port)`,
        output: 'Before swap -> Active: 8080 Standby: 8081 | After swap -> Active: 8081 Standby: 8080',
      },
    ],
    runnableCode: `name = "Vinay"\nage = 23\ncity = "Hyderabad"\nprint(name)\nprint(age)\nprint(city)\n`,
    expectedOutput: 'Vinay\n23\nHyderabad',
    commonMistakes: [
      'Starting variable names with a number (e.g., 1st_score = 10) causes SyntaxError.',
      'Using Python reserved keywords like class or for as variable names.',
      'Shadowing built-ins like sum = 0 breaks sum([1, 2, 3]) later.',
    ],
    exercise: {
      prompt: 'Create variables language = "Python" and version = 3, then print both on one line.',
      starterCode: 'language = "Python"\n# Add version and print both\n',
      hint: 'Use print(language, version).',
    },
    relatedLessonIds: ['py-intro-001', 'py-datatypes-003'],
  },
  {
    id: 'py-datatypes-003',
    title: 'Core Data Types & Casting',
    topic: 'Data Types',
    estimatedMinutes: 14,
    description: 'Master int, float, str, bool, strong typing, and safe explicit type conversions.',
    objectives: [
      'Inspect runtime types using type() and isinstance()',
      'Distinguish int, float, str, and bool behavior',
      'Convert between types safely with int(), float(), str(), and bool()',
    ],
    concept: `### 1. Mental Model: Dynamic *and* Strongly Typed
Python is **dynamically typed** (variables don’t need type declarations) AND **strongly typed** (values do not silently morph into incompatible types). Adding \`"10" + 5\` raises \`TypeError\` instead of guessing whether you wanted \`"105"\` or \`15\`.

### 2. Step-by-Step Mechanics
- **\`int\`:** Whole numbers of unlimited precision (\`42\`, \`-7\`, \`1_000_000\`). Underscores make large numbers readable.
- **\`float\`:** Decimal numbers (\`19.99\`, \`3.14\`). Note that any division \`/\` produces a \`float\`.
- **\`str\`:** Immutable Unicode text (\`"hello"\`, \`'world'\`).
- **\`bool\`:** \`True\` or \`False\` (internally a subclass of \`int\` where \`True == 1\` and \`False == 0\`).
- **Explicit casting:** \`int("42") -> 42\`, \`float("3.5") -> 3.5\`, \`str(99) -> "99"\`. Note that \`int("3.9")\` raises \`ValueError\`—convert to \`float\` first if needed.

### 3. Execution Trace Walkthrough
Suppose a web form submits \`raw_qty = "3"\` and \`raw_price = "12.50"\`:
1. \`qty = int(raw_qty)\` -> Parses \`"3"\` into integer \`3\`.
2. \`price = float(raw_price)\` -> Parses \`"12.50"\` into float \`12.5\`.
3. \`total = qty * price\` -> Multiplies \`3 * 12.5 = 37.5\` (auto-promotes \`int * float\` to \`float\`).

### 4. Best Practices & Pitfalls
- **\`bool("False")\` is \`True\`!** Any non-empty string is truthy. To parse \`"true"\`/\`"false"\` strings, compare \`val.strip().lower() == "true"\`.`,
    syntax: `\`\`\`python
count = 10_000       # int with readable separator
price = 19.99        # float
label = "Book"       # str
in_stock = True      # bool
total = int("3") * float("19.99")
\`\`\``,
    realWorldExample: 'Converting form input strings into numbers before performing tax or total calculations.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Checkout Form String-to-Number Conversion',
        scenario: 'Converting string fields from an HTML form payload into numeric types for billing.',
        code: `raw_qty = "4"\nraw_unit_price = "19.50"\nraw_express = "true"\n\nqty = int(raw_qty)\nunit_price = float(raw_unit_price)\nis_express = raw_express.strip().lower() == "true"\nshipping = 9.99 if is_express else 0.0\n\ntotal = qty * unit_price + shipping\nprint(f"Qty: {qty} | Express: {is_express} | Total: \${total:.2f}")`,
        output: 'Qty: 4 | Express: True | Total: $87.99',
      },
      {
        title: 'Real-Time Example 2: Defensive Type Inspection',
        scenario: 'Checking runtime types of mixed API payload values before processing.',
        code: `payload = {"retries": 3, "timeout": 1.5, "endpoint": "/v1/pay", "enabled": True}\nfor key, val in payload.items():\n    print(f"{key:<10} -> value={val!r:<12} type={type(val).__name__}")`,
        output: "retries -> 3 (int) | timeout -> 1.5 (float) | endpoint -> '/v1/pay' (str) | enabled -> True (bool)",
      },
    ],
    runnableCode: `count = 10\nprice = 19.5\nlabel = "Notebook"\nin_stock = True\n\nprint(type(count), type(price), type(label), type(in_stock))\nprint("Total:", count * price)\n`,
    expectedOutput: "<class 'int'> <class 'float'> <class 'str'> <class 'bool'>\nTotal: 195.0",
    commonMistakes: [
      'Concatenating a string and integer directly ("Age: " + 20) raises TypeError. Use str(20) or an f-string.',
      'Calling int("3.14") raises ValueError; use int(float("3.14")) if truncation is intended.',
    ],
    exercise: {
      prompt: 'Convert raw_price = "42" to an integer, add 8, and print the result.',
      starterCode: 'raw_price = "42"\n# Convert and add 8\n',
      hint: 'Use int(raw_price) + 8.',
    },
    relatedLessonIds: ['py-variables-002', 'py-io-004'],
  },
  {
    id: 'py-io-004',
    title: 'Input, Output & F-Strings',
    topic: 'Input/Output',
    estimatedMinutes: 12,
    description: 'Format output cleanly with f-strings and read user input lines via input().',
    objectives: [
      'Embed expressions and format specifiers inside f-strings',
      'Read text input using input() and convert numeric inputs safely',
      'Use debugging f-strings like f"{var=}"',
    ],
    concept: `### 1. Mental Model: Communicating With the Outside World
Every program takes input, processes it, and produces output. In Python, \`input()\` reads a line of text from standard input (always returning a \`str\`), and \`print()\` writes formatted text to standard output.

### 2. Step-by-Step Mechanics
- **F-strings (\`f"..."\`):** Introduced in Python 3.6, f-strings evaluate any valid Python expression inside \`{...}\` at runtime and convert it to a string automatically.
- **Inline expressions & formatting:** You can compute math (\`{a + b}\`), call methods (\`{name.title()}\`), and format decimals (\`{pct:.1%}\`) right inside \`{}\`.
- **Debug shorthand (\`=\`):** \`f"{score=}"\` prints \`"score=95"\`—invaluable for quick diagnostics!
- **\`input()\` behavior:** Always returns \`str\`. Wrap in \`int(input())\` or \`float(input())\` when reading numbers.

### 3. Execution Trace Walkthrough
Given \`server = "api-1"\`, \`cpu = 0.846\`:
1. Python scans \`f"[{server.upper()}] CPU: {cpu:.1%}"\`.
2. Evaluates \`server.upper()\` -> \`"API-1"\`.
3. Formats \`cpu\` as percentage with 1 decimal -> \`"84.6%"\`.
4. Joins everything into \`"[API-1] CPU: 84.6%"\`.

### 4. Best Practices & Pitfalls
- **Prefer f-strings** over \`+\` concatenation or \`.format()\`—they are faster and far easier to read.`,
    syntax: `\`\`\`python
name = input("Name: ")
print(f"Hello, {name}!")
print(f"{name=}")  # Debug output: name='...'
\`\`\``,
    realWorldExample: 'Interactive CLI tools, structured log messages, and standard-input coding challenges.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Production Alert Formatter',
        scenario: 'Formatting a monitoring alert with server name, CPU percentage, and remaining headroom.',
        code: `server = "prod-worker-04"\ncpu_ratio = 0.874\nlimit = 0.80\n\nprint(f"[ALERT] {server.upper()} CPU at {cpu_ratio:.1%} (over limit by {cpu_ratio - limit:.1%})")`,
        output: '[ALERT] PROD-WORKER-04 CPU at 87.4% (over limit by 7.4%)',
      },
      {
        title: 'Real-Time Example 2: Quick Variable Inspection with f"{x=}"',
        scenario: 'Printing variable names and values together during debugging.',
        code: `batch_size = 64\nlearning_rate = 0.001\nprint(f"Training config -> {batch_size=}, {learning_rate=}")`,
        output: 'Training config -> batch_size=64, learning_rate=0.001',
      },
    ],
    runnableCode: `user = "Learner"\nscore = 95\nprint(f"{user} scored {score}/100")\n`,
    expectedOutput: 'Learner scored 95/100',
    commonMistakes: [
      'Forgetting that input() always returns a string, even if the user types digits.',
      'Forgetting the leading f before the opening quote prints literal "{score}" instead of the value.',
    ],
    exercise: {
      prompt: 'Use an f-string to print "Python 3.12 is fun!" using variables lang="Python" and ver="3.12".',
      starterCode: 'lang = "Python"\nver = "3.12"\n# Print formatted string\n',
      hint: 'print(f"{lang} {ver} is fun!")',
    },
    relatedLessonIds: ['py-datatypes-003', 'py-strings-025'],
  },
  {
    id: 'py-strings-025',
    title: 'String Methods & Slicing',
    topic: 'Strings',
    estimatedMinutes: 15,
    description: 'Clean, slice, split, and normalize real-world text data using Python string methods.',
    objectives: [
      'Slice substrings with [start:stop:step] including negative indices',
      'Clean whitespace and normalize case with .strip(), .lower(), .upper()',
      'Split and join delimited records with .split() and .join()',
    ],
    concept: `### 1. Mental Model: Immutable Character Sequences
A Python string is an **ordered, immutable sequence** of Unicode characters. Because it is immutable, you can never change a character in place (\`s[0] = "X"\` raises \`TypeError\`); instead, every string method returns a **brand-new string**.

### 2. Step-by-Step Mechanics
- **Indexing & Slicing (\`s[start:stop:step]\`):**
  - \`s[0]\` is the first char; \`s[-1]\` is the last char.
  - \`s[0:4]\` includes indices \`0, 1, 2, 3\` (stop is *exclusive*).
  - \`s[-4:]\` grabs the last 4 characters; \`s[::-1]\` reverses the entire string.
- **Cleaning & Case:** \`.strip()\` removes leading/trailing whitespace; \`.lower()\` / \`.upper()\` normalize case; \`.replace(old, new)\` swaps substrings.
- **Splitting & Joining:** \`"a,b,c".split(",") -> ["a", "b", "c"]\`, and \`"-".join(["a", "b"]) -> "a-b"\`.

### 3. Execution Trace Walkthrough
Cleaning \`raw = "  Vinay@Site.COM  "\`:
1. \`raw.strip()\` -> \`"Vinay@Site.COM"\` (removes outer spaces).
2. \`.lower()\` -> \`"vinay@site.com"\` (normalizes case).
3. \`.split("@")\` -> \`["vinay", "site.com"]\` (unpacks into \`user, domain\`).

### 4. Best Practices & Pitfalls
- **Always reassign:** Calling \`email.strip()\` without \`email = email.strip()\` throws away the cleaned string!`,
    syntax: `\`\`\`python
clean = "  Hello, World!  ".strip().lower()
words = clean.split(", ")
last_4 = "9876543210"[-4:]
\`\`\``,
    realWorldExample: 'Normalizing messy user email inputs, extracting domain names, or masking phone numbers in customer support logs.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Signup Email Normalization & Phone Masking',
        scenario: 'Cleaning user-entered email whitespace/case and masking phone digits for a customer dashboard.',
        code: `raw_email = "  Vinay.Kumar@Example.COM  "\nclean_email = raw_email.strip().lower()\nusername, domain = clean_email.split("@")\n\nphone = "9876543210"\nmasked_phone = "*" * (len(phone) - 4) + phone[-4:]\n\nprint("Email:", clean_email)\nprint("User:", username, "| Domain:", domain)\nprint("Masked:", masked_phone)`,
        output: 'Email: vinay.kumar@example.com | User: vinay.kumar | Domain: example.com | Masked: ******3210',
      },
      {
        title: 'Real-Time Example 2: SEO URL Slug Generator',
        scenario: 'Converting a messy blog title into a clean hyphenated URL slug.',
        code: `title = "  10 Python Tips & Tricks!  "\ncleaned = title.strip().lower().replace("&", "and").replace("!", "")\nslug = "-".join(cleaned.split())\nprint("URL slug:", f"/blog/{slug}")`,
        output: 'URL slug: /blog/10-python-tips-and-tricks',
      },
    ],
    runnableCode: `# Real-time example: Cleaning user signup data\nraw_email = "  Vinay.Kumar@Example.COM  "\nclean_email = raw_email.strip().lower()\nusername, domain = clean_email.split("@")\n\nphone = "9876543210"\nmasked_phone = "*" * 6 + phone[-4:]\n\nprint("Normalized Email:", clean_email)\nprint("Username:", username, "| Domain:", domain)\nprint("Masked Phone:", masked_phone)\n`,
    expectedOutput: 'Normalized Email: vinay.kumar@example.com\nUsername: vinay.kumar | Domain: example.com\nMasked Phone: ******3210',
    commonMistakes: [
      'Assuming s.strip() modifies s in place—strings are immutable, so you must assign the returned value.',
      'Forgetting that slice stop index is exclusive: "python"[0:2] is "py", not "pyt".',
    ],
    exercise: {
      prompt: 'Given raw_tag = "  #Python-3  ", strip whitespace, remove "#", and print it in uppercase.',
      starterCode: 'raw_tag = "  #Python-3  "\n# Clean and print\n',
      hint: 'Chain .strip().replace("#", "").upper().',
    },
    relatedLessonIds: ['py-io-004', 'py-fstring-fmt-034'],
  },
  ...LEVEL1_EXTRA,
];
