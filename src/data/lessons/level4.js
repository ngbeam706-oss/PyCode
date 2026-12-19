import { LEVEL4_EXTRA } from './level4_extra.js';

export const LESSONS = [
  {
    id: 'py-exceptions-012',
    title: 'Exception Handling (try/except/finally)',
    topic: 'Exceptions',
    estimatedMinutes: 14,
    description: 'Handle runtime errors gracefully using try, except, else, and finally.',
    objectives: ['Catch specific exception types', 'Use finally for cleanup'],
    concept: `### 1. Mental Model: Graceful Recovery vs. Crashing
Exceptions are Python’s structured way of signaling runtime errors (invalid input, division by zero, missing files). \`try/except/else/finally\` lets your code catch expected failures, recover cleanly, and always release resources.

### 2. Step-by-Step Mechanics
- **\`try:\`** Runs potentially failing code.
- **\`except SomeError as err:\`** Catches *only* the specified exception type(s).
- **\`else:\`** Runs only when \`try\` completed with zero exceptions.
- **\`finally:\`** Always runs—even if an exception occurred or a \`return\` was hit—to clean up locks/connections.

### 3. Execution Trace Walkthrough
Calling \`safe_divide(10, 0)\`:
1. Enters \`try:\`, executes \`10 / 0\` -> raises \`ZeroDivisionError\`.
2. Matches \`except ZeroDivisionError:\` -> returns \`"Cannot divide by zero"\`.

### 4. Best Practices & Pitfalls
- **Never write bare \`except:\`**—it silently catches typos (\`NameError\`) and interrupts, masking real bugs.`,
    syntax: `\`\`\`python
try:
    val = int("abc")
except ValueError:
    print("Invalid integer")
\`\`\``,
    realWorldExample: 'Safely parsing user input or JSON payloads.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Safe JSON Payload Parser',
        scenario: 'Returning a clean error message when malformed JSON arrives.',
        code: `import json\ndef parse_body(raw):\n    try:\n        return json.loads(raw)\n    except json.JSONDecodeError as e:\n        return {"error": f"Invalid JSON at pos {e.pos}"}\nprint(parse_body("{bad}"))`,
        output: "{'error': 'Invalid JSON at pos 1'}",
      },
      {
        title: 'Real-Time Example 2: Guaranteed Lock Release',
        scenario: 'Using finally to ensure cleanup runs even after an error.',
        code: `try:\n    res = 10 / 0\nexcept ZeroDivisionError:\n    print("Handled divide by zero")\nfinally:\n    print("Cleanup complete")`,
        output: 'Handled divide by zero | Cleanup complete',
      },
    ],
    runnableCode: `def safe_divide(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        return "Cannot divide by zero"\n\nprint(safe_divide(10, 2))\nprint(safe_divide(10, 0))\n`,
    expectedOutput: '5.0\nCannot divide by zero',
    commonMistakes: ['Using bare except: hides unexpected bugs. Always catch specific exceptions.'],
    exercise: {
      prompt: 'Catch ValueError when converting "42x" with int().',
      starterCode: 'try:\n    num = int("42x")\nexcept ValueError:\n    print("Handled ValueError")\n',
      hint: 'Wrap int("42x") in try/except ValueError.',
    },
    relatedLessonIds: ['py-oop-013'],
  },
  {
    id: 'py-oop-013',
    title: 'Classes, Objects & Inheritance',
    topic: 'OOP',
    estimatedMinutes: 18,
    description: 'Model real-world entities with classes, methods, and inheritance.',
    objectives: ['Define __init__ and instance methods', 'Extend a base class using super()'],
    concept: `### 1. Mental Model: Blueprints (Classes) & Instances (Objects)
A **class** is a blueprint combining data (attributes) and behavior (methods). An **object** is a concrete instance built from that blueprint. **Inheritance** lets a specialized subclass reuse and extend a parent class.

### 2. Step-by-Step Mechanics
- **\`__init__(self, ...)\`:** Runs automatically when instantiating \`Rectangle(4, 6)\` to set instance attributes.
- **\`self\`:** Refers to the specific object on which the method was called.
- **Method overriding & \`super()\`:** A subclass can override a parent method (like \`area()\`) or call \`super().__init__(...)\` to reuse parent setup.

### 3. Execution Trace Walkthrough
1. \`rect = Rectangle(4, 6)\` allocates a \`Rectangle\` and calls \`__init__(rect, 4, 6)\`.
2. \`rect.area()\` looks up \`area\` on \`Rectangle\`, computes \`4 * 6 = 24\`, and returns \`24\`.

### 4. Best Practices & Pitfalls
- **Always include \`self\`** as the first parameter of every instance method.`,
    syntax: `\`\`\`python
class Animal:
    def speak(self):
        return "..."
\`\`\``,
    realWorldExample: 'Modeling domain entities like Users, Orders, or UI Widgets.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Bank Account with Deposit/Withdraw',
        scenario: 'Encapsulating balance state and business rules inside a class.',
        code: `class BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n    def deposit(self, amt):\n        self.balance += amt\n        return self.balance\nacc = BankAccount("Ada", 100)\nprint(acc.owner, "Balance:", acc.deposit(50))`,
        output: 'Ada Balance: 150',
      },
      {
        title: 'Real-Time Example 2: AdminUser Extending Base User',
        scenario: 'Reusing parent initialization with super().',
        code: `class User:\n    def __init__(self, name): self.name = name\nclass Admin(User):\n    def __init__(self, name, level): super().__init__(name); self.level = level\na = Admin("Vinay", 3)\nprint(a.name, "Level:", a.level)`,
        output: 'Vinay Level: 3',
      },
    ],
    runnableCode: `class Shape:\n    def area(self):\n        return 0\n\nclass Rectangle(Shape):\n    def __init__(self, w, h):\n        self.w = w\n        self.h = h\n    def area(self):\n        return self.w * self.h\n\nrect = Rectangle(4, 6)\nprint("Area:", rect.area())\n`,
    expectedOutput: 'Area: 24',
    commonMistakes: ['Forgetting self as the first parameter of instance methods.'],
    exercise: {
      prompt: 'Create a Dog class with a bark() method returning "Woof!".',
      starterCode: 'class Dog:\n    def bark(self):\n        return "Woof!"\n\nprint(Dog().bark())\n',
      hint: 'Define def bark(self): inside class Dog.',
    },
    relatedLessonIds: ['py-comprehensions-014'],
  },
  {
    id: 'py-comprehensions-014',
    title: 'List, Set & Dict Comprehensions',
    topic: 'Comprehensions',
    estimatedMinutes: 12,
    description: 'Write concise, Pythonic transformations of lists and dictionaries.',
    objectives: ['Create filtered list comprehensions', 'Build dictionary comprehensions'],
    concept: `### 1. Mental Model: Declarative Collection Building
Instead of creating an empty list \`res = []\` and calling \`res.append(...)\` inside a \`for\` loop, comprehensions express *what* you want to build in one readable, C-speed expression.

### 2. Step-by-Step Mechanics
- **List comprehension:** \`[expr for x in seq if cond]\`
- **Dict comprehension:** \`{k_expr: v_expr for x in seq if cond}\`
- **Set comprehension:** \`{expr for x in seq}\` (automatically deduplicates)

### 3. Execution Trace Walkthrough
\`[n ** 2 for n in [1, 2, 3, 4] if n % 2 == 0]\`:
1. \`n=1\` -> \`1 % 2 == 0\` False (skip).
2. \`n=2\` -> True -> append \`4\`.
3. \`n=3\` -> False (skip).
4. \`n=4\` -> True -> append \`16\` -> \`[4, 16]\`.

### 4. Best Practices & Pitfalls
- **Keep it readable:** Never nest 3 loops inside one comprehension—use a regular \`for\` loop for complex logic.`,
    syntax: `\`\`\`python
squares = [x * x for x in range(5) if x % 2 == 0]
\`\`\``,
    realWorldExample: 'Transforming API records or filtering datasets in one line.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Indexing Users by ID',
        scenario: 'Building an O(1) lookup dictionary from a list of user records.',
        code: `users = [{"id": 10, "name": "Ada"}, {"id": 20, "name": "Bob"}]\nby_id = {u["id"]: u["name"] for u in users}\nprint("User 20:", by_id[20])`,
        output: 'User 20: Bob',
      },
      {
        title: 'Real-Time Example 2: Extracting Clean Domain Names',
        scenario: 'Normalizing and deduplicating email domains with a set comprehension.',
        code: `emails = ["a@Py.org", "b@py.org", "c@dev.io"]\ndomains = sorted({e.split("@")[1].lower() for e in emails})\nprint("Domains:", domains)`,
        output: "Domains: ['dev.io', 'py.org']",
      },
    ],
    runnableCode: `nums = [1, 2, 3, 4, 5, 6]\neven_squares = [n ** 2 for n in nums if n % 2 == 0]\nlookup = {n: n ** 2 for n in range(1, 4)}\nprint(even_squares)\nprint(lookup)\n`,
    expectedOutput: '[4, 16, 36]\n{1: 1, 2: 4, 3: 9}',
    commonMistakes: ['Nesting too many comprehensions hurts readability; use a regular loop for complex logic.'],
    exercise: {
      prompt: 'Create a list of lengths for words = ["hi", "python", "lab"] using a comprehension.',
      starterCode: 'words = ["hi", "python", "lab"]\nlengths = [len(w) for w in words]\nprint(lengths)\n',
      hint: '[len(w) for w in words]',
    },
    relatedLessonIds: ['py-magic-methods-029'],
  },
  {
    id: 'py-magic-methods-029',
    title: 'Dunder Methods & @dataclass',
    topic: 'Modern OOP',
    estimatedMinutes: 16,
    description: 'Eliminate boilerplate in data-holding classes using @dataclass and customize string/equality behavior.',
    objectives: [
      'Use @dataclass for automatic __init__, __repr__, and __eq__',
      'Add computed properties and validation methods',
    ],
    concept: `### 1. Mental Model: Zero-Boilerplate Data Models With @dataclass
Writing \`__init__\`, \`__repr__\`, and \`__eq__\` by hand for every data class is tedious and error-prone. \`@dataclass\` inspects your type-annotated fields and generates all three methods automatically.

### 2. Step-by-Step Mechanics
- **Auto-generated \`__repr__\`:** Prints \`InvoiceItem(title='Cloud Hosting', unit_price=29.99, quantity=2)\` instead of \`<__main__.InvoiceItem object at 0x...>\`.
- **Auto-generated \`__eq__\`:** Compares instances by field values rather than memory address.
- **\`@dataclass(frozen=True)\`:** Makes instances immutable and hashable.

### 3. Execution Trace Walkthrough
1. \`a = InvoiceItem("Cloud Hosting", 29.99, 2)\`
2. \`b = InvoiceItem("Cloud Hosting", 29.99, 2)\`
3. \`a == b\` compares \`(a.title, a.unit_price, a.quantity) == (b.title, ...)\` -> \`True\`.

### 4. Best Practices & Pitfalls
- **Mutable field defaults:** Never write \`items: list = []\`; use \`items: list = field(default_factory=list)\`.`,
    syntax: `\`\`\`python
from dataclasses import dataclass
@dataclass
class Product:
    name: str
    price: float
\`\`\``,
    realWorldExample: 'Representing API DTOs, configuration objects, or financial transactions.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Immutable Config Value Object',
        scenario: 'Using frozen=True so settings cannot be mutated accidentally.',
        code: `from dataclasses import dataclass\n@dataclass(frozen=True)\nclass AppConfig:\n    env: str\n    timeout: int = 5\ncfg = AppConfig("prod", 10)\nprint(cfg)`,
        output: "AppConfig(env='prod', timeout=10)",
      },
      {
        title: 'Real-Time Example 2: Safe List Default with field()',
        scenario: 'Using default_factory=list so each Order gets its own items list.',
        code: `from dataclasses import dataclass, field\n@dataclass\nclass Order:\n    id: int\n    items: list[str] = field(default_factory=list)\no1 = Order(1); o1.items.append("Book")\nprint(o1, "| Empty o2:", Order(2))`,
        output: "Order(id=1, items=['Book']) | Empty o2: Order(id=2, items=[])",
      },
    ],
    runnableCode: `from dataclasses import dataclass\n\n@dataclass\nclass InvoiceItem:\n    title: str\n    unit_price: float\n    quantity: int = 1\n\n    def total(self) -> float:\n        return round(self.unit_price * self.quantity, 2)\n\na = InvoiceItem("Cloud Hosting", 29.99, 2)\nb = InvoiceItem("Cloud Hosting", 29.99, 2)\nprint(a)\nprint("Equal?", a == b)\nprint("Line total:", a.total())\n`,
    expectedOutput: "InvoiceItem(title='Cloud Hosting', unit_price=29.99, quantity=2)\nEqual? True\nLine total: 59.98",
    commonMistakes: [
      'Using a mutable list [] as a default field value directly—use field(default_factory=list) instead.',
    ],
    exercise: {
      prompt: 'Create a @dataclass User(username: str, active: bool = True) and print an instance.',
      starterCode: 'from dataclasses import dataclass\n\n@dataclass\nclass User:\n    username: str\n    active: bool = True\n\nprint(User("vinay"))\n',
      hint: 'Decorate class User with @dataclass.',
    },
    relatedLessonIds: ['py-custom-exc-041'],
  },
  ...LEVEL4_EXTRA,
];
