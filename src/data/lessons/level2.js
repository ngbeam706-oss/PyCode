import { LEVEL2_EXTRA } from './level2_extra.js';

export const LESSONS = [
  {
    id: 'py-operators-005',
    title: 'Arithmetic & Logical Operators',
    topic: 'Operators',
    estimatedMinutes: 12,
    description: 'Perform math, comparisons, and short-circuit boolean logic in Python.',
    objectives: [
      'Distinguish true division (/), floor division (//), and modulo (%)',
      'Combine boolean rules with and, or, and not',
      'Understand operator precedence and short-circuit evaluation',
    ],
    concept: `### 1. Mental Model: Expressions That Compute or Decide
Operators combine values into new values. **Arithmetic operators** compute numbers, **comparison operators** (\`==\`, \`!=\`, \`<\`, \`>=\`) produce booleans, and **logical operators** (\`and\`, \`or\`, \`not\`) combine boolean rules.

### 2. Step-by-Step Mechanics
- **Division trio:**
  - \`/\` (**True division**): Always returns a \`float\` (\`10 / 2 == 5.0\`, \`7 / 2 == 3.5\`).
  - \`//\` (**Floor division**): Rounds down to the nearest whole number (\`7 // 2 == 3\`).
  - \`%\` (**Modulo**): Returns the remainder (\`7 % 2 == 1\`).
- **Exponentiation:** \`2 ** 5 == 32\` (not \`^\`, which is bitwise XOR!).
- **Short-circuiting:** In \`A and B\`, if \`A\` is \`False\`, Python never evaluates \`B\`. In \`A or B\`, if \`A\` is \`True\`, \`B\` is skipped.

### 3. Execution Trace Walkthrough
Converting \`185\` seconds into \`MM:SS\`:
1. \`185 // 60\` -> Whole minutes = \`3\`.
2. \`185 % 60\` -> Remaining seconds = \`5\`.
3. Result: \`3:05\`.

### 4. Best Practices & Pitfalls
- **\`=\` vs \`==\`:** \`=\` assigns a variable; \`==\` compares two values.
- **Guard modulo/division:** Always ensure the right-hand divisor is non-zero before \`/\`, \`//\`, or \`%\`.`,
    syntax: `\`\`\`python
print(7 / 2)   # 3.5 (float)
print(7 // 2)  # 3   (floor)
print(7 % 2)   # 1   (remainder)
\`\`\``,
    realWorldExample: 'Checking if a number is even using `n % 2 == 0`, formatting durations, or computing pagination pages.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Video Duration Formatter (HH:MM:SS)',
        scenario: 'Converting raw playback seconds from a media player into human-readable time.',
        code: `total_seconds = 3725\nhours = total_seconds // 3600\nminutes = (total_seconds % 3600) // 60\nseconds = total_seconds % 60\nprint(f"Playback: {hours:02d}:{minutes:02d}:{seconds:02d}")`,
        output: 'Playback: 01:02:05',
      },
      {
        title: 'Real-Time Example 2: Short-Circuit Safe Guard',
        scenario: 'Preventing ZeroDivisionError by checking divisor != 0 on the left side of and.',
        code: `total_clicks = 0\nconversions = 0\n# Left side is False, so right side (division) is safely skipped!\nhas_rate = total_clicks > 0 and (conversions / total_clicks) > 0.05\nprint("High conversion?", has_rate)`,
        output: 'High conversion? False',
      },
    ],
    runnableCode: `a, b = 17, 5\nprint("Division:", a / b)\nprint("Floor:", a // b)\nprint("Remainder:", a % b)\nprint("Power:", 2 ** 4)\nprint("Logic:", a > 10 and b < 10)\n`,
    expectedOutput: 'Division: 3.4\nFloor: 3\nRemainder: 2\nPower: 16\nLogic: True',
    commonMistakes: ['Confusing = (assignment) with == (equality check).', 'Using ^ instead of ** for exponentiation.'],
    exercise: {
      prompt: 'Print True if 24 is divisible by both 3 and 4, otherwise False.',
      starterCode: 'n = 24\nprint(n % 3 == 0 and n % 4 == 0)\n',
      hint: 'Use % and the and operator.',
    },
    relatedLessonIds: ['py-conditions-006'],
  },
  {
    id: 'py-conditions-006',
    title: 'Conditional Statements (if/elif/else)',
    topic: 'Control Flow',
    estimatedMinutes: 13,
    description: 'Branch program execution cleanly based on mutually exclusive boolean conditions.',
    objectives: ['Write if, elif, and else blocks', 'Order threshold conditions from most specific to general'],
    concept: `### 1. Mental Model: A Fork in the Road
An \`if / elif / else\` chain acts like a waterfall of gates. Python tests each condition from top to bottom and enters **only the very first branch** whose condition evaluates to \`True\`.

### 2. Step-by-Step Mechanics
- **\`if condition:\`** Required start of the decision chain.
- **\`elif condition:\`** ("else if") Checked only if all previous branches were \`False\`. You can have zero or many \`elif\` blocks.
- **\`else:\`** Optional catch-all executed when nothing above matched.
- **Threshold ordering:** Always order descending (\`>= 90\`, then \`>= 75\`) or ascending (\`< 10\`, then \`< 50\`) so a broader rule doesn’t shadow a stricter one.

### 3. Execution Trace Walkthrough
For \`score = 82\`:
1. \`if score >= 90:\` -> \`82 >= 90\` is \`False\`, skip.
2. \`elif score >= 75:\` -> \`82 >= 75\` is \`True\`! Enter branch, set \`grade = "B"\`.
3. Skip \`else\` entirely and continue after the block.

### 4. Best Practices & Pitfalls
- **Flatten deep nesting:** Use \`elif\` or early \`return\` guard clauses instead of nesting \`if\` inside \`else\`.`,
    syntax: `\`\`\`python
if score >= 90:
    grade = "A"
elif score >= 75:
    grade = "B"
else:
    grade = "C"
\`\`\``,
    realWorldExample: 'Validating user permissions, tiered shipping rates, and HTTP status handling.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: E-Commerce Tiered Shipping Calculator',
        scenario: 'Applying free shipping above $50, reduced shipping above $25, and standard rate otherwise.',
        code: `cart_total = 42.00\nis_prime = False\n\nif is_prime or cart_total >= 50:\n    shipping = 0.00\nelif cart_total >= 25:\n    shipping = 4.99\nelse:\n    shipping = 9.99\n\nprint(f"Cart: \${cart_total:.2f} | Shipping: \${shipping:.2f}")`,
        output: 'Cart: $42.00 | Shipping: $4.99',
      },
      {
        title: 'Real-Time Example 2: API Rate-Limit Health Check',
        scenario: 'Classifying remaining API quota into healthy, warning, or throttled states.',
        code: `remaining_calls = 4\nif remaining_calls <= 0:\n    status = "BLOCKED (429)"\nelif remaining_calls <= 10:\n    status = "WARNING: Low quota"\nelse:\n    status = "HEALTHY"\nprint("API Quota Status:", status)`,
        output: 'API Quota Status: WARNING: Low quota',
      },
    ],
    runnableCode: `temperature = 28\nif temperature > 30:\n    print("Hot")\nelif temperature >= 20:\n    print("Pleasant")\nelse:\n    print("Cool")\n`,
    expectedOutput: 'Pleasant',
    commonMistakes: ['Forgetting the trailing colon (:) at the end of if/elif/else lines.'],
    exercise: {
      prompt: 'Check if num = -5 is Positive, Negative, or Zero and print the label.',
      starterCode: 'num = -5\n# Write if/elif/else below\n',
      hint: 'Compare num > 0, num < 0, and else.',
    },
    relatedLessonIds: ['py-loops-007'],
  },
  {
    id: 'py-loops-007',
    title: 'For & While Loops',
    topic: 'Loops',
    estimatedMinutes: 16,
    description: 'Iterate over sequences with for loops and repeat until a condition changes with while loops.',
    objectives: ['Use range(start, stop, step) in for loops', 'Write safe while loops that always terminate'],
    concept: `### 1. Mental Model: Definite vs. Indefinite Repetition
Loops eliminate copy-pasted repetitive code. Python gives you two loops:
- **\`for\` loop (definite):** Iterates directly over every element of a sequence (list, string, dict, or \`range()\`).
- **\`while\` loop (indefinite):** Repeats as long as a boolean condition remains \`True\`.

### 2. Step-by-Step Mechanics
- **\`range(stop)\`:** \`0, 1, ..., stop - 1\`.
- **\`range(start, stop, step)\`:** Starts at \`start\`, stops *before* \`stop\`, advancing by \`step\` (can be negative, e.g. \`range(5, 0, -1)\`).
- **\`while\` termination:** Always update the state checked by the \`while\` condition inside the loop body, or it will run forever!

### 3. Execution Trace Walkthrough
Tracing \`total = 0; for n in range(1, 4): total += n\`:
- Iteration 1: \`n = 1\` -> \`total = 0 + 1 = 1\`
- Iteration 2: \`n = 2\` -> \`total = 1 + 2 = 3\`
- Iteration 3: \`n = 3\` -> \`total = 3 + 3 = 6\`
- \`range(1, 4)\` exhausted -> loop exits with \`total == 6\`.

### 4. Best Practices & Pitfalls
- **Don’t mutate a list while looping over it:** Iterate over a copy \`items[:]\` or build a new list with a comprehension.`,
    syntax: `\`\`\`python
for i in range(1, 5):
    print(i)

while retries > 0:
    retries -= 1
\`\`\``,
    realWorldExample: 'Summing prices in a cart, retrying failed API calls, or processing batch records.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Network Retry Loop with Max Attempts',
        scenario: 'Retrying a simulated flaky connection up to 3 times before giving up.',
        code: `attempt = 0\nmax_attempts = 3\nconnected = False\n\nwhile not connected and attempt < max_attempts:\n    attempt += 1\n    print(f"Connecting (attempt {attempt}/{max_attempts})...")\n    if attempt == 2:\n        connected = True\n\nprint("Result:", "Connected!" if connected else "Failed")`,
        output: 'Connecting (attempt 1/3)... | Connecting (attempt 2/3)... | Result: Connected!',
      },
      {
        title: 'Real-Time Example 2: Compound Interest Growth Table',
        scenario: 'Projecting an investment balance year by year using a for loop.',
        code: `balance = 1000.0\nrate = 0.08\nfor year in range(1, 4):\n    balance *= (1 + rate)\n    print(f"Year {year}: \${balance:,.2f}")`,
        output: 'Year 1: $1,080.00 | Year 2: $1,166.40 | Year 3: $1,259.71',
      },
    ],
    runnableCode: `total = 0\nfor n in range(1, 6):\n    total += n\nprint("Sum 1..5:", total)\n\ncount = 3\nwhile count > 0:\n    print("Countdown:", count)\n    count -= 1\n`,
    expectedOutput: 'Sum 1..5: 15\nCountdown: 3\nCountdown: 2\nCountdown: 1',
    commonMistakes: ['Forgetting to update the loop variable inside a while loop, creating an infinite loop.'],
    exercise: {
      prompt: 'Print all even numbers from 2 to 10 using a for loop.',
      starterCode: 'for i in range(2, 11, 2):\n    print(i)\n',
      hint: 'range(2, 11, 2) steps by 2.',
    },
    relatedLessonIds: ['py-lists-dicts-008'],
  },
  {
    id: 'py-lists-dicts-008',
    title: 'Lists, Tuples, Sets & Dictionaries',
    topic: 'Collections',
    estimatedMinutes: 18,
    description: 'Choose and manipulate Python’s four built-in collection types.',
    objectives: [
      'Choose the right container (list, tuple, set, dict) for each task',
      'Perform safe lookups, deduplication, and mutations',
    ],
    concept: `### 1. Mental Model: Choosing the Right Tool
Python’s four built-in collections cover 95% of data-modeling needs:
- **List \`[1, 2]\`:** Ordered, mutable, allows duplicates (like a todo list).
- **Tuple \`(1, 2)\`:** Ordered, **immutable**, allows duplicates (like a fixed coordinate).
- **Set \`{1, 2}\`:** Unordered, mutable, **unique** items, O(1) \`in\` lookup (like a badge/tag set).
- **Dictionary \`{"k": "v"}\`:** Key-value map with O(1) lookup by key (like a JSON object).

### 2. Step-by-Step Mechanics
- **Empty containers:** \`[]\`, \`()\`, \`set()\` (NOT \`{}\` which creates an empty dict!), and \`{}\`.
- **Safe dict reads:** \`d["missing"]\` crashes with \`KeyError\`; \`d.get("missing", default)\` returns \`default\`.
- **Membership speed:** \`x in my_set\` is O(1) instant; \`x in my_list\` scans linearly in O(n).

### 3. Execution Trace Walkthrough
Deduplicating tags \`["py", "api", "py"]\`:
1. \`set(["py", "api", "py"])\` -> \`{"py", "api"}\` (removes duplicate \`"py"\`).
2. \`sorted(...)\` -> \`["api", "py"]\` (returns a clean sorted list).

### 4. Best Practices & Pitfalls
- **Tuple 1-element gotcha:** Write \`(42,)\` with a trailing comma—\`(42)\` is just the integer \`42\`.`,
    syntax: `\`\`\`python
nums = [1, 2, 3]
coords = (17.38, 78.48)
unique = set([1, 1, 2])
user = {"name": "Ada", "role": "Engineer"}
\`\`\``,
    realWorldExample: 'Representing JSON API responses, unique tags, or coordinate pairs.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: User Role & Permission Lookup',
        scenario: 'Combining a dictionary of role permissions with O(1) set membership.',
        code: `role_perms = {\n    "viewer": {"read"},\n    "editor": {"read", "write"},\n    "admin": {"read", "write", "delete"},\n}\nuser_role = "editor"\ncan_delete = "delete" in role_perms.get(user_role, set())\nprint("Editor can delete?", can_delete)`,
        output: 'Editor can delete? False',
      },
      {
        title: 'Real-Time Example 2: Deduplicating & Sorting Search Tags',
        scenario: 'Cleaning user-submitted article tags with set() and sorted().',
        code: `submitted = ["python", "web", "python", "api", "web"]\nunique_tags = sorted(set(submitted))\nprint("Clean tags:", unique_tags)`,
        output: "Clean tags: ['api', 'python', 'web']",
      },
    ],
    runnableCode: `skills = ["Python", "SQL"]\nskills.append("DSA")\nprint("List:", skills)\n\nunique_nums = set([1, 2, 2, 3])\nprint("Set:", sorted(unique_nums))\n\nprofile = {"name": "Ada", "level": 2}\nprint("Dict:", profile.get("name"), profile["level"])\n`,
    expectedOutput: "List: ['Python', 'SQL', 'DSA']\nSet: [1, 2, 3]\nDict: Ada 2",
    commonMistakes: ['Accessing a missing dictionary key with d["missing"] instead of d.get("missing") raises KeyError.'],
    exercise: {
      prompt: 'Create a dictionary for a book with title and pages, then print its title.',
      starterCode: 'book = {"title": "Clean Code", "pages": 464}\nprint(book["title"])\n',
      hint: 'Use curly braces with key: value pairs.',
    },
    relatedLessonIds: ['py-nested-data-026'],
  },
  {
    id: 'py-nested-data-026',
    title: 'Working with Nested Lists & Dicts',
    topic: 'Data Modeling',
    estimatedMinutes: 16,
    description: 'Model and query realistic e-commerce carts, user profiles, and API payloads using nested structures.',
    objectives: [
      'Traverse lists of dictionaries safely',
      'Compute totals and group records from nested payloads',
    ],
    concept: `### 1. Mental Model: Tree-Shaped Data in Python
Real APIs and databases rarely return flat lists of numbers—they return **nested structures**: a list of order dictionaries, where each order contains a list of item dictionaries.

### 2. Step-by-Step Mechanics
- **Peeling layers:** Access outer to inner: \`order["items"][0]["price"]\`.
- **Safe optional keys:** Use \`item.get("discount", 0)\` or \`(user.get("address") or {}).get("city", "N/A")\` when nested keys may be missing or \`None\`.
- **Aggregating:** Loop over records and accumulate totals, counts, or grouped lists.

### 3. Execution Trace Walkthrough
Summing \`cart = [{"price": 20, "qty": 2}, {"price": 5, "qty": 3}]\`:
1. Item 1: \`20 * 2 = 40\` -> \`subtotal = 40\`.
2. Item 2: \`5 * 3 = 15\` -> \`subtotal = 55\`.

### 4. Best Practices & Pitfalls
- **Validate shape early:** Always check \`if not items:\` or default missing lists to \`[]\` with \`.get("items", [])\`.`,
    syntax: `\`\`\`python
for item in cart:
    total += item["price"] * item.get("qty", 1)
\`\`\``,
    realWorldExample: 'Calculating an e-commerce checkout receipt with item subtotals, tax, and category filtering.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Filtering Active Admin Directory',
        scenario: 'Querying nested user records to extract emails of active administrators.',
        code: `users = [\n    {"name": "Ada", "role": "admin", "active": True},\n    {"name": "Bob", "role": "user", "active": True},\n    {"name": "Cara", "role": "admin", "active": False},\n]\nactive_admins = [u["name"] for u in users if u["role"] == "admin" and u["active"]]\nprint("Active admins:", active_admins)`,
        output: "Active admins: ['Ada']",
      },
      {
        title: 'Real-Time Example 2: Multi-Order Revenue Summary',
        scenario: 'Summing line items across multiple nested customer orders.',
        code: `orders = [\n    {"id": 1, "items": [{"price": 30, "qty": 1}, {"price": 10, "qty": 2}]},\n    {"id": 2, "items": [{"price": 50, "qty": 1}]},\n]\ngrand_total = sum(it["price"] * it["qty"] for o in orders for it in o.get("items", []))\nprint("Grand total: $" + str(grand_total))`,
        output: 'Grand total: $100',
      },
    ],
    runnableCode: `# Real-time example: E-commerce Checkout Receipt\ncart = [\n    {"name": "Mechanical Keyboard", "price": 75.0, "qty": 1},\n    {"name": "USB-C Cable", "price": 12.5, "qty": 2},\n    {"name": "Mouse Pad", "price": 15.0, "qty": 1},\n]\n\nsubtotal = 0.0\nfor item in cart:\n    line_total = item["price"] * item["qty"]\n    subtotal += line_total\n    print(f"{item['name']} x{item['qty']}: \${line_total:.2f}")\n\ntax = subtotal * 0.08\nprint(f"Subtotal: \${subtotal:.2f} | Tax: \${tax:.2f} | Total: \${subtotal + tax:.2f}")\n`,
    expectedOutput: 'Mechanical Keyboard x1: $75.00\nUSB-C Cable x2: $25.00\nMouse Pad x1: $15.00\nSubtotal: $115.00 | Tax: $9.20 | Total: $124.20',
    commonMistakes: [
      'Using item["qty"] when a key might be optional—use item.get("qty", 1) for safer lookups.',
    ],
    exercise: {
      prompt: 'Print the name of every student in students with score >= 80.',
      starterCode: 'students = [{"name": "Ada", "score": 92}, {"name": "Bob", "score": 74}, {"name": "Cara", "score": 85}]\n# Print passing student names\n',
      hint: 'Loop over students and check s["score"] >= 80.',
    },
    relatedLessonIds: ['py-lists-dicts-008', 'py-enum-zip-036'],
  },
  ...LEVEL2_EXTRA,
];
