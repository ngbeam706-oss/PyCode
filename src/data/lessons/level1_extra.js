export const LEVEL1_EXTRA = [
  {
    id: 'py-fstring-fmt-034',
    title: 'Number & Table Formatting with F-Strings',
    topic: 'Formatting',
    estimatedMinutes: 12,
    description: 'Align columns, format currency, and display percentages cleanly with Python format specifiers.',
    objectives: [
      'Format decimals with :.2f and thousands separators with :,',
      'Align text columns using :<, :>, and :^',
    ],
    concept: `### 1. Mental Model: Built-In Print Formatting Mini-Language
F-strings include a compact **format specification mini-language** right after a colon (\`:\`). Instead of importing external formatting libraries, you can align columns, add currency commas, and format percentages inline.

### 2. Step-by-Step Mechanics
- **Precision & grouping:** \`{val:,.2f}\` inserts thousands commas and rounds to 2 decimal places.
- **Percentages:** \`{ratio:.1%}\` multiplies by 100 and appends \`%\`.
- **Alignment:** \`{name:<10}\` left-aligns in 10 characters; \`{num:>8}\` right-aligns in 8 characters.
- **Zero-padding:** \`{id:05d}\` pads \`7\` to \`00007\`.

### 3. Execution Trace Walkthrough
Given \`price = 14590.5\`:
1. \`f"\${price:,.2f}"\` sees \`,\` (insert commas) and \`.2f\` (2 decimal places).
2. Produces \`"$14,590.50"\`.

### 4. Best Practices & Pitfalls
- **Order matters:** Always put the comma *before* the dot (\`:,.2f\`, never \`:.2f,\`).`,
    syntax: `\`\`\`python
print(f"{'Item':<12} {'Price':>8}")
print(f"{'Laptop':<12} \${999.5:>7.2f}")
\`\`\``,
    realWorldExample: 'Printing aligned financial summaries, invoice tables, or benchmark results.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Formatted Invoice Line',
        scenario: 'Displaying currency with comma separators and two decimal places.',
        code: `amount = 14590.5\ntax_rate = 0.0825\nprint(f"Subtotal: \${amount:,.2f} | Tax Rate: {tax_rate:.2%}")`,
        output: 'Subtotal: $14,590.50 | Tax Rate: 8.25%',
      },
      {
        title: 'Real-Time Example 2: Zero-Padded Order IDs',
        scenario: 'Padding sequential ticket or invoice numbers to 5 digits.',
        code: `for ticket in [7, 42, 128]:\n    print(f"TKT-{ticket:05d}")`,
        output: 'TKT-00007 | TKT-00042 | TKT-00128',
      },
    ],
    runnableCode: `# Real-time example: Aligned Portfolio Summary\nholdings = [("AAPL", 12, 189.45), ("MSFT", 5, 412.10), ("NVDA", 8, 134.80)]\nprint(f"{'Ticker':<8} {'Shares':>6} {'Value':>12}")\nprint("-" * 28)\nfor sym, qty, price in holdings:\n    print(f"{sym:<8} {qty:>6} \${qty * price:>10,.2f}")\n`,
    expectedOutput: 'Ticker   Shares        Value\n----------------------------\nAAPL         12   $2,273.40\nMSFT          5   $2,060.50\nNVDA          8   $1,078.40',
    commonMistakes: ['Putting commas after .2f instead of before: use :,.2f, not :.2f,.'],
    exercise: {
      prompt: 'Format ratio = 0.8475 as a percentage with 1 decimal place (84.8%).',
      starterCode: 'ratio = 0.8475\nprint(f"{ratio:.1%}")\n',
      hint: 'Use :.1% inside the f-string.',
    },
    relatedLessonIds: ['py-booleans-035'],
  },
  {
    id: 'py-booleans-035',
    title: 'Truthiness, None & Comparisons',
    topic: 'Booleans',
    estimatedMinutes: 10,
    description: 'Understand Python truthy/falsy values, identity checks with is None, and chained comparisons.',
    objectives: [
      'Recognize falsy values ([], "", 0, None, False)',
      'Check for None using is None / is not None',
      'Write chained comparisons like 18 <= age <= 65',
    ],
    concept: `### 1. Mental Model: Truthiness vs. Literal True/False
In Python, every value can be tested in an \`if\` condition. Empty values (\`""\`, \`[]\`, \`{}\`, \`set()\`, \`0\`, \`0.0\`, \`None\`, \`False\`) are **falsy**; almost every non-empty or non-zero value is **truthy**.

### 2. Step-by-Step Mechanics
- **Pythonic emptiness:** Write \`if not cart:\` instead of \`if len(cart) == 0:\`.
- **Singleton \`None\`:** \`None\` represents "no value." Always check \`if token is None:\` or \`if token is not None:\`.
- **Chained comparisons:** \`18 <= age <= 65\` is shorthand for \`18 <= age and age <= 65\`, evaluating \`age\` only once.

### 3. Execution Trace Walkthrough
Checking \`items = []\` and \`age = 25\`:
1. \`if not items:\` -> \`bool([])\` is \`False\`, so \`not False\` is \`True\` -> prints \`"Cart is empty"\`.
2. \`18 <= age <= 65\` -> \`18 <= 25\` is \`True\` and \`25 <= 65\` is \`True\` -> \`True\`.

### 4. Best Practices & Pitfalls
- **Careful with \`0\`:** If \`0\` is a valid value (e.g. \`discount = 0\`), check \`if discount is not None:\` rather than \`if discount:\`!`,
    syntax: `\`\`\`python
if user_input:
    print("Has data")
if token is None:
    print("Missing token")
\`\`\``,
    realWorldExample: 'Validating optional API fields and checking whether a shopping cart or search result is empty.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Optional Promo Code Check',
        scenario: 'Handling None vs empty string in checkout forms.',
        code: `promo = ""\nif not promo:\n    print("No promo code entered")`,
        output: 'No promo code entered',
      },
      {
        title: 'Real-Time Example 2: Port Range Validation',
        scenario: 'Using chained comparisons to validate a TCP port.',
        code: `port = 8080\nprint("Valid port?", 1 <= port <= 65535)`,
        output: 'Valid port? True',
      },
    ],
    runnableCode: `# Real-time example: Input & Range Validation\nitems = []\ndiscount_code = None\nage = 25\n\nif not items:\n    print("Cart is empty")\nif discount_code is None:\n    print("No promo applied")\nif 18 <= age <= 65:\n    print("Eligible age range")\n`,
    expectedOutput: 'Cart is empty\nNo promo applied\nEligible age range',
    commonMistakes: ['Using if x == None instead of if x is None.'],
    exercise: {
      prompt: 'Check if score = 85 is between 0 and 100 inclusive using a chained comparison.',
      starterCode: 'score = 85\nprint(0 <= score <= 100)\n',
      hint: '0 <= score <= 100',
    },
    relatedLessonIds: ['py-operators-005'],
  },
  {
    id: 'py-comments-doc-053',
    title: 'Comments, Docstrings & PEP 8 Style',
    topic: 'Style & Readability',
    estimatedMinutes: 10,
    description: 'Write self-documenting Python code using docstrings, meaningful names, and PEP 8 conventions.',
    objectives: ['Write function docstrings with triple quotes', 'Follow snake_case and UPPER_CASE constants'],
    concept: `### 1. Mental Model: Code Is Read 10x More Than It Is Written
PEP 8 is Python’s official style guide. Following consistent naming and writing clear docstrings makes any codebase immediately navigable without guesswork.

### 2. Step-by-Step Mechanics
- **Naming conventions:** \`snake_case\` for variables/functions, \`PascalCase\` for classes, \`UPPER_CASE\` for module-level constants.
- **Docstrings (\`"""..."""\`):** Placed as the first statement of a function, class, or module; stored in \`fn.__doc__\` and displayed by \`help(fn)\` and IDE tooltips.

### 3. Execution Trace Walkthrough
1. Python sees \`"""Return True if..."""\` at the start of \`can_retry\`.
2. Attaches it to \`can_retry.__doc__\`.
3. Calling \`print(can_retry.__doc__)\` prints the documentation string at runtime.

### 4. Best Practices & Pitfalls
- **Explain *why*, not *what*:** Good comments explain business intent or edge-case reasoning, never restating obvious syntax.`,
    syntax: `\`\`\`python
MAX_RETRIES = 3
def fetch():
    """Fetch latest data."""
\`\`\``,
    realWorldExample: 'Onboarding teammates faster with clear docstrings and consistent style.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Self-Documenting Helper',
        scenario: 'Exposing clear API intent via a docstring and type hints.',
        code: `RETRY_LIMIT = 3\ndef should_retry(attempt: int) -> bool:\n    """Return True while attempt count is below RETRY_LIMIT."""\n    return attempt < RETRY_LIMIT\nprint(should_retry(1), "| Doc:", should_retry.__doc__)`,
        output: 'True | Doc: Return True while attempt count is below RETRY_LIMIT.',
      },
      {
        title: 'Real-Time Example 2: Explaining Why, Not What',
        scenario: 'Adding a brief comment for a non-obvious tax rounding rule.',
        code: `# Round half-up to match regional billing rules\ntotal_cents = round(19.995 * 100)\nprint("Cents:", total_cents)`,
        output: 'Cents: 2000',
      },
    ],
    runnableCode: `MAX_LOGIN_ATTEMPTS = 3\n\ndef can_retry(attempts: int) -> bool:\n    """Return True if user has login attempts remaining."""\n    return attempts < MAX_LOGIN_ATTEMPTS\n\nprint(can_retry.__doc__)\nprint("Attempt 2 allowed?", can_retry(2))\nprint("Attempt 3 allowed?", can_retry(3))\n`,
    expectedOutput: 'Return True if user has login attempts remaining.\nAttempt 2 allowed? True\nAttempt 3 allowed? False',
    commonMistakes: ['Writing comments that restate obvious code instead of explaining why.'],
    exercise: { prompt: 'Define a function greet() with a docstring and print greet.__doc__.', starterCode: 'def greet():\n    """Return a friendly greeting."""\n    return "Hello"\nprint(greet.__doc__)\n', hint: 'Use triple quotes on the first line inside the function.' },
    relatedLessonIds: ['py-intro-001'],
  },
  {
    id: 'py-numbers-math-054',
    title: 'Integers, Floats, Rounding & Decimal Precision',
    topic: 'Numbers',
    estimatedMinutes: 12,
    description: 'Avoid floating-point surprises in financial calculations using round() and decimal.Decimal.',
    objectives: ['Understand binary float inaccuracy (0.1 + 0.2)', 'Use Decimal for exact currency math'],
    concept: `### 1. Mental Model: Binary Floats vs. Exact Base-10 Decimal
Standard \`float\` uses IEEE-754 binary fractions, which cannot represent base-10 \`0.1\` or \`0.2\` exactly—causing \`0.1 + 0.2 == 0.30000000000000004\`. \`decimal.Decimal\` performs exact base-10 arithmetic just like pencil-and-paper math.

### 2. Step-by-Step Mechanics
- **Always pass strings to \`Decimal\`:** Write \`Decimal("0.1")\`, NOT \`Decimal(0.1)\` (which captures the float’s binary rounding error).
- **Rounding:** \`round(val, 2)\` uses round-half-to-even ("banker’s rounding").

### 3. Execution Trace Walkthrough
1. \`0.1 + 0.2\` in binary float -> \`0.30000000000000004\`.
2. \`Decimal("0.1") + Decimal("0.2")\` -> \`Decimal("0.3")\`.

### 4. Best Practices & Pitfalls
- **Use \`Decimal\` or integer cents** for invoices, taxes, and financial balances; use \`float\` for scientific/graphics math.`,
    syntax: `\`\`\`python
from decimal import Decimal
Decimal("0.1") + Decimal("0.2")
\`\`\``,
    realWorldExample: 'Calculating invoice totals and payment splits without penny-rounding bugs.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Exact Invoice Addition',
        scenario: 'Avoiding float drift when summing subscription fees.',
        code: `from decimal import Decimal\nplan = Decimal("29.99")\naddon = Decimal("4.99")\nprint("Exact total:", plan + addon)`,
        output: 'Exact total: 34.98',
      },
      {
        title: 'Real-Time Example 2: Comparing Float vs Decimal',
        scenario: 'Seeing why 0.1 + 0.2 == 0.3 fails with floats but succeeds with Decimal.',
        code: `from decimal import Decimal\nprint("Float == 0.3?", (0.1 + 0.2) == 0.3)\nprint("Decimal == 0.3?", Decimal("0.1") + Decimal("0.2") == Decimal("0.3"))`,
        output: 'Float == 0.3? False | Decimal == 0.3? True',
      },
    ],
    runnableCode: `from decimal import Decimal\n\nprint("Float:", 0.1 + 0.2)\nprice = Decimal("19.99")\ntax = Decimal("1.60")\nprint("Exact Decimal:", price + tax)\nprint("Rounded:", round(3.14159, 2))\n`,
    expectedOutput: 'Float: 0.30000000000000004\nExact Decimal: 21.59\nRounded: 3.14',
    commonMistakes: ['Passing a float Decimal(0.1) instead of a string Decimal("0.1") preserves float inaccuracy.'],
    exercise: { prompt: 'Add Decimal("0.15") and Decimal("0.25") and print the result.', starterCode: 'from decimal import Decimal\nprint(Decimal("0.15") + Decimal("0.25"))\n', hint: 'Pass strings to Decimal().' },
    relatedLessonIds: ['py-datatypes-003'],
  },
  {
    id: 'py-escape-raw-055',
    title: 'Multiline Strings, Escape Sequences & Raw Strings',
    topic: 'Strings',
    estimatedMinutes: 10,
    description: 'Format multiline templates, tabs/newlines, and Windows paths safely.',
    objectives: ['Use \\n and \\t escape sequences', 'Use raw strings r"..." for paths and regex'],
    concept: `### 1. Mental Model: Controlling Backslashes & Line Breaks
Backslashes (\`\\\`) inside normal strings trigger escape sequences like \`\\n\` (newline) or \`\\t\` (tab). Prefixing a string with \`r\` (**raw string**) tells Python to treat every backslash literally.

### 2. Step-by-Step Mechanics
- **Common escapes:** \`\\n\` (newline), \`\\t\` (tab), \`\\\\\` (literal backslash), \`\\"\` (quote).
- **Triple quotes (\`"""..."""\`):** Span multiple lines naturally for email templates or SQL.
- **Raw strings (\`r"..."\`):** Essential for regex (\`r"\\d+"\`) and Windows paths (\`r"C:\\new\\data"\`).

### 3. Execution Trace Walkthrough
1. \`"C:\\temp"\` -> Python reads \`\\t\` as a TAB character -> \`"C:    emp"\`.
2. \`r"C:\\temp"\` -> Python keeps \`\\t\` literal -> \`"C:\\temp"\`.

### 4. Best Practices & Pitfalls
- **Raw string ending gotcha:** A raw string cannot end with an odd number of backslashes (\`r"C:\\"\` is a \`SyntaxError\`).`,
    syntax: `\`\`\`python
path = r"C:\\Users\\new_project"
\`\`\``,
    realWorldExample: 'Building email templates and handling Windows file paths without accidental \\n breaks.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Safe Windows Path',
        scenario: 'Preventing \\t and \\n from turning into tab/newline in file paths.',
        code: `win_path = r"C:\\Users\\temp\\notes.txt"\nprint("Path:", win_path)`,
        output: 'Path: C:\\Users\\temp\\notes.txt',
      },
      {
        title: 'Real-Time Example 2: Multiline Notification',
        scenario: 'Building a readable status message with tabs and newlines.',
        code: `msg = "Status Report:\\n\\t- API: OK\\n\\t- DB: OK"\nprint(msg)`,
        output: 'Status Report: - API: OK - DB: OK',
      },
    ],
    runnableCode: `email_body = """Hello Team,\n\nDeployment succeeded:\n\t- Service: API\n\t- Status: Healthy\n"""\nwin_path = r"C:\\Users\\vinay\\notes.txt"\nprint(email_body)\nprint("Path:", win_path)\n`,
    expectedOutput: 'Hello Team,\n\nDeployment succeeded:\n\t- Service: API\n\t- Status: Healthy\n\nPath: C:\\Users\\vinay\\notes.txt',
    commonMistakes: ['Writing "C:\\new\\test" interprets \\n and \\t as newline and tab.'],
    exercise: { prompt: 'Print a raw string for C:\\temp\\data.csv.', starterCode: 'print(r"C:\\temp\\data.csv")\n', hint: 'Prefix the string with r.' },
    relatedLessonIds: ['py-strings-025'],
  },
  {
    id: 'py-type-conversion-056',
    title: 'Safe Type Conversion & Validation Patterns',
    topic: 'Data Types',
    estimatedMinutes: 11,
    description: 'Check string digits with .isdigit() and convert user inputs safely.',
    objectives: ['Validate numeric strings before int()', 'Convert between bool, int, float, and str'],
    concept: `### 1. Mental Model: Never Trust Raw External Strings
Data from \`input()\`, CSV files, and URL query strings always arrives as \`str\`. Converting blindly with \`int(raw)\` crashes with \`ValueError\` if the string is empty or contains letters.

### 2. Step-by-Step Mechanics
- **Pre-check with \`.isdigit()\`:** Returns \`True\` only if all characters are digits (non-empty, non-negative).
- **\`try / except ValueError\`:** Handles negative integers (\`"-5"\`) and decimals (\`"19.99"\`) safely.

### 3. Execution Trace Walkthrough
Filtering \`["15", "abc", "0", "42"]\`:
1. \`"15".isdigit()\` is \`True\` and \`15 > 0\` -> kept.
2. \`"abc".isdigit()\` is \`False\` -> skipped safely without crashing.
3. \`"0"\` fails \`> 0\` -> skipped.

### 4. Best Practices & Pitfalls
- **Negative numbers:** \`"-10".isdigit()\` is \`False\` because of \`-\`; use \`try/except ValueError\` when negatives are valid.`,
    syntax: `\`\`\`python
if raw.isdigit():
    qty = int(raw)
\`\`\``,
    realWorldExample: 'Validating quantity fields from web forms or CLI arguments.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Filtering Valid Page Numbers',
        scenario: 'Safely parsing query parameters where some values are malformed.',
        code: `raw_pages = ["1", "abc", "3", "-1"]\npages = [int(p) for p in raw_pages if p.isdigit() and int(p) > 0]\nprint("Valid pages:", pages)`,
        output: 'Valid pages: [1, 3]',
      },
      {
        title: 'Real-Time Example 2: Safe Float Parser',
        scenario: 'Parsing a price string with a fallback default on error.',
        code: `def parse_price(s, default=0.0):\n    try: return float(s)\n    except ValueError: return default\nprint(parse_price("19.50"), parse_price("N/A"))`,
        output: '19.5 0.0',
      },
    ],
    runnableCode: `inputs = ["15", "abc", "0", "42"]\nvalid_qtys = [int(x) for x in inputs if x.isdigit() and int(x) > 0]\nprint("Valid order quantities:", valid_qtys)\n`,
    expectedOutput: 'Valid order quantities: [15, 42]',
    commonMistakes: ['Remember "-5".isdigit() is False because of the minus sign.'],
    exercise: { prompt: 'Filter ["10", "x", "25"] to integers and print their sum.', starterCode: 'vals = ["10", "x", "25"]\nprint(sum(int(v) for v in vals if v.isdigit()))\n', hint: 'Use v.isdigit().' },
    relatedLessonIds: ['py-datatypes-003'],
  },
  {
    id: 'py-print-options-057',
    title: 'Advanced print(): sep, end & Inline Progress',
    topic: 'Input/Output',
    estimatedMinutes: 9,
    description: 'Control separators and line endings in print() for clean CLI output.',
    objectives: ['Use sep= to format delimited output', 'Use end= to print on the same line'],
    concept: `### 1. Mental Model: Customizing How print() Joins & Ends Lines
By default, \`print(a, b)\` puts a single space between arguments (\`sep=" "\`) and a newline at the end (\`end="\\n"\`). Overriding \`sep\` and \`end\` lets you format delimited lines or inline progress cleanly.

### 2. Step-by-Step Mechanics
- **\`sep="..."\`:** Automatically converts all positional args to strings and joins them with \`sep\`.
- **\`end="..."\`:** Replaces the trailing newline with \`""\`, \`" -> "\`, etc.

### 3. Execution Trace Walkthrough
\`print("2026", "12", "19", sep="-")\`:
1. Converts each arg to string.
2. Inserts \`"-"\` between them -> \`"2026-12-19"\` + newline.

### 4. Best Practices & Pitfalls
- **Don’t forget a final newline:** When using \`end=""\` in a loop, call \`print()\` after the loop finishes.`,
    syntax: `\`\`\`python
print("2026", "12", "19", sep="-")
\`\`\``,
    realWorldExample: 'Printing formatted dates, breadcrumb paths, or progress dots.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Generating a CSV Row',
        scenario: 'Printing multiple values as a comma-separated line.',
        code: `print("order_101", "paid", 49.99, sep=",")`,
        output: 'order_101,paid,49.99',
      },
      {
        title: 'Real-Time Example 2: Inline Pipeline Steps',
        scenario: 'Printing sequential build stages on one line.',
        code: `for stage in ["Lint", "Test", "Deploy"]:\n    print(stage, end=" | " if stage != "Deploy" else "\\n")`,
        output: 'Lint | Test | Deploy',
      },
    ],
    runnableCode: `print("2026", "12", "19", sep="-")\nprint("Home", "Learn", "Python", sep=" > ")\nfor step in ["Init", "Load", "Done"]:\n    print(step, end=" -> " if step != "Done" else "\\n")\n`,
    expectedOutput: '2026-12-19\nHome > Learn > Python\nInit -> Load -> Done',
    commonMistakes: ['Forgetting that print(..., end="") leaves the cursor on the same line for the next print().'],
    exercise: { prompt: 'Print "A", "B", "C" separated by " | ".', starterCode: 'print("A", "B", "C", sep=" | ")\n', hint: 'Pass sep=" | ".' },
    relatedLessonIds: ['py-io-004'],
  },
  {
    id: 'py-identity-mutability-058',
    title: 'Mutability, Copying & Object Identity (is vs ==)',
    topic: 'Memory Model',
    estimatedMinutes: 14,
    description: 'Understand why mutating a copied list reference affects the original and how to copy safely.',
    objectives: ['Distinguish == (value equality) from is (object identity)', 'Use .copy() and copy.deepcopy()'],
    concept: `### 1. Mental Model: References, Aliasing & Defensive Copying
In Python, \`b = a\` does **not** copy a list or dict—it creates a second name pointing to the **exact same object** in memory. Mutating \`b\` also mutates \`a\`!

### 2. Step-by-Step Mechanics
- **\`==\` vs \`is\`:** \`==\` checks if two objects have equal *values*; \`is\` checks if they are the *exact same object* in memory.
- **Shallow copy (\`a.copy()\` or \`a[:]\`):** Creates a new outer list/dict, but nested inner lists/dicts are still shared.
- **Deep copy (\`copy.deepcopy(a)\`):** Recursively clones every nested object so mutations are 100% isolated.

### 3. Execution Trace Walkthrough
1. \`user_cfg = copy.deepcopy(default_cfg)\` -> Clones both outer dict and inner \`plugins\` list.
2. \`user_cfg["plugins"].append("format")\` -> Only \`user_cfg\` changes; \`default_cfg\` stays untouched.
3. \`default_cfg is user_cfg\` -> \`False\`.

### 4. Best Practices & Pitfalls
- **Use \`copy.deepcopy()\`** whenever cloning nested configs or 2D lists before modifying them.`,
    syntax: `\`\`\`python
import copy
safe_copy = copy.deepcopy(nested)
\`\`\``,
    realWorldExample: 'Preventing accidental mutation of shared default config dictionaries.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Safe Config Cloning',
        scenario: 'Cloning a nested default configuration so user edits don’t corrupt defaults.',
        code: `import copy\ndefaults = {"flags": ["a"]}\nuser = copy.deepcopy(defaults)\nuser["flags"].append("b")\nprint("Defaults:", defaults, "| User:", user)`,
        output: "Defaults: {'flags': ['a']} | User: {'flags': ['a', 'b']}",
      },
      {
        title: 'Real-Time Example 2: Value Equality vs Identity',
        scenario: 'Checking == vs is on two separate lists with identical contents.',
        code: `a = [1, 2]\nb = [1, 2]\nprint("Equal value?", a == b, "| Same object?", a is b)`,
        output: 'Equal value? True | Same object? False',
      },
    ],
    runnableCode: `import copy\n\ndefault_cfg = {"theme": "dark", "plugins": ["lint"]}\nuser_cfg = copy.deepcopy(default_cfg)\nuser_cfg["plugins"].append("format")\n\nprint("Default:", default_cfg)\nprint("User:", user_cfg)\nprint("Same object?", default_cfg is user_cfg)\n`,
    expectedOutput: "Default: {'theme': 'dark', 'plugins': ['lint']}\nUser: {'theme': 'dark', 'plugins': ['lint', 'format']}\nSame object? False",
    commonMistakes: ['Using shallow .copy() on a dict containing lists still shares the inner list reference.'],
    exercise: { prompt: 'Copy nums = [1, 2, 3], append 4 to the copy, and print both lists.', starterCode: 'nums = [1, 2, 3]\ncopy_nums = nums.copy()\ncopy_nums.append(4)\nprint(nums, copy_nums)\n', hint: 'Use nums.copy().' },
    relatedLessonIds: ['py-variables-002'],
  },
];
