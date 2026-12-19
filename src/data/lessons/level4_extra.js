export const LEVEL4_EXTRA = [
  {
    id: 'py-custom-exc-041',
    title: 'Custom Exceptions & Validation',
    topic: 'Exceptions',
    estimatedMinutes: 13,
    description: 'Define domain-specific exception classes and raise meaningful errors.',
    objectives: [
      'Subclass Exception for custom domain errors',
      'Raise exceptions early with clear messages',
    ],
    concept: `### 1. Mental Model: Naming Domain Failures Explicitly
Generic \`ValueError\` or \`Exception\` messages force callers to parse error strings. Subclassing \`Exception\` lets you define domain-specific error types like \`InsufficientFundsError\` or \`RateLimitError\`.

### 2. Step-by-Step Mechanics
- **Minimal class:** \`class InsufficientFundsError(Exception): pass\` inherits full traceback and message support.
- **Extra context:** Override \`__init__\` if callers need structured fields like \`err.retry_after\`.

### 3. Execution Trace Walkthrough
1. \`withdraw(60, 90)\` checks \`90 > 60\` -> raises \`InsufficientFundsError("Short by $30.00")\`.
2. \`except InsufficientFundsError as err:\` catches only that business error and prints it cleanly.

### 4. Best Practices & Pitfalls
- **Always inherit from \`Exception\`**, never \`BaseException\` (so system exits/interrupts aren’t caught).`,
    syntax: `\`\`\`python
class ValidationError(Exception):
    pass
\`\`\``,
    realWorldExample: 'Banking withdrawals, payment validation, and API request guards.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: API Rate Limit Exception',
        scenario: 'Carrying retry_after metadata on a custom exception.',
        code: `class RateLimitError(Exception):\n    def __init__(self, retry_after):\n        super().__init__(f"Retry in {retry_after}s")\n        self.retry_after = retry_after\ntry:\n    raise RateLimitError(30)\nexcept RateLimitError as e:\n    print(e, "| wait:", e.retry_after)`,
        output: 'Retry in 30s | wait: 30',
      },
      {
        title: 'Real-Time Example 2: Coupon Expiry Guard',
        scenario: 'Raising a clear domain error when an expired promo code is submitted.',
        code: `class ExpiredPromoError(Exception): pass\ndef apply_promo(expired):\n    if expired: raise ExpiredPromoError("Promo code expired")\ntry: apply_promo(True)\nexcept ExpiredPromoError as e: print(e)`,
        output: 'Promo code expired',
      },
    ],
    runnableCode: `# Real-time example: Bank Account Withdrawal Validation\nclass InsufficientFundsError(Exception):\n    pass\n\ndef withdraw(balance, amount):\n    if amount <= 0:\n        raise ValueError("Withdrawal amount must be positive")\n    if amount > balance:\n        raise InsufficientFundsError(f"Short by \${amount - balance:.2f}")\n    return balance - amount\n\ntry:\n    print("New balance:", withdraw(100, 40))\n    withdraw(60, 90)\nexcept InsufficientFundsError as err:\n    print("Blocked:", err)\n`,
    expectedOutput: 'New balance: 60\nBlocked: Short by $30.00',
    commonMistakes: ['Raising a bare Exception("...") instead of a descriptive custom class makes targeted except blocks impossible.'],
    exercise: {
      prompt: 'Define InvalidAgeError(Exception) and raise it if age < 0.',
      starterCode: 'class InvalidAgeError(Exception): pass\n\ndef set_age(age):\n    if age < 0:\n        raise InvalidAgeError("Age cannot be negative")\n    return age\n\ntry:\n    set_age(-3)\nexcept InvalidAgeError as e:\n    print("Caught:", e)\n',
      hint: 'Subclass Exception.',
    },
    relatedLessonIds: ['py-property-abc-042'],
  },
  {
    id: 'py-property-abc-042',
    title: '@property, @classmethod & Polymorphism',
    topic: 'OOP',
    estimatedMinutes: 16,
    description: 'Protect class invariants with @property and build polymorphic interfaces.',
    objectives: [
      'Compute derived attributes with @property',
      'Write alternative constructors with @classmethod',
      'Design polymorphic payment/notification handlers',
    ],
    concept: `### 1. Mental Model: Controlled Attribute Access & Shared Contracts
\`@property\` lets you expose computed or validated attributes with clean dot syntax (\`obj.price\`), \`@classmethod\` provides factory constructors (\`User.from_dict()\`), and **polymorphism** lets different classes be used interchangeably via a shared method name.

### 2. Step-by-Step Mechanics
- **\`@property\` + \`@prop.setter\`:** Runs getter/setter logic transparently on attribute read/write.
- **\`@classmethod\`:** Receives \`cls\` instead of \`self\`, so subclasses inherit factory constructors automatically.
- **Duck-typed polymorphism:** \`checkout(processor, total)\` works with *any* object implementing \`.pay(amount)\`.

### 3. Execution Trace Walkthrough
1. \`for p in [CardPayment(), WalletPayment()]:\`
2. First iteration calls \`CardPayment.pay(49.99)\`.
3. Second iteration calls \`WalletPayment.pay(49.99)\`.

### 4. Best Practices & Pitfalls
- **No parentheses on properties:** Access \`celsius.fahrenheit\`, never \`celsius.fahrenheit()\`.`,
    syntax: `\`\`\`python
@property
def full_name(self):
    return f"{self.first} {self.last}"
\`\`\``,
    realWorldExample: 'Polymorphic payment processors (Card, UPI, Wallet) sharing a common `.pay(amount)` contract.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Validated @property Setter',
        scenario: 'Ensuring product price can never be set below zero.',
        code: `class Product:\n    def __init__(self, price): self.price = price\n    @property\n    def price(self): return self._price\n    @price.setter\n    def price(self, v):\n        if v < 0: raise ValueError("Negative price")\n        self._price = v\np = Product(25); print("Price:", p.price)`,
        output: 'Price: 25',
      },
      {
        title: 'Real-Time Example 2: @classmethod Factory',
        scenario: 'Constructing a User from a JSON-style dictionary.',
        code: `class User:\n    def __init__(self, name): self.name = name\n    @classmethod\n    def from_dict(cls, d): return cls(d["name"])\nprint(User.from_dict({"name": "Ada"}).name)`,
        output: 'Ada',
      },
    ],
    runnableCode: `# Real-time example: Polymorphic Payment Processors\nclass CardPayment:\n    def pay(self, amount): return f"Charged \${amount:.2f} via Card"\n\nclass WalletPayment:\n    def pay(self, amount): return f"Paid \${amount:.2f} from Digital Wallet"\n\ndef checkout(processor, total):\n    print(processor.pay(total))\n\nfor p in [CardPayment(), WalletPayment()]:\n    checkout(p, 49.99)\n`,
    expectedOutput: 'Charged $49.99 via Card\nPaid $49.99 from Digital Wallet',
    commonMistakes: ['Calling a @property like a method (obj.prop()) raises TypeError.'],
    exercise: {
      prompt: 'Add a @property fahrenheit to Celsius(temp) returning self.c * 9/5 + 32.',
      starterCode: 'class Celsius:\n    def __init__(self, c):\n        self.c = c\n    @property\n    def fahrenheit(self):\n        return self.c * 9 / 5 + 32\n\nprint(Celsius(25).fahrenheit)\n',
      hint: 'Decorate def fahrenheit(self): with @property.',
    },
    relatedLessonIds: ['py-composition-071'],
  },
  {
    id: 'py-composition-071',
    title: 'Composition vs. Inheritance',
    topic: 'OOP',
    estimatedMinutes: 15,
    description: 'Build flexible classes by composing small collaborator objects instead of deep inheritance trees.',
    objectives: ['Favor "has-a" composition over brittle "is-a" chains', 'Inject dependencies via __init__'],
    concept: `### 1. Mental Model: "Has-A" Flexibility Over "Is-A" Rigidity
Inheritance ("is-a") tightly couples a subclass to its parent’s internals. **Composition** ("has-a") passes collaborator objects into \`__init__\`, letting you swap behaviors at runtime without class explosions.

### 2. Step-by-Step Mechanics
- **Dependency injection:** \`OrderService(notifier)\` accepts any object with \`.send(msg)\`.
- **Runtime swapping:** Switch between \`EmailNotifier()\`, \`SMSNotifier()\`, or a test stub without touching \`OrderService\`.

### 3. Execution Trace Walkthrough
1. \`OrderService(EmailNotifier()).place_order(101)\` delegates to \`EmailNotifier.send(...)\`.
2. \`OrderService(SMSNotifier()).place_order(102)\` delegates to \`SMSNotifier.send(...)\`.

### 4. Best Practices & Pitfalls
- **Favor composition over deep inheritance** whenever behaviors vary independently.`,
    syntax: `\`\`\`python
class OrderService:
    def __init__(self, notifier): self.notifier = notifier
\`\`\``,
    realWorldExample: 'Injecting an EmailNotifier or MockNotifier into an OrderService.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Swappable Cache Backend',
        scenario: 'Injecting a memory cache into a service class.',
        code: `class MemCache:\n    def __init__(self): self.d = {}\n    def get(self, k): return self.d.get(k)\nclass Repo:\n    def __init__(self, cache): self.cache = cache\nr = Repo(MemCache()); r.cache.d["u1"] = "Ada"\nprint(r.cache.get("u1"))`,
        output: 'Ada',
      },
      {
        title: 'Real-Time Example 2: Multi-Channel Logger',
        scenario: 'Composing a formatter inside a logger.',
        code: `class JsonFmt:\n    def fmt(self, m): return f'{{"msg": "{m}"}}'\nclass Logger:\n    def __init__(self, f): self.f = f\n    def log(self, m): print(self.f.fmt(m))\nLogger(JsonFmt()).log("started")`,
        output: '{"msg": "started"}',
      },
    ],
    runnableCode: `class EmailNotifier:\n    def send(self, msg): print("EMAIL:", msg)\n\nclass SMSNotifier:\n    def send(self, msg): print("SMS:", msg)\n\nclass OrderService:\n    def __init__(self, notifier):\n        self.notifier = notifier\n    def place_order(self, order_id):\n        self.notifier.send(f"Order #{order_id} confirmed")\n\nOrderService(EmailNotifier()).place_order(101)\nOrderService(SMSNotifier()).place_order(102)\n`,
    expectedOutput: 'EMAIL: Order #101 confirmed\nSMS: Order #102 confirmed',
    commonMistakes: ['Overusing multiple inheritance when simple composition is clearer and easier to test.'],
    exercise: { prompt: 'Create a PushNotifier with send(msg) printing "PUSH: " + msg and pass it to OrderService.', starterCode: 'class PushNotifier:\n    def send(self, msg): print("PUSH:", msg)\nPushNotifier().send("Shipped")\n', hint: 'Implement def send(self, msg):.' },
    relatedLessonIds: ['py-abc-interfaces-072'],
  },
  {
    id: 'py-abc-interfaces-072',
    title: 'Abstract Base Classes (abc.ABC)',
    topic: 'OOP',
    estimatedMinutes: 14,
    description: 'Enforce required methods on subclasses using ABC and @abstractmethod.',
    objectives: ['Define abstract interfaces with abc.ABC', 'Prevent instantiating incomplete subclasses'],
    concept: `### 1. Mental Model: Enforcing Interface Contracts at Instantiation
Duck typing is flexible, but sometimes you want Python to **guarantee** that every plugin or driver implements required methods before it can ever be created. \`abc.ABC\` enforces that contract.

### 2. Step-by-Step Mechanics
- **\`class Exporter(ABC):\`** Marks the base class as abstract.
- **\`@abstractmethod\`:** Any subclass that omits this method raises \`TypeError: Can't instantiate abstract class...\` when instantiated.

### 3. Execution Trace Walkthrough
1. \`JSONExporter\` implements \`export()\` -> \`JSONExporter()\` succeeds.
2. A subclass \`BrokenExporter(Exporter)\` without \`export()\` -> \`BrokenExporter()\` fails immediately with \`TypeError\`.

### 4. Best Practices & Pitfalls
- **Use \`ABC\` for plugin systems** and storage/payment drivers where missing methods must fail fast.`,
    syntax: `\`\`\`python
from abc import ABC, abstractmethod
class Exporter(ABC):
    @abstractmethod
    def export(self, data): ...
\`\`\``,
    realWorldExample: 'Plugin architectures for CSV, JSON, and Markdown exporters.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Storage Driver Contract',
        scenario: 'Enforcing save() across LocalStorage and CloudStorage drivers.',
        code: `from abc import ABC, abstractmethod\nclass Storage(ABC):\n    @abstractmethod\n    def save(self, key, val): pass\nclass MemoryStorage(Storage):\n    def save(self, k, v): return f"Saved {k}={v}"\nprint(MemoryStorage().save("theme", "dark"))`,
        output: 'Saved theme=dark',
      },
      {
        title: 'Real-Time Example 2: Catching Incomplete Plugin',
        scenario: 'Verifying Python blocks instantiating a subclass missing an abstract method.',
        code: `from abc import ABC, abstractmethod\nclass Plugin(ABC):\n    @abstractmethod\n    def run(self): pass\nclass Broken(Plugin): pass\ntry: Broken()\nexcept TypeError as e: print("Blocked:", e)`,
        output: "Blocked: Can't instantiate abstract class Broken...",
      },
    ],
    runnableCode: `from abc import ABC, abstractmethod\nimport json\n\nclass Exporter(ABC):\n    @abstractmethod\n    def export(self, data: dict) -> str:\n        pass\n\nclass JSONExporter(Exporter):\n    def export(self, data: dict) -> str:\n        return json.dumps(data)\n\nprint(JSONExporter().export({"status": "ok"}))\n`,
    expectedOutput: '{"status": "ok"}',
    commonMistakes: ['Trying to instantiate an ABC subclass that missed an @abstractmethod raises TypeError.'],
    exercise: { prompt: 'Create a TextExporter(Exporter) returning str(data) and call it.', starterCode: 'from abc import ABC, abstractmethod\nclass Exporter(ABC):\n    @abstractmethod\n    def export(self, d): pass\nclass TextExporter(Exporter):\n    def export(self, d): return str(d)\nprint(TextExporter().export({"a": 1}))\n', hint: 'Implement export(self, d).' },
    relatedLessonIds: ['py-dunder-ops-073'],
  },
  {
    id: 'py-dunder-ops-073',
    title: 'Operator Overloading (__len__, __add__, __lt__)',
    topic: 'Modern OOP',
    estimatedMinutes: 15,
    description: 'Make custom classes work seamlessly with len(), +, <, and sorted().',
    objectives: ['Implement __len__ and __add__', 'Enable sorting custom objects with __lt__'],
    concept: `### 1. Mental Model: Plugging Your Classes Into Python’s Built-In Operators
Python’s operators (\`+\`, \`<\`, \`==\`) and built-in functions (\`len()\`, \`sorted()\`) work by calling special **dunder** methods on objects. Implementing them makes your domain classes feel native.

### 2. Step-by-Step Mechanics
- **\`__len__(self)\`:** Powers \`len(obj)\`.
- **\`__add__(self, other)\`:** Powers \`a + b\` (always return a *new* object, never mutate \`self\`).
- **\`__lt__(self, other)\`:** Powers \`a < b\` and \`sorted(items)\`.
- **\`__repr__(self)\`:** Controls how objects print in lists and consoles.

### 3. Execution Trace Walkthrough
1. \`Money(19.50) + Money(5.25)\` calls \`Money.__add__(self, other)\`.
2. Computes \`19.50 + 5.25 = 24.75\` and returns \`Money(24.75)\`.

### 4. Best Practices & Pitfalls
- **Never mutate \`self\` inside \`__add__\`**—users expect \`c = a + b\` to leave \`a\` and \`b\` unchanged.`,
    syntax: `\`\`\`python
def __add__(self, other):
    return Money(self.cents + other.cents)
\`\`\``,
    realWorldExample: 'Adding Money/Duration objects or sorting Task objects by priority.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Sortable Priority Tasks',
        scenario: 'Using __lt__ so sorted() orders Task objects automatically.',
        code: `class Task:\n    def __init__(self, prio, name): self.prio, self.name = prio, name\n    def __lt__(self, other): return self.prio < other.prio\n    def __repr__(self): return f"P{self.prio}:{self.name}"\nprint(sorted([Task(3, "Docs"), Task(1, "Fix")]))`,
        output: '[P1:Fix, P3:Docs]',
      },
      {
        title: 'Real-Time Example 2: Cart Length with __len__',
        scenario: 'Supporting len(cart) directly on a custom Cart class.',
        code: `class Cart:\n    def __init__(self, items): self.items = items\n    def __len__(self): return len(self.items)\nprint("Items:", len(Cart(["Pen", "Book"])))`,
        output: 'Items: 2',
      },
    ],
    runnableCode: `class Money:\n    def __init__(self, dollars):\n        self.dollars = dollars\n    def __add__(self, other):\n        return Money(round(self.dollars + other.dollars, 2))\n    def __repr__(self):\n        return f"\${self.dollars:.2f}"\n\ntotal = Money(19.50) + Money(5.25)\nprint("Combined:", total)\n`,
    expectedOutput: 'Combined: $24.75',
    commonMistakes: ['Mutating self inside __add__ instead of returning a new instance.'],
    exercise: { prompt: 'Implement __len__ on Playlist(songs) returning len(self.songs).', starterCode: 'class Playlist:\n    def __init__(self, songs): self.songs = songs\n    def __len__(self): return len(self.songs)\nprint(len(Playlist(["A", "B", "C"])))\n', hint: 'Return len(self.songs).' },
    relatedLessonIds: ['py-set-dict-comp-074'],
  },
  {
    id: 'py-set-dict-comp-074',
    title: 'Advanced Comprehensions & Generator Expressions',
    topic: 'Comprehensions',
    estimatedMinutes: 13,
    description: 'Invert dictionaries, deduplicate with set comprehensions, and stream sums with generator expressions.',
    objectives: ['Write set comprehensions {x for x in ...}', 'Use generator expressions inside sum(), any(), max()'],
    concept: `### 1. Mental Model: Lazy Streams vs. Eager Lists
A **generator expression** \`(x * 2 for x in data)\` uses parentheses instead of square brackets. Unlike a list comprehension, it does **not** allocate a list in memory—it yields one item at a time.

### 2. Step-by-Step Mechanics
- **O(1) memory:** \`sum(o["amt"] for o in orders if o["paid"])\` streams values directly into \`sum()\`.
- **Set & Dict comprehensions:** \`{k: v ...}\` and \`{x ...}\` build unique sets and lookup maps in one pass.

### 3. Execution Trace Walkthrough
1. Generator yields \`40\` (order 1 paid) -> \`sum\` adds \`40\`.
2. Order 2 unpaid -> skipped.
3. Generator yields \`60\` (order 3 paid) -> \`sum\` adds \`60\` -> returns \`100\`.

### 4. Best Practices & Pitfalls
- **Drop the \`[]\` inside \`sum()\`, \`any()\`, \`all()\`:** \`sum(x for x in xs)\` is cleaner and uses less RAM than \`sum([x for x in xs])\`.`,
    syntax: `\`\`\`python
total = sum(o["price"] for o in orders if o["paid"])
\`\`\``,
    realWorldExample: 'Summing paid order revenue or building an ID-to-name lookup table in one line.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Inverting an Error Code Map',
        scenario: 'Swapping keys and values using a dict comprehension.',
        code: `codes = {"OK": 200, "NOT_FOUND": 404}\nby_num = {v: k for k, v in codes.items()}\nprint(by_num[404])`,
        output: 'NOT_FOUND',
      },
      {
        title: 'Real-Time Example 2: Memory-Free Total with Generator',
        scenario: 'Summing 100,000 squares without allocating a list.',
        code: `total = sum(x * x for x in range(1000))\nprint("Total:", total)`,
        output: 'Total: 332833500',
      },
    ],
    runnableCode: `orders = [{"id": 1, "paid": True, "amt": 40}, {"id": 2, "paid": False, "amt": 90}, {"id": 3, "paid": True, "amt": 60}]\npaid_revenue = sum(o["amt"] for o in orders if o["paid"])\npaid_ids = {o["id"] for o in orders if o["paid"]}\nprint("Paid revenue:", paid_revenue, "| IDs:", sorted(paid_ids))\n`,
    expectedOutput: 'Paid revenue: 100 | IDs: [1, 3]',
    commonMistakes: ['Writing sum([x for x in big_list]) allocates an unnecessary intermediate list.'],
    exercise: { prompt: 'Invert {"a": 1, "b": 2} to {1: "a", 2: "b"} using a dict comprehension.', starterCode: 'd = {"a": 1, "b": 2}\ninv = {v: k for k, v in d.items()}\nprint(inv)\n', hint: '{v: k for k, v in d.items()}' },
    relatedLessonIds: ['py-exception-chaining-075'],
  },
  {
    id: 'py-exception-chaining-075',
    title: 'Exception Chaining (raise ... from) & Clean Cleanup',
    topic: 'Exceptions',
    estimatedMinutes: 13,
    description: 'Wrap low-level errors in domain exceptions while preserving the root cause.',
    objectives: ['Use raise DomainError(...) from err', 'Guarantee cleanup with try/except/else/finally'],
    concept: `### 1. Mental Model: Translating Errors Without Losing the Root Cause
When a low-level library raises \`KeyError\` or \`ValueError\`, callers shouldn’t have to guess what failed. \`raise DomainError("...") from err\` wraps it in a clear business error while keeping the original cause attached.

### 2. Step-by-Step Mechanics
- **\`raise NewErr(...) from err\`:** Sets \`__cause__ = err\` so logs show both the high-level context and the root traceback.
- **\`raise NewErr(...) from None\`:** Intentionally hides noisy internal stack details.

### 3. Execution Trace Walkthrough
1. \`int("abc")\` raises \`ValueError\`.
2. \`except (KeyError, ValueError) as err:\` catches it and raises \`ConfigError("Invalid or missing 'port' setting") from err\`.
3. Caller sees \`ConfigError\` and can inspect \`e.__cause__\` (\`ValueError\`).

### 4. Best Practices & Pitfalls
- **Always chain with \`from err\`** when translating exceptions across architectural layers.`,
    syntax: `\`\`\`python
except KeyError as err:
    raise ConfigError("Missing key") from err
\`\`\``,
    realWorldExample: 'Wrapping JSON/config parsing errors in a readable startup error.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Wrapping Missing Env Config',
        scenario: 'Converting KeyError into a friendly StartupError while keeping __cause__.',
        code: `class StartupError(Exception): pass\ntry:\n    try: {}["API_KEY"]\n    except KeyError as e: raise StartupError("Missing API_KEY") from e\nexcept StartupError as s:\n    print(s, "| Root:", type(s.__cause__).__name__)`,
        output: 'Missing API_KEY | Root: KeyError',
      },
      {
        title: 'Real-Time Example 2: Hiding Internal Noise',
        scenario: 'Using raise ... from None for clean user-facing errors.',
        code: `def parse_id(s):\n    try: return int(s)\n    except ValueError: raise ValueError(f"Invalid ID: {s}") from None\ntry: parse_id("xyz")\nexcept ValueError as e: print(e)`,
        output: 'Invalid ID: xyz',
      },
    ],
    runnableCode: `class ConfigError(Exception):\n    pass\n\ndef load_port(cfg):\n    try:\n        return int(cfg["port"])\n    except (KeyError, ValueError) as err:\n        raise ConfigError("Invalid or missing 'port' setting") from err\n\ntry:\n    load_port({"port": "abc"})\nexcept ConfigError as e:\n    print("Error:", e, "| Cause:", type(e.__cause__).__name__)\n`,
    expectedOutput: "Error: Invalid or missing 'port' setting | Cause: ValueError",
    commonMistakes: ['Swallowing exceptions with except: pass hides real bugs.'],
    exercise: { prompt: 'Catch KeyError and raise ConfigError("Missing host") from err.', starterCode: 'class ConfigError(Exception): pass\ntry:\n    {}["host"]\nexcept KeyError as err:\n    try:\n        raise ConfigError("Missing host") from err\n    except ConfigError as c:\n        print(c)\n', hint: 'Use raise ... from err.' },
    relatedLessonIds: ['py-slots-memory-076'],
  },
  {
    id: 'py-slots-memory-076',
    title: 'Memory-Efficient Classes with __slots__',
    topic: 'Modern OOP',
    estimatedMinutes: 12,
    description: 'Reduce per-instance memory overhead when creating millions of lightweight objects.',
    objectives: ['Declare __slots__ on regular classes or @dataclass(slots=True)', 'Understand attribute restriction'],
    concept: `### 1. Mental Model: Removing Per-Object Hash-Table Overhead
By default, every Python object stores its attributes in a flexible \`__dict__\` hash table. When you create hundreds of thousands of small objects, those \`__dict__\`s waste significant RAM. \`__slots__\` replaces \`__dict__\` with a compact fixed-size slot array.

### 2. Step-by-Step Mechanics
- **\`@dataclass(slots=True)\`:** Automatically generates \`__slots__\` on Python 3.10+.
- **Strict attributes:** Assigning an undeclared attribute (\`m.tyop = 1\`) raises \`AttributeError\` immediately.

### 3. Execution Trace Walkthrough
1. \`m = Metric("cpu_pct", 42.5)\` allocates only 2 fixed attribute slots.
2. \`hasattr(m, "__dict__")\` evaluates to \`False\`—zero \`__dict__\` overhead!

### 4. Best Practices & Pitfalls
- **Use \`slots=True\`** for high-volume records (telemetry events, AST nodes, graph vertices).`,
    syntax: `\`\`\`python
@dataclass(slots=True)
class Event:
    ts: int
    kind: str
\`\`\``,
    realWorldExample: 'Storing millions of telemetry events or graph nodes in memory.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Telemetry Point Without __dict__',
        scenario: 'Saving memory across thousands of sensor readings.',
        code: `from dataclasses import dataclass\n@dataclass(slots=True)\nclass Reading:\n    sensor: str\n    temp: float\nr = Reading("cpu-0", 61.5)\nprint(r, "| __slots__:", r.__slots__)`,
        output: "Reading(sensor='cpu-0', temp=61.5) | __slots__: ('sensor', 'temp')",
      },
      {
        title: 'Real-Time Example 2: Catching Attribute Typos',
        scenario: 'Preventing accidental dynamic attributes on slotted objects.',
        code: `class Token:\n    __slots__ = ("value",)\n    def __init__(self, v): self.value = v\nt = Token("abc")\ntry: t.valeu = "x"\nexcept AttributeError as e: print("Caught typo:", e)`,
        output: "Caught typo: 'Token' object has no attribute 'valeu'",
      },
    ],
    runnableCode: `from dataclasses import dataclass\n\n@dataclass(slots=True)\nclass Metric:\n    name: str\n    value: float\n\nm = Metric("cpu_pct", 42.5)\nprint(m, "| has __dict__?", hasattr(m, "__dict__"))\n`,
    expectedOutput: "Metric(name='cpu_pct', value=42.5) | has __dict__? False",
    commonMistakes: ['Trying to assign an undeclared attribute to a slotted object raises AttributeError.'],
    exercise: { prompt: 'Create a @dataclass(slots=True) Point(x: int, y: int) and print Point(3, 4).', starterCode: 'from dataclasses import dataclass\n@dataclass(slots=True)\nclass Point:\n    x: int\n    y: int\nprint(Point(3, 4))\n', hint: 'Pass slots=True to @dataclass.' },
    relatedLessonIds: ['py-generators-015'],
  },
];
