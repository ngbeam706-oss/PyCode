export const HARD_DEBUGGING_EXERCISES = [
  {
    id: 'dbg-hard-001',
    title: 'Class-Level Mutable Attribute Shared Across Instances',
    difficulty: 'Hard',
    category: 'LogicError',
    mode: 'Fix the code',
    description: 'Appending to one Cart instance mutates every Cart instance because items is defined on the class.',
    buggyCode: `class Cart:
    items = []
    def add(self, item):
        self.items.append(item)

c1 = Cart()
c2 = Cart()
c1.add("book")
print(c2.items)`,
    expectedOutput: '[]',
    hint: 'Initialize self.items = [] inside __init__ so each instance gets its own list.',
    solution: `class Cart:
    def __init__(self):
        self.items = []

    def add(self, item):
        self.items.append(item)

c1 = Cart()
c2 = Cart()
c1.add("book")
print(c2.items)`,
    explanation: 'Class attributes are shared across all instances unless shadowed on self in __init__.',
    howUsed: 'Define mutable per-instance attributes inside __init__ as self.items = [] rather than at the class body level. This ensures each newly constructed Cart object allocates its own independent list.',
    whenUseful: 'Essential in any OOP model where objects maintain their own collections or state, such as shopping carts, user sessions, or graph nodes.',
    preventionTip: 'Never assign mutable objects like [], {}, or set() directly as class attributes unless you explicitly intend to share them across every instance.',
  },
  {
    id: 'dbg-hard-002',
    title: 'Floating Point Equality Accumulation Drift',
    difficulty: 'Hard',
    category: 'LogicError',
    mode: 'Predict the output',
    description: '0.1 + 0.2 == 0.3 evaluates to False in IEEE-754 floating point arithmetic.',
    buggyCode: `total = 0.1 + 0.2
print(total == 0.3)`,
    expectedOutput: 'True',
    hint: 'Use math.isclose(total, 0.3) or Decimal for exact decimal comparisons.',
    solution: `import math

total = 0.1 + 0.2
print(math.isclose(total, 0.3))`,
    explanation: 'Binary floating point cannot represent 0.1 or 0.2 exactly (0.1 + 0.2 == 0.30000000000000004). math.isclose compares within tolerance.',
    howUsed: 'Import math and call math.isclose(a, b) to check whether two floats are equal within a small relative or absolute tolerance. For exact base-10 arithmetic, use decimal.Decimal with string inputs instead.',
    whenUseful: 'Crucial in financial calculations, scientific measurements, physics simulations, and unit tests comparing computed floating-point results.',
    preventionTip: 'Never compare floating-point numbers with ==; use math.isclose() for tolerances or Decimal for exact currency math.',
  },
  {
    id: 'dbg-hard-003',
    title: 'Closure Variable Rebound in Nested Scope',
    difficulty: 'Hard',
    category: 'NameError',
    mode: 'Understand the traceback',
    description: 'Reassigning count inside inner() without nonlocal raises UnboundLocalError.',
    buggyCode: `def make_counter():
    count = 0
    def inc():
        count += 1
        return count
    return inc

c = make_counter()
print(c())`,
    expectedOutput: '1',
    hint: 'Use nonlocal count inside inc() to mutate the enclosing scope variable.',
    solution: `def make_counter():
    count = 0
    def inc():
        nonlocal count
        count += 1
        return count
    return inc

c = make_counter()
print(c())`,
    explanation: 'Assigning to count in inc() makes count local to inc() unless nonlocal declares it belongs to the enclosing function.',
    howUsed: 'Add nonlocal count at the top of the inner function before reassigning count += 1. This tells Python to bind count to the enclosing make_counter scope rather than creating a new local variable.',
    whenUseful: 'Useful when building stateful closures, lightweight counters, memoizers, or callback handlers without defining a full class.',
    preventionTip: 'Declare nonlocal for any enclosing-scope variable you rebind (+=, =) inside a nested function.',
  },
  {
    id: 'dbg-hard-004',
    title: 'Decorator Loses Return Value of Wrapped Function',
    difficulty: 'Hard',
    category: 'LogicError',
    mode: 'Fix the code',
    description: 'The wrapper calls func(*args, **kwargs) but forgets to return its result.',
    buggyCode: `def log_call(func):
    def wrapper(*args, **kwargs):
        func(*args, **kwargs)
    return wrapper

@log_call
def add(a, b):
    return a + b

print(add(3, 4))`,
    expectedOutput: '7',
    hint: 'Return the result of func(*args, **kwargs) from wrapper.',
    solution: `def log_call(func):
    def wrapper(*args, **kwargs):
        return func(*args, **kwargs)
    return wrapper

@log_call
def add(a, b):
    return a + b

print(add(3, 4))`,
    explanation: 'Without return, the decorator wrapper returns None and discards the wrapped function result.',
    howUsed: 'Inside the decorator wrapper, capture or directly return func(*args, **kwargs) so the caller receives the original function output. You can still run logging or timing logic before or after storing the result.',
    whenUseful: 'Standard practice when writing custom decorators for logging, caching, authentication checks, or performance timing in web and API services.',
    preventionTip: 'Always end a decorator wrapper with return result (or return func(*args, **kwargs)) unless the wrapped function is strictly side-effect-only.',
  },
  {
    id: 'dbg-hard-005',
    title: 'Exception Swallowed Return in Finally Block',
    difficulty: 'Hard',
    category: 'LogicError',
    mode: 'Predict the output',
    description: 'A return statement inside a finally block overrides the return value from try.',
    buggyCode: `def fetch():
    try:
        return "data"
    finally:
        return "cleanup"

print(fetch())`,
    expectedOutput: 'data',
    hint: 'Never put a return statement inside finally; perform cleanup without returning.',
    solution: `def fetch():
    try:
        return "data"
    finally:
        _ = "cleanup"

print(fetch())`,
    explanation: 'finally always executes before exiting the function, and a return inside finally silently overrides any pending return or exception.',
    howUsed: 'Place only cleanup actions (closing files, releasing locks, resetting state) inside the finally block without any return statement. Let the return inside try or except determine the function output.',
    whenUseful: 'Critical in resource-management code, database transactions, and file I/O where cleanup must run reliably without masking errors or return values.',
    preventionTip: 'Never place return, break, or continue inside a finally block, as it silently swallows exceptions and overrides earlier returns.',
  },
  {
    id: 'dbg-hard-006',
    title: 'DP Memoization Missing Key in Cache',
    difficulty: 'Hard',
    category: 'Timeout',
    mode: 'Fix the code',
    description: 'fib stores memo[n] but checks if n in memo without ever returning memo[n] or actually storing it.',
    buggyCode: `def fib(n, memo={}):
    if n in memo:
        return memo[n]
    if n <= 1:
        return n
    return fib(n - 1) + fib(n - 2)

print(fib(32))`,
    expectedOutput: '2178309',
    hint: 'Store the computed result in memo[n] before returning it.',
    solution: `def fib(n, memo=None):
    if memo is None:
        memo = {}
    if n in memo:
        return memo[n]
    if n <= 1:
        return n
    memo[n] = fib(n - 1, memo) + fib(n - 2, memo)
    return memo[n]

print(fib(32))`,
    explanation: 'Without saving memo[n] and passing memo down, recursion stays O(2^n) and times out on n=32.',
    howUsed: 'Initialize memo=None and create memo = {} inside the function, then store memo[n] = ... before returning it and pass memo into every recursive call. Alternatively, decorate the function with @functools.lru_cache.',
    whenUseful: 'Essential for top-down dynamic programming problems like Fibonacci, edit distance, knapsack, and tree DP to reduce exponential time to linear or polynomial.',
    preventionTip: 'Always verify that your memoization table both reads from and writes to memo[key], and never use a mutable {} as a default parameter.',
  },
  {
    id: 'dbg-hard-007',
    title: 'BFS Graph Traversal Infinite Cycle',
    difficulty: 'Hard',
    category: 'Timeout',
    mode: 'Fix the code',
    description: 'BFS on a cyclic graph loops forever because visited nodes are never tracked.',
    buggyCode: `from collections import deque

graph = {0: [1], 1: [0, 2], 2: []}
q = deque([0])
order = []
while q:
    node = q.popleft()
    order.append(node)
    for nxt in graph[node]:
        q.append(nxt)
print(order)`,
    expectedOutput: '[0, 1, 2]',
    hint: 'Maintain a visited set and mark nodes visited when enqueuing.',
    solution: `from collections import deque

graph = {0: [1], 1: [0, 2], 2: []}
q = deque([0])
visited = {0}
order = []
while q:
    node = q.popleft()
    order.append(node)
    for nxt in graph[node]:
        if nxt not in visited:
            visited.add(nxt)
            q.append(nxt)
print(order)`,
    explanation: 'Cyclic graphs revisit 0 <-> 1 endlessly unless visited nodes are recorded.',
    howUsed: 'Initialize visited = {start} before the while loop and check if nxt not in visited before adding nxt to both visited and the deque. This guarantees each reachable vertex is processed at most once.',
    whenUseful: 'Required in shortest-path search, web crawlers, social network traversal, and dependency resolution on graphs that may contain cycles.',
    preventionTip: 'Always pair a BFS/DFS traversal on general graphs with a visited set initialized with the starting node.',
  },
  {
    id: 'dbg-hard-008',
    title: 'BFS Marks Visited Too Late Causing Duplicates',
    difficulty: 'Hard',
    category: 'LogicError',
    mode: 'Fix the code',
    description: 'Marking visited only after popping allows the same node to be queued multiple times.',
    buggyCode: `from collections import deque

graph = {0: [1, 2], 1: [3], 2: [3], 3: []}
q = deque([0])
visited = set()
count = 0
while q:
    u = q.popleft()
    visited.add(u)
    count += 1
    for v in graph[u]:
        if v not in visited:
            q.append(v)
print(count)`,
    expectedOutput: '4',
    hint: 'Add v to visited immediately when appending v to the queue.',
    solution: `from collections import deque

graph = {0: [1, 2], 1: [3], 2: [3], 3: []}
q = deque([0])
visited = {0}
count = 0
while q:
    u = q.popleft()
    count += 1
    for v in graph[u]:
        if v not in visited:
            visited.add(v)
            q.append(v)
print(count)`,
    explanation: 'Node 3 is a neighbor of both 1 and 2, so without marking visited at enqueue time, 3 is queued twice and count becomes 5.',
    howUsed: 'Call visited.add(v) immediately when appending v to the queue, not after popping u from the queue. This prevents multiple neighbors from enqueuing the same unvisited node.',
    whenUseful: 'Important in dense graphs, grid pathfinding, and level-order traversals where duplicate queue entries cause MemoryError or wrong visit counts.',
    preventionTip: 'Mark BFS nodes as visited at enqueue time (right before q.append(v)), not at dequeue time.',
  },
  {
    id: 'dbg-hard-009',
    title: 'Custom Hashable Object Missing __eq__',
    difficulty: 'Hard',
    category: 'LogicError',
    mode: 'Fix the code',
    description: 'Two equal Point instances are treated as distinct set members because __eq__ is missing.',
    buggyCode: `class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y
    def __hash__(self):
        return hash((self.x, self.y))

s = {Point(1, 2), Point(1, 2)}
print(len(s))`,
    expectedOutput: '1',
    hint: 'Implement __eq__ alongside __hash__ so equal objects match in sets/dicts.',
    solution: `class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y
    def __eq__(self, other):
        return isinstance(other, Point) and (self.x, self.y) == (other.x, other.y)
    def __hash__(self):
        return hash((self.x, self.y))

s = {Point(1, 2), Point(1, 2)}
print(len(s))`,
    explanation: 'Sets check both hash equality and __eq__. Default object.__eq__ uses identity (is), so two Point(1, 2) objects never compare equal.',
    howUsed: 'Implement __eq__(self, other) to check isinstance(other, Point) and compare the same fields used in __hash__. Sets and dicts use __hash__ to find the bucket and __eq__ to confirm a match.',
    whenUseful: 'Needed whenever custom value objects (coordinates, tokens, composite keys) are stored in sets or used as dictionary keys.',
    preventionTip: 'Whenever you implement __hash__ on a custom class, always implement a matching __eq__ using the exact same immutable attributes.',
  },
  {
    id: 'dbg-hard-010',
    title: 'Implementing __eq__ Disables __hash__',
    difficulty: 'Hard',
    category: 'TypeError',
    mode: 'Understand the traceback',
    description: 'Defining __eq__ without __hash__ sets __hash__ = None, making the class unhashable.',
    buggyCode: `class Box:
    def __init__(self, val):
        self.val = val
    def __eq__(self, other):
        return isinstance(other, Box) and self.val == other.val

s = {Box(5)}
print(len(s))`,
    expectedOutput: '1',
    hint: 'Define __hash__ when defining __eq__ if instances are used in sets or dict keys.',
    solution: `class Box:
    def __init__(self, val):
        self.val = val
    def __eq__(self, other):
        return isinstance(other, Box) and self.val == other.val
    def __hash__(self):
        return hash(self.val)

s = {Box(5)}
print(len(s))`,
    explanation: 'In Python, defining __eq__ automatically sets __hash__ = None to preserve the hash invariant unless __hash__ is explicitly defined.',
    howUsed: 'Define __hash__(self) returning hash(self.val) alongside __eq__(self, other) if instances are immutable and need to live in sets or dict keys. Or use @dataclass(frozen=True) to generate both automatically.',
    whenUseful: 'Common when building value-equality domain models, cache keys, or graph nodes that must be deduplicated in a set.',
    preventionTip: 'If you override __eq__ on a class meant for sets or dict keys, explicitly define __hash__ (or use frozen=True on a dataclass).',
  },
  {
    id: 'dbg-hard-011',
    title: 'Context Manager __exit__ Swallows Exception Accidentally',
    difficulty: 'Hard',
    category: 'LogicError',
    mode: 'Predict the output',
    description: 'Returning True from __exit__ suppresses exceptions raised inside the with block.',
    buggyCode: `class Suppressor:
    def __enter__(self):
        return self
    def __exit__(self, exc_type, exc, tb):
        return True

caught = False
try:
    with Suppressor():
        raise ValueError("boom")
except ValueError:
    caught = True
print(caught)`,
    expectedOutput: 'True',
    hint: 'Return False (or None) from __exit__ so exceptions propagate normally.',
    solution: `class Suppressor:
    def __enter__(self):
        return self
    def __exit__(self, exc_type, exc, tb):
        return False

caught = False
try:
    with Suppressor():
        raise ValueError("boom")
except ValueError:
    caught = True
print(caught)`,
    explanation: 'Returning a truthy value from __exit__ tells Python to suppress the exception.',
    howUsed: 'Return False (or simply omit return so it returns None) at the end of __exit__(self, exc_type, exc, tb) to let exceptions propagate normally. Only return True when intentionally swallowing a specific exception.',
    whenUseful: 'Essential when writing custom context managers for database connections, locks, or temporary files where errors inside the with block must surface to the caller.',
    preventionTip: 'Default to returning False or None from __exit__ unless you explicitly intend to suppress an exception.',
  },
  {
    id: 'dbg-hard-012',
    title: 'Property Setter Infinite Recursion',
    difficulty: 'Hard',
    category: 'Timeout',
    mode: 'Understand the traceback',
    description: 'Setting self.age = value inside @age.setter triggers the setter recursively until RecursionError.',
    buggyCode: `class Person:
    def __init__(self, age):
        self.age = age
    @property
    def age(self):
        return self._age
    @age.setter
    def age(self, value):
        self.age = value

p = Person(25)
print(p.age)`,
    expectedOutput: '25',
    hint: 'Store the backing value in self._age inside the setter.',
    solution: `class Person:
    def __init__(self, age):
        self.age = age
    @property
    def age(self):
        return self._age
    @age.setter
    def age(self, value):
        self._age = value

p = Person(25)
print(p.age)`,
    explanation: 'Assigning to self.age inside the age setter invokes the setter again infinitely; use a private backing attribute like self._age.',
    howUsed: 'Inside @age.setter, store the value in a private backing attribute such as self._age = value, and read self._age inside the @property getter. That breaks the recursive property lookup.',
    whenUseful: 'Widely used in Python classes to validate, clamp, or lazily compute attribute values while keeping a clean public attribute API.',
    preventionTip: 'Always back a @property with a differently named private attribute (e.g., self._age) inside both the getter and setter.',
  },
  {
    id: 'dbg-hard-013',
    title: 'Overriding __getattr__ Causes Recursion on Missing Self Attribute',
    difficulty: 'Hard',
    category: 'AttributeError',
    mode: 'Fix the code',
    description: 'Accessing self.data inside __getattr__ when data is missing triggers __getattr__ infinitely.',
    buggyCode: `class Bag:
    def __init__(self):
        self.data = {"x": 10}
    def __getattr__(self, name):
        return self.missing[name]

b = Bag()
print(b.x)`,
    expectedOutput: '10',
    hint: 'Look up inside self.data using object.__getattribute__ or raise AttributeError cleanly.',
    solution: `class Bag:
    def __init__(self):
        self.data = {"x": 10}
    def __getattr__(self, name):
        data = object.__getattribute__(self, "data")
        if name in data:
            return data[name]
        raise AttributeError(name)

b = Bag()
print(b.x)`,
    explanation: 'Using object.__getattribute__ bypasses __getattr__ and avoids infinite recursion when looking up internal state.',
    howUsed: 'Inside __getattr__(self, name), fetch internal attributes via object.__getattribute__(self, "data") and raise AttributeError(name) if the key is absent. This avoids triggering __getattr__ again if an attribute is missing.',
    whenUseful: 'Useful when implementing proxy objects, dynamic attribute wrappers, or configuration bags that forward attribute lookups to an internal dictionary.',
    preventionTip: 'Use object.__getattribute__(self, ...) inside __getattr__ to access internal state safely and always raise AttributeError for unknown names.',
  },
  {
    id: 'dbg-hard-014',
    title: 'MRO Super Call Skipped in Multiple Inheritance',
    difficulty: 'Hard',
    category: 'AttributeError',
    mode: 'Fix the code',
    description: 'Calling Base.__init__(self) directly instead of super().__init__() breaks cooperative multiple inheritance.',
    buggyCode: `class A:
    def __init__(self):
        self.a = 1

class B(A):
    def __init__(self):
        A.__init__(self)
        self.b = 2

class C(A):
    def __init__(self):
        super().__init__()
        self.c = 3

class D(B, C):
    def __init__(self):
        super().__init__()

d = D()
print(d.c)`,
    expectedOutput: '3',
    hint: 'Replace A.__init__(self) in B with super().__init__() so MRO reaches C.',
    solution: `class A:
    def __init__(self):
        self.a = 1

class B(A):
    def __init__(self):
        super().__init__()
        self.b = 2

class C(A):
    def __init__(self):
        super().__init__()
        self.c = 3

class D(B, C):
    def __init__(self):
        super().__init__()

d = D()
print(d.c)`,
    explanation: 'In diamond inheritance D -> B -> C -> A, calling A.__init__(self) in B jumps over C, leaving d.c unset.',
    howUsed: 'Call super().__init__() in every class in the hierarchy instead of hardcoding Base.__init__(self). Python follows the C3 Method Resolution Order (MRO) so each __init__ runs once in order.',
    whenUseful: 'Critical in frameworks and mixins (like Django views or GUI toolkits) that rely on cooperative multiple inheritance.',
    preventionTip: 'Always use super().__init__() rather than Parent.__init__(self) so cooperative multiple inheritance never skips sibling initializers.',
  },
  {
    id: 'dbg-hard-015',
    title: 'Generator Return Value Raises StopIteration Instead of Yielding',
    difficulty: 'Hard',
    category: 'LogicError',
    mode: 'Fix the code',
    description: 'Using return after yield stops iteration without emitting the final value.',
    buggyCode: `def gen():
    yield 1
    yield 2
    return 3

print(list(gen()))`,
    expectedOutput: '[1, 2, 3]',
    hint: 'Use yield 3 instead of return 3 so 3 is emitted as an item.',
    solution: `def gen():
    yield 1
    yield 2
    yield 3

print(list(gen()))`,
    explanation: 'In a generator function, return value raises StopIteration(value), which list() does not collect.',
    howUsed: 'Use yield 3 instead of return 3 so the final item is emitted as part of the yielded sequence. Reserve return in generators only for early termination or passing a value to yield from.',
    whenUseful: 'Important when writing streaming pipelines, pagination helpers, or custom iterators consumed by for loops or list().',
    preventionTip: 'Use yield for every value you want consumers to iterate over; never use return x expecting x to appear in list(gen()).',
  },
  {
    id: 'dbg-hard-016',
    title: 'Sorting Tuples with Secondary Key Direction',
    difficulty: 'Hard',
    category: 'TypeError',
    mode: 'Fix the code',
    description: 'Negating a string inside a sort key tuple raises TypeError.',
    buggyCode: `records = [("bob", 90), ("alice", 90), ("carol", 80)]
records.sort(key=lambda r: (-r[1], -r[0]))
print(records[0])`,
    expectedOutput: "('alice', 90)",
    hint: 'Sort by (-r[1], r[0]) so score is descending and name is ascending.',
    solution: `records = [("bob", 90), ("alice", 90), ("carol", 80)]
records.sort(key=lambda r: (-r[1], r[0]))
print(records[0])`,
    explanation: 'Unary minus cannot negate a string. Removing the minus on r[0] sorts scores descending and ties alphabetically.',
    howUsed: 'Pass a tuple key like key=lambda r: (-r[1], r[0]) to sort() when mixing descending numeric fields with ascending string fields. For descending strings, use reverse=True on a separate stable sort pass.',
    whenUseful: 'Very common in leaderboards, search rankings, and report sorting where ties on a numeric score are broken alphabetically.',
    preventionTip: 'Only apply unary minus (-) to numeric sort keys; use two stable sort() calls or a wrapper class for descending strings.',
  },
  {
    id: 'dbg-hard-017',
    title: 'Heapq Max-Heap Sign Inversion Bug',
    difficulty: 'Hard',
    category: 'LogicError',
    mode: 'Fix the code',
    description: 'Forgetting to negate popped values from a negated min-heap outputs negative numbers.',
    buggyCode: `import heapq

nums = [4, 1, 9, 2]
heap = [-x for x in nums]
heapq.heapify(heap)
print(heapq.heappop(heap))`,
    expectedOutput: '9',
    hint: 'Negate the popped value back to positive: -heapq.heappop(heap).',
    solution: `import heapq

nums = [4, 1, 9, 2]
heap = [-x for x in nums]
heapq.heapify(heap)
print(-heapq.heappop(heap))`,
    explanation: 'Python heapq only provides a min-heap, so simulating a max-heap requires negating on both push and pop.',
    howUsed: 'Negate numbers when building or pushing to the heap (-x) and negate again when popping (-heapq.heappop(heap)) to restore the original sign.',
    whenUseful: 'Frequently used in priority queues, top-k tracking, Dijkstra variants, and scheduling algorithms where the largest element is needed first.',
    preventionTip: 'Whenever you negate values to simulate a max-heap with heapq, always negate the return value of heappop() and heap[0] reads.',
  },
  {
    id: 'dbg-hard-018',
    title: 'LRU Cache Unhashable List Argument',
    difficulty: 'Hard',
    category: 'TypeError',
    mode: 'Understand the traceback',
    description: 'Calling an @lru_cache function with a list raises TypeError: unhashable type: list.',
    buggyCode: `from functools import lru_cache

@lru_cache(maxsize=None)
def total(nums):
    return sum(nums)

print(total([1, 2, 3]))`,
    expectedOutput: '6',
    hint: 'Pass a tuple instead of a list to cached functions.',
    solution: `from functools import lru_cache

@lru_cache(maxsize=None)
def total(nums):
    return sum(nums)

print(total((1, 2, 3)))`,
    explanation: 'functools.lru_cache hashes all arguments to build cache keys, so arguments must be hashable (like tuples).',
    howUsed: 'Convert mutable arguments like lists or dicts into immutable, hashable equivalents such as tuple(nums) before calling an @lru_cache decorated function.',
    whenUseful: 'Essential when memoizing recursive DP functions, expensive API/DB lookups, or pure helper functions that accept sequence arguments.',
    preventionTip: 'Pass tuples instead of lists (and frozensets instead of sets) to functions decorated with @lru_cache or @cache.',
  },
  {
    id: 'dbg-hard-019',
    title: 'Sliding Window Shrink Condition Off-By-One',
    difficulty: 'Hard',
    category: 'LogicError',
    mode: 'Fix the code',
    description: 'Using if instead of while to shrink the sliding window leaves the window sum above target.',
    buggyCode: `nums = [2, 3, 1, 2, 4, 3]
target = 7
left = 0
cur = 0
best = len(nums) + 1
for right, val in enumerate(nums):
    cur += val
    if cur >= target:
        best = min(best, right - left + 1)
        cur -= nums[left]
        left += 1
print(best)`,
    expectedOutput: '2',
    hint: 'Use a while cur >= target loop so the window shrinks as far as possible.',
    solution: `nums = [2, 3, 1, 2, 4, 3]
target = 7
left = 0
cur = 0
best = len(nums) + 1
for right, val in enumerate(nums):
    cur += val
    while cur >= target:
        best = min(best, right - left + 1)
        cur -= nums[left]
        left += 1
print(best)`,
    explanation: 'With if, only one element is removed from the left even when multiple elements can be dropped to find a shorter valid subarray.',
    howUsed: 'Use a while cur >= target loop inside the right-pointer for loop so the left pointer advances repeatedly until the window condition no longer holds.',
    whenUseful: 'Standard pattern in variable-size sliding window problems such as minimum-size subarray sum, longest substring without repeats, and rate-limiter windows.',
    preventionTip: 'Use while (not if) when shrinking a variable-size sliding window so every valid shorter window is explored.',
  },
  {
    id: 'dbg-hard-020',
    title: 'ZeroDivisionError in TF-IDF / Cosine Similarity',
    difficulty: 'Hard',
    category: 'ZeroDivisionError',
    mode: 'Fix the code',
    description: 'Cosine similarity divides by norm(a) * norm(b), crashing when either vector is all zeros.',
    buggyCode: `import math

def cosine(a, b):
    dot = sum(x * y for x, y in zip(a, b))
    na = math.sqrt(sum(x * x for x in a))
    nb = math.sqrt(sum(y * y for y in b))
    return dot / (na * nb)

print(cosine([0, 0], [1, 2]))`,
    expectedOutput: '0.0',
    hint: 'Return 0.0 if na == 0 or nb == 0.',
    solution: `import math

def cosine(a, b):
    dot = sum(x * y for x, y in zip(a, b))
    na = math.sqrt(sum(x * x for x in a))
    nb = math.sqrt(sum(y * y for y in b))
    if na == 0 or nb == 0:
        return 0.0
    return dot / (na * nb)

print(cosine([0, 0], [1, 2]))`,
    explanation: 'A zero vector has magnitude 0, causing division by zero unless handled explicitly.',
    howUsed: 'Compute the vector norms na and nb first, check if na == 0 or nb == 0 and return 0.0 early, and only then divide dot / (na * nb).',
    whenUseful: 'Critical in NLP, recommendation systems, and search engines where empty documents or unseen vocabulary produce all-zero TF-IDF or embedding vectors.',
    preventionTip: 'Always guard against zero-magnitude vectors before dividing in cosine similarity or normalization routines.',
  },
  {
    id: 'dbg-hard-021',
    title: 'Union-Find Missing Path Compression Base Case',
    difficulty: 'Hard',
    category: 'IndexError',
    mode: 'Fix the code',
    description: 'find(x) queries parent[x] where x is 1-indexed against a 0-indexed list of size n.',
    buggyCode: `n = 3
parent = list(range(n))
def find(x):
    while parent[x] != x:
        x = parent[x]
    return x

print(find(3))`,
    expectedOutput: '3',
    hint: 'Allocate parent with size n + 1 for 1-indexed nodes.',
    solution: `n = 3
parent = list(range(n + 1))
def find(x):
    while parent[x] != x:
        x = parent[x]
    return x

print(find(3))`,
    explanation: '1-indexed node IDs 1..n require a parent array of length n + 1.',
    howUsed: 'Allocate parent = list(range(n + 1)) whenever node labels are 1-based (1 through n) so parent[n] is a valid index.',
    whenUseful: 'Common in Union-Find (Disjoint Set Union), graph algorithms, and competitive programming where input vertices are numbered 1..n.',
    preventionTip: 'Match your array allocation size (n vs n + 1) to whether the problem uses 0-indexed or 1-indexed IDs.',
  },
  {
    id: 'dbg-hard-022',
    title: 'Matrix Transpose IndexError on Rectangular Grid',
    difficulty: 'Hard',
    category: 'IndexError',
    mode: 'Fix the code',
    description: 'Transposing a 2x3 matrix using len(grid) for both dimensions fails on non-square matrices.',
    buggyCode: `grid = [[1, 2, 3], [4, 5, 6]]
rows = len(grid)
t = [[grid[r][c] for r in range(rows)] for c in range(rows)]
print(t)`,
    expectedOutput: '[[1, 4], [2, 5], [3, 6]]',
    hint: 'Use cols = len(grid[0]) for the outer column loop.',
    solution: `grid = [[1, 2, 3], [4, 5, 6]]
rows, cols = len(grid), len(grid[0])
t = [[grid[r][c] for r in range(rows)] for c in range(cols)]
print(t)`,
    explanation: 'A rows x cols matrix transposes to cols x rows; using rows for both loops drops the 3rd column.',
    howUsed: 'Measure both dimensions explicitly with rows, cols = len(grid), len(grid[0]), then iterate c in range(cols) for the outer list and r in range(rows) for the inner list.',
    whenUseful: 'Essential in image processing, tabular data manipulation, and linear algebra whenever working with non-square 2D grids.',
    preventionTip: 'Never assume a 2D grid is square; always track rows = len(grid) and cols = len(grid[0]) separately.',
  },
  {
    id: 'dbg-hard-023',
    title: 'Trie Node KeyError on Missing Child',
    difficulty: 'Hard',
    category: 'KeyError',
    mode: 'Fix the code',
    description: 'Searching a trie directly indexes node[ch] without checking if ch exists.',
    buggyCode: `trie = {"a": {"p": {"#": True}}}
def has_word(word):
    node = trie
    for ch in word:
        node = node[ch]
    return "#" in node

print(has_word("at"))`,
    expectedOutput: 'False',
    hint: 'Check if ch not in node and return False.',
    solution: `trie = {"a": {"p": {"#": True}}}
def has_word(word):
    node = trie
    for ch in word:
        if ch not in node:
            return False
        node = node[ch]
    return "#" in node

print(has_word("at"))`,
    explanation: 'A missing character transition in a trie means the word does not exist and must return False instead of raising KeyError.',
    howUsed: 'Before descending to node = node[ch] in a trie lookup, check if ch not in node: return False so missing prefixes exit cleanly.',
    whenUseful: 'Used in autocomplete systems, spell checkers, IP routing tables, and prefix-matching search engines.',
    preventionTip: 'Always check membership (if ch not in node) before indexing into a trie or nested dictionary.',
  },
  {
    id: 'dbg-hard-024',
    title: 'Dict Defaultdict Misuse with List vs Int',
    difficulty: 'Hard',
    category: 'KeyError',
    mode: 'Fix the code',
    description: 'Using a plain dict for adjacency list crashes when a vertex has no outgoing edges.',
    buggyCode: `adj = {0: [1], 1: [2]}
print(adj[2])`,
    expectedOutput: '[]',
    hint: 'Use collections.defaultdict(list) or adj.get(2, []).',
    solution: `adj = {0: [1], 1: [2]}
print(adj.get(2, []))`,
    explanation: 'Vertices with zero out-degree may not be keys in an adjacency dictionary; .get(node, []) prevents KeyError.',
    howUsed: 'Use adj.get(node, []) when reading neighbors from an adjacency dict, or initialize the graph with collections.defaultdict(list).',
    whenUseful: 'Helpful in directed graphs, dependency trees, and sparse data mappings where leaf or sink nodes have no outgoing entries.',
    preventionTip: 'Use dict.get(key, default) or defaultdict(list) when traversing sparse adjacency dictionaries.',
  },
  {
    id: 'dbg-hard-025',
    title: 'Walrus Operator Without Parentheses in Print',
    difficulty: 'Hard',
    category: 'SyntaxError',
    mode: 'Find the error',
    description: 'Using := at the top level of a statement without parentheses raises SyntaxError.',
    buggyCode: `n := 5
print(n * 2)`,
    expectedOutput: '10',
    hint: 'Use normal assignment = for top-level statements, or wrap := inside an expression.',
    solution: `n = 5
print(n * 2)`,
    explanation: 'Assignment expressions (:=) are only valid inside expressions (or parenthesized), not as unparenthesized top-level statements.',
    howUsed: 'Use standard = for standalone variable assignments, and reserve := (the walrus operator) for inline assignments inside if, while, or comprehension expressions.',
    whenUseful: 'Great for avoiding duplicate function calls in while (chunk := file.read(1024)): loops or filtering comprehensions.',
    preventionTip: 'Use = for normal statements and := only inside conditional, loop, or expression contexts.',
  },
  {
    id: 'dbg-hard-026',
    title: 'Non-Default Argument Follows Default Argument',
    difficulty: 'Hard',
    category: 'SyntaxError',
    mode: 'Find the error',
    description: 'Placing a required parameter after a parameter with a default value raises SyntaxError.',
    buggyCode: `def power(exp=2, base):
    return base ** exp

print(power(3, 4))`,
    expectedOutput: '64',
    hint: 'Move required parameters before parameters with default values.',
    solution: `def power(base, exp=2):
    return base ** exp

print(power(4, 3))`,
    explanation: 'Python requires all positional parameters without defaults to precede parameters with default values.',
    howUsed: 'Order function parameters so required positional parameters come first, followed by optional parameters with default values like def power(base, exp=2):.',
    whenUseful: 'Applies to every Python function signature design, especially APIs and helpers that offer sensible default options.',
    preventionTip: 'Always place required parameters before parameters with = default values in function definitions.',
  },
  {
    id: 'dbg-hard-027',
    title: 'Async Def Indentation Error in Try/Except',
    difficulty: 'Hard',
    category: 'IndentationError',
    mode: 'Find the error',
    description: 'Misaligned except clause relative to try raises IndentationError.',
    buggyCode: `def parse_int(s):
    try:
        return int(s)
      except ValueError:
        return -1

print(parse_int("x"))`,
    expectedOutput: '-1',
    hint: 'Align except ValueError: with try:.',
    solution: `def parse_int(s):
    try:
        return int(s)
    except ValueError:
        return -1

print(parse_int("x"))`,
    explanation: 'except must be indented at the exact same column as its matching try statement.',
    howUsed: 'Align the except, else, and finally clauses at the exact same indentation column as their corresponding try statement, using consistent 4-space indentation.',
    whenUseful: 'Applies to all error-handling blocks in Python parsers, network requests, and file operations.',
    preventionTip: 'Configure your editor to use 4 spaces per indent and align try/except/finally at the exact same column.',
  },
  {
    id: 'dbg-hard-028',
    title: 'Over-Indented Return After With Block',
    difficulty: 'Hard',
    category: 'IndentationError',
    mode: 'Find the error',
    description: 'Dedenting to an intermediate column that matches neither outer nor inner block raises IndentationError.',
    buggyCode: `def build(items):
    out = []
    for x in items:
        out.append(x * 2)
      return out

print(build([1, 2]))`,
    expectedOutput: '[2, 4]',
    hint: 'Align return out with the for statement (4 spaces).',
    solution: `def build(items):
    out = []
    for x in items:
        out.append(x * 2)
    return out

print(build([1, 2]))`,
    explanation: 'Dedenting must return to a previously active indentation level.',
    howUsed: 'When closing a loop or if block, dedent return out to match the exact indentation level of the enclosing block (such as the for statement at 4 spaces).',
    whenUseful: 'Relevant whenever writing multi-level loops, conditionals, or with blocks in Python functions.',
    preventionTip: 'Use an auto-formatter or linter (like ruff or black) to catch inconsistent dedent columns before running code.',
  },
  {
    id: 'dbg-hard-029',
    title: 'Unpack ValueError on Split with Extra Spaces',
    difficulty: 'Hard',
    category: 'ValueError',
    mode: 'Fix the code',
    description: 'Splitting by " " instead of split() produces empty strings on multiple spaces, breaking unpacking.',
    buggyCode: `line = "42   hello"
num, word = line.split(" ")
print(num, word)`,
    expectedOutput: '42 hello',
    hint: 'Call line.split() with no arguments to collapse consecutive whitespace.',
    solution: `line = "42   hello"
num, word = line.split()
print(num, word)`,
    explanation: 'str.split(" ") splits on every single space, creating empty tokens. str.split() collapses arbitrary whitespace.',
    howUsed: 'Call line.split() with no separator argument so Python splits on any run of whitespace and strips leading/trailing spaces automatically.',
    whenUseful: 'Very useful when parsing log files, CLI output, or user-entered text with irregular spacing before tuple unpacking.',
    preventionTip: 'Use .split() with no arguments instead of .split(" ") whenever whitespace runs may vary in length.',
  },
  {
    id: 'dbg-hard-030',
    title: 'Base64 Padding ValueError',
    difficulty: 'Hard',
    category: 'ValueError',
    mode: 'Fix the code',
    description: 'Decoding an unpadded base64 string raises binascii.Error (ValueError subclass).',
    buggyCode: `import base64

token = "aGk"
print(base64.b64decode(token).decode())`,
    expectedOutput: 'hi',
    hint: 'Pad token with "=" up to a multiple of 4 characters before decoding.',
    solution: `import base64

token = "aGk"
padded = token + "=" * (-len(token) % 4)
print(base64.b64decode(padded).decode())`,
    explanation: 'Base64 strings must have length divisible by 4; adding (-len(s) % 4) "=" characters restores valid padding.',
    howUsed: 'Append "=" * (-len(token) % 4) to an unpadded Base64 string before passing it to base64.b64decode() so its length is a multiple of 4.',
    whenUseful: 'Common when decoding JWT payloads, URL-safe tokens, or API headers where trailing "=" padding was stripped.',
    preventionTip: 'Always normalize Base64 padding with (-len(s) % 4) "=" characters before calling base64.b64decode().',
  },
  {
    id: 'dbg-hard-031',
    title: 'Import Shadowed by Local Variable Name',
    difficulty: 'Hard',
    category: 'ImportError',
    mode: 'Fix the code',
    description: 'Importing a nonexistent submodule from json raises ImportError.',
    buggyCode: `from json import loads, dump_all
print(loads('{"ok": true}')["ok"])`,
    expectedOutput: 'True',
    hint: 'json provides loads and dumps, not dump_all.',
    solution: `from json import loads, dumps
print(loads('{"ok": true}')["ok"])`,
    explanation: 'Importing an undefined symbol from a standard library module raises ImportError.',
    howUsed: 'Verify the exact exported function names in a module (such as loads and dumps in json) before writing from module import name.',
    whenUseful: 'Helpful when working with standard library or third-party modules whose serialization/helper names differ slightly.',
    preventionTip: 'Check module exports with dir(mod) or IDE autocomplete instead of guessing symbol names in from ... import ... statements.',
  },
  {
    id: 'dbg-hard-032',
    title: 'Relative Import Outside Package',
    difficulty: 'Hard',
    category: 'ImportError',
    mode: 'Understand the traceback',
    description: 'Using a relative import (from . import math) in a top-level script fails with ImportError.',
    buggyCode: `from .math import sqrt
print(sqrt(25))`,
    expectedOutput: '5.0',
    hint: 'Use an absolute import: from math import sqrt.',
    solution: `from math import sqrt
print(sqrt(25))`,
    explanation: 'Relative imports require a known parent package; top-level scripts must use absolute imports.',
    howUsed: 'Use an absolute import such as from math import sqrt in standalone scripts, or run packaged modules via python -m package.module when using relative imports.',
    whenUseful: 'Important when structuring Python packages, CLI entrypoints, and test suites.',
    preventionTip: 'Use absolute imports for standard library and top-level modules, and reserve relative imports for files inside an installed/executed package.',
  },
  {
    id: 'dbg-hard-033',
    title: 'Comprehension Variable Scope Leak Myth / NameError',
    difficulty: 'Hard',
    category: 'NameError',
    mode: 'Understand the traceback',
    description: 'In Python 3, list comprehension loop variables are scoped locally to the comprehension and do not exist outside.',
    buggyCode: `squares = [x * x for x in range(4)]
print(x)`,
    expectedOutput: '3',
    hint: 'Assign the last value explicitly or use a regular for loop if you need x afterward.',
    solution: `squares = [x * x for x in range(4)]
last_x = len(squares) - 1
print(last_x)`,
    explanation: 'Unlike Python 2, Python 3 isolates comprehension variables in their own frame, raising NameError if referenced outside.',
    howUsed: 'Compute or bind any post-loop value explicitly outside the comprehension (such as last_x = len(squares) - 1), or use a standard for loop if you need the final loop variable.',
    whenUseful: 'Relevant when refactoring Python 2 code or extracting summary values after building lists with comprehensions.',
    preventionTip: 'Never reference a comprehension loop variable outside its brackets; use a regular for loop if you need the variable afterward.',
  },
  {
    id: 'dbg-hard-034',
    title: 'Except Variable Deleted After Block Exit',
    difficulty: 'Hard',
    category: 'NameError',
    mode: 'Understand the traceback',
    description: 'Python deletes the exception alias (as e) when the except block finishes.',
    buggyCode: `try:
    1 / 0
except ZeroDivisionError as e:
    pass
print(type(e).__name__)`,
    expectedOutput: 'ZeroDivisionError',
    hint: 'Save the error message or type to another variable before leaving the except block.',
    solution: `err_name = None
try:
    1 / 0
except ZeroDivisionError as e:
    err_name = type(e).__name__
print(err_name)`,
    explanation: 'Python clears the "as e" binding at the end of except to break reference cycles with tracebacks, causing NameError afterward.',
    howUsed: 'Assign the needed information (like err_name = type(e).__name__ or str(e)) to a separate variable declared outside or inside the except block before exiting it.',
    whenUseful: 'Useful in retry loops, error aggregators, and logging wrappers that inspect or re-raise the last exception after the except block.',
    preventionTip: 'Copy any exception details you need after an except block into another variable before the block exits.',
  },
  {
    id: 'dbg-hard-035',
    title: 'Division by Zero in Weighted Average',
    difficulty: 'Hard',
    category: 'ZeroDivisionError',
    mode: 'Fix the code',
    description: 'Weighted average divides by sum(weights), which can be 0 even when the list is non-empty.',
    buggyCode: `def weighted_avg(vals, weights):
    num = sum(v * w for v, w in zip(vals, weights))
    return num / sum(weights)

print(weighted_avg([10, 20], [0, 0]))`,
    expectedOutput: '0.0',
    hint: 'Check total_weight == 0 before dividing.',
    solution: `def weighted_avg(vals, weights):
    total_w = sum(weights)
    if total_w == 0:
        return 0.0
    num = sum(v * w for v, w in zip(vals, weights))
    return num / total_w

print(weighted_avg([10, 20], [0, 0]))`,
    explanation: 'Even non-empty weight lists can sum to zero, so guard against total_w == 0.',
    howUsed: 'Compute total_w = sum(weights) once, return 0.0 (or raise a clear ValueError) if total_w == 0, and otherwise divide num / total_w.',
    whenUseful: 'Essential in analytics, grading systems, financial portfolios, and ML loss functions where all sample weights may be zero.',
    preventionTip: 'Always check that the sum of weights is non-zero before dividing in weighted average calculations.',
  },
  {
    id: 'dbg-hard-036',
    title: 'K-Means Empty Cluster ZeroDivisionError',
    difficulty: 'Hard',
    category: 'ZeroDivisionError',
    mode: 'Fix the code',
    description: 'Recomputing centroid of an empty cluster divides by 0.',
    buggyCode: `def centroid(points):
    return sum(points) / len(points)

clusters = [[2, 4], []]
print([centroid(c) for c in clusters])`,
    expectedOutput: '[3.0, 0.0]',
    hint: 'Handle empty clusters by returning 0.0 or keeping the previous centroid.',
    solution: `def centroid(points):
    return sum(points) / len(points) if points else 0.0

clusters = [[2, 4], []]
print([centroid(c) for c in clusters])`,
    explanation: 'Empty clusters occur in clustering algorithms and must be guarded before dividing by len(points).',
    howUsed: 'Check if points is non-empty (e.g., sum(points) / len(points) if points else 0.0) before computing the mean of a cluster.',
    whenUseful: 'Critical in K-Means clustering, histogram binning, and batch metrics where a bucket or cluster can receive zero items.',
    preventionTip: 'Guard every mean/centroid division with an emptiness check on the collection before dividing by len(items).',
  },
  {
    id: 'dbg-hard-037',
    title: 'Dataclass Mutable Default Field Error',
    difficulty: 'Hard',
    category: 'ValueError',
    mode: 'Fix the code',
    description: 'Using a mutable list directly as a dataclass default raises ValueError: mutable default not allowed.',
    buggyCode: `from dataclasses import dataclass

@dataclass
class Node:
    name: str
    children: list = []

n = Node("root")
print(n.children)`,
    expectedOutput: '[]',
    hint: 'Use field(default_factory=list) from dataclasses.',
    solution: `from dataclasses import dataclass, field

@dataclass
class Node:
    name: str
    children: list = field(default_factory=list)

n = Node("root")
print(n.children)`,
    explanation: 'dataclasses explicitly reject mutable defaults like [] with ValueError; default_factory=list creates a new list per instance.',
    howUsed: 'Import field from dataclasses and declare mutable defaults as children: list = field(default_factory=list) so each instance calls list() on creation.',
    whenUseful: 'Standard practice across all Python dataclasses that store lists, dicts, sets, or nested objects as default fields.',
    preventionTip: 'Always use field(default_factory=...) for mutable default attributes in @dataclass definitions.',
  },
  {
    id: 'dbg-hard-038',
    title: 'Iterating Zip Twice Exhausts Iterator',
    difficulty: 'Hard',
    category: 'LogicError',
    mode: 'Fix the code',
    description: 'zip() returns an iterator in Python 3, so converting it to dict and then list leaves the second pass empty.',
    buggyCode: `pairs = zip(["a", "b"], [1, 2])
d = dict(pairs)
keys_and_vals = list(pairs)
print(len(keys_and_vals))`,
    expectedOutput: '2',
    hint: 'Materialize pairs as a list first: pairs = list(zip(...)).',
    solution: `pairs = list(zip(["a", "b"], [1, 2]))
d = dict(pairs)
keys_and_vals = list(pairs)
print(len(keys_and_vals))`,
    explanation: 'zip objects are single-pass iterators in Python 3; materialize into a list if consumed more than once.',
    howUsed: 'Wrap zip(...) in list(zip(...)) when you need to iterate over the paired items multiple times, or reuse the already-built dict.',
    whenUseful: 'Important in data pipelines, ETL scripts, and reporting code where paired sequences are both indexed and iterated.',
    preventionTip: 'Remember that zip(), map(), and filter() return one-shot iterators; convert to list or tuple if you need multiple passes.',
  },
  {
    id: 'dbg-hard-039',
    title: 'Operator Chaining Surprise with in and ==',
    difficulty: 'Hard',
    category: 'LogicError',
    mode: 'Predict the output',
    description: 'Python chains comparison operators: (1 in [1, 2] == True) means (1 in [1, 2]) and ([1, 2] == True).',
    buggyCode: `print(1 in [1, 2] == True)`,
    expectedOutput: 'True',
    hint: 'Parenthesize (1 in [1, 2]) == True or omit == True entirely.',
    solution: `print((1 in [1, 2]) == True)`,
    explanation: 'Because in and == are both comparison operators, Python chains them as (1 in [1, 2]) and ([1, 2] == True), which is False!',
    howUsed: 'Parenthesize the membership test as (1 in [1, 2]) == True, or better yet write 1 in [1, 2] directly since it already evaluates to a boolean.',
    whenUseful: 'Prevents subtle bugs in conditional expressions and assertions that combine membership (in, not in, is) with equality (==).',
    preventionTip: 'Avoid writing == True or == False after in/is expressions; use the boolean expression directly or add explicit parentheses.',
  },
  {
    id: 'dbg-hard-040',
    title: 'Functools Wraps Missing Preserves Wrong Metadata',
    difficulty: 'Hard',
    category: 'LogicError',
    mode: 'Fix the code',
    description: 'Without @wraps(func), the decorated function __name__ becomes "wrapper".',
    buggyCode: `def deco(func):
    def wrapper(*args):
        return func(*args)
    return wrapper

@deco
def compute():
    return 42

print(compute.__name__)`,
    expectedOutput: 'compute',
    hint: 'Apply @functools.wraps(func) to wrapper.',
    solution: `from functools import wraps

def deco(func):
    @wraps(func)
    def wrapper(*args):
        return func(*args)
    return wrapper

@deco
def compute():
    return 42

print(compute.__name__)`,
    explanation: '@wraps(func) copies __name__, __doc__, and __wrapped__ from the original function onto wrapper.',
    howUsed: 'Import wraps from functools and decorate the inner wrapper function with @wraps(func) inside every decorator you write.',
    whenUseful: 'Essential for frameworks (like Flask, FastAPI, pytest), API docs generators, and debugging tools that inspect function names and signatures.',
    preventionTip: 'Always apply @functools.wraps(func) to the wrapper function inside custom decorators.',
  },
  {
    id: 'dbg-hard-041',
    title: 'Regex Greedy Quantifier Over-Matching',
    difficulty: 'Hard',
    category: 'LogicError',
    mode: 'Fix the code',
    description: 'Greedy .* matches from the first quote to the last quote across two tags.',
    buggyCode: `import re

s = '"a" and "b"'
print(re.findall(r'".*"', s))`,
    expectedOutput: '[\'"a"\', \'"b"\']',
    hint: 'Use a non-greedy quantifier .*? instead of .*.',
    solution: `import re

s = '"a" and "b"'
print(re.findall(r'".*?"', s))`,
    explanation: '.* is greedy and consumes everything between the first and last quote; .*? stops at the earliest closing quote.',
    howUsed: 'Use the non-greedy quantifier .*? (or negated character class [^"]*) inside your regex pattern so it stops at the first matching closing quote.',
    whenUseful: 'Crucial when extracting quoted strings, HTML/XML tags, or delimited tokens from text containing multiple matches on one line.',
    preventionTip: 'Use non-greedy quantifiers (*?, +?) or negated character classes when matching delimited substrings.',
  },
  {
    id: 'dbg-hard-042',
    title: 'Dictionary Merge Precedence Order',
    difficulty: 'Hard',
    category: 'LogicError',
    mode: 'Fix the code',
    description: 'Merging defaults after overrides overwrites user overrides with defaults.',
    buggyCode: `defaults = {"timeout": 30, "retries": 3}
overrides = {"timeout": 5}
config = {**overrides, **defaults}
print(config["timeout"])`,
    expectedOutput: '5',
    hint: 'Unpack defaults first and overrides second so overrides win.',
    solution: `defaults = {"timeout": 30, "retries": 3}
overrides = {"timeout": 5}
config = {**defaults, **overrides}
print(config["timeout"])`,
    explanation: 'Later keys in dictionary unpacking overwrite earlier keys.',
    howUsed: 'Unpack defaults first and overrides second ({**defaults, **overrides}, or defaults | overrides in Python 3.9+) so user overrides take precedence.',
    whenUseful: 'Standard pattern for merging configuration files, HTTP headers, and default function options.',
    preventionTip: 'Always place base/default dictionaries on the left and higher-priority overrides on the right when merging.',
  },
  {
    id: 'dbg-hard-043',
    title: 'Itertools Groupby Without Pre-Sorting',
    difficulty: 'Hard',
    category: 'LogicError',
    mode: 'Fix the code',
    description: 'itertools.groupby only groups consecutive identical keys, splitting non-adjacent items.',
    buggyCode: `from itertools import groupby

items = ["a", "b", "a"]
groups = {k: len(list(g)) for k, g in groupby(items)}
print(groups["a"])`,
    expectedOutput: '2',
    hint: 'Sort items before calling groupby(items).',
    solution: `from itertools import groupby

items = sorted(["a", "b", "a"])
groups = {k: len(list(g)) for k, g in groupby(items)}
print(groups["a"])`,
    explanation: 'groupby() creates a new group every time the key changes, so unsorted data overwrites earlier group entries.',
    howUsed: 'Sort the iterable by the same key first (e.g., sorted(items)) before passing it to itertools.groupby() so identical keys are adjacent.',
    whenUseful: 'Useful when aggregating sorted database rows, log entries, or time-series events into contiguous groups.',
    preventionTip: 'Always sort your data by the grouping key immediately before calling itertools.groupby().',
  },
  {
    id: 'dbg-hard-044',
    title: 'TypeError Calling Super Without Parentheses in Python 3',
    difficulty: 'Hard',
    category: 'AttributeError',
    mode: 'Understand the traceback',
    description: 'Writing super.method() instead of super().method() raises AttributeError on the super type.',
    buggyCode: `class Parent:
    def hello(self):
        return "parent"

class Child(Parent):
    def hello(self):
        return super.hello() + "-child"

print(Child().hello())`,
    expectedOutput: 'parent-child',
    hint: 'Call super() as a function: super().hello().',
    solution: `class Parent:
    def hello(self):
        return "parent"

class Child(Parent):
    def hello(self):
        return super().hello() + "-child"

print(Child().hello())`,
    explanation: 'super is a built-in class that must be instantiated via super() to bind to the current instance and MRO.',
    howUsed: 'Call super() with parentheses—super().hello()—to create a proxy object bound to self and invoke the next method in the MRO.',
    whenUseful: 'Used in virtually all class inheritance hierarchies when extending parent methods like __init__, save, or render.',
    preventionTip: 'Remember that super is a callable class, so always write super().method() with parentheses.',
  },
  {
    id: 'dbg-hard-045',
    title: 'TypeError Subtracting Two Lists',
    difficulty: 'Hard',
    category: 'TypeError',
    mode: 'Fix the code',
    description: 'Subtracting lists directly with a - b raises TypeError.',
    buggyCode: `a = [1, 2, 3, 4]
b = [2, 4]
print(a - b)`,
    expectedOutput: '[1, 3]',
    hint: 'Use a set lookup for b and filter a with a list comprehension.',
    solution: `a = [1, 2, 3, 4]
b = set([2, 4])
print([x for x in a if x not in b])`,
    explanation: 'Lists do not support the - operator; filtering against a set preserves order in O(n) time.',
    howUsed: 'Convert the exclusion list to a set (b_set = set(b)) and filter with a list comprehension: [x for x in a if x not in b_set].',
    whenUseful: 'Common when removing stop words, blocklisted IDs, or processed items while preserving the original list order.',
    preventionTip: 'Use a set for O(1) membership checks in a list comprehension instead of trying to subtract lists with -.',
  },
  {
    id: 'dbg-hard-046',
    title: 'Dijkstra Priority Queue Stale Entry Without Guard',
    difficulty: 'Hard',
    category: 'Timeout',
    mode: 'Fix the code',
    description: 'Re-expanding stale heap entries or missing visited check in weighted graph causes redundant work / infinite loop on negative or 0-cycle.',
    buggyCode: `import heapq

adj = {0: [(1, 0)], 1: [(0, 0), (2, 1)], 2: []}
dist = {0: 0}
pq = [(0, 0)]
while pq:
    d, u = heapq.heappop(pq)
    for v, w in adj[u]:
        if d + w <= dist.get(v, 10**9):
            dist[v] = d + w
            heapq.heappush(pq, (d + w, v))
print(dist[2])`,
    expectedOutput: '1',
    hint: 'Use strict < instead of <= when relaxing edges so 0-weight cycles do not re-push forever.',
    solution: `import heapq

adj = {0: [(1, 0)], 1: [(0, 0), (2, 1)], 2: []}
dist = {0: 0}
pq = [(0, 0)]
while pq:
    d, u = heapq.heappop(pq)
    if d > dist[u]:
        continue
    for v, w in adj[u]:
        if d + w < dist.get(v, 10**9):
            dist[v] = d + w
            heapq.heappush(pq, (d + w, v))
print(dist[2])`,
    explanation: 'Relaxing with <= on zero-weight cycles keeps pushing equal distances infinitely.',
    howUsed: 'Skip stale heap entries with if d > dist[u]: continue, and relax neighbors only on strict improvement (if d + w < dist.get(v, inf):).',
    whenUseful: 'Required in shortest-path routing, network latency calculation, and game pathfinding on graphs with zero-weight edges.',
    preventionTip: 'Always use strict < for Dijkstra edge relaxation and discard stale popped entries where d > dist[u].',
  },
  {
    id: 'dbg-hard-047',
    title: 'Merge Sort Infinite Recursion on 1-Element Slice',
    difficulty: 'Hard',
    category: 'Timeout',
    mode: 'Fix the code',
    description: 'Base case len(arr) == 0 misses len(arr) == 1, causing infinite recursion when mid == 0.',
    buggyCode: `def msort(arr):
    if len(arr) == 0:
        return arr
    mid = len(arr) // 2
    left = msort(arr[:mid])
    right = msort(arr[mid:])
    return sorted(left + right)

print(msort([3, 1, 2]))`,
    expectedOutput: '[1, 2, 3]',
    hint: 'Change the base case to if len(arr) <= 1:.',
    solution: `def msort(arr):
    if len(arr) <= 1:
        return arr
    mid = len(arr) // 2
    left = msort(arr[:mid])
    right = msort(arr[mid:])
    return sorted(left + right)

print(msort([3, 1, 2]))`,
    explanation: 'When len(arr) == 1, mid is 0, so arr[mid:] is still the 1-element list, recursing endlessly.',
    howUsed: 'Set the divide-and-conquer base case to if len(arr) <= 1: return arr so both empty and single-element slices terminate recursion immediately.',
    whenUseful: 'Essential in merge sort, quicksort, binary tree construction, and any recursive algorithm that splits sequences at mid = len(arr) // 2.',
    preventionTip: 'Always use len(arr) <= 1 (not == 0) as the base case when splitting a sequence by mid = len(arr) // 2.',
  },
  {
    id: 'dbg-hard-048',
    title: 'Dynamic Programming Table IndexError',
    difficulty: 'Hard',
    category: 'IndexError',
    mode: 'Fix the code',
    description: 'Allocating dp of size n instead of n + 1 raises IndexError when reading dp[n].',
    buggyCode: `def climb(n):
    dp = [0] * n
    dp[0] = 1
    dp[1] = 1
    for i in range(2, n + 1):
        dp[i] = dp[i - 1] + dp[i - 2]
    return dp[n]

print(climb(4))`,
    expectedOutput: '5',
    hint: 'Allocate dp = [0] * (n + 1).',
    solution: `def climb(n):
    dp = [0] * (n + 1)
    dp[0] = 1
    dp[1] = 1
    for i in range(2, n + 1):
        dp[i] = dp[i - 1] + dp[i - 2]
    return dp[n]

print(climb(4))`,
    explanation: 'DP indices 0..n inclusive require n + 1 slots.',
    howUsed: 'Allocate dp = [0] * (n + 1) when your recurrence indexes from 0 up to n inclusive, and ensure base cases like dp[1] are guarded if n can be 0.',
    whenUseful: 'Standard in 1D bottom-up dynamic programming problems such as climbing stairs, coin change, and rod cutting.',
    preventionTip: 'When a DP table is indexed by 0..n inclusive, always allocate n + 1 elements.',
  },
  {
    id: 'dbg-hard-049',
    title: 'Slice Step Zero Raises ValueError',
    difficulty: 'Hard',
    category: 'ValueError',
    mode: 'Understand the traceback',
    description: 'Slicing with a step of 0 raises ValueError: slice step cannot be zero.',
    buggyCode: `def chunk(items, step):
    return items[::step]

print(chunk([1, 2, 3, 4], 0))`,
    expectedOutput: '[1, 2, 3, 4]',
    hint: 'Guard against step == 0 (defaulting to 1).',
    solution: `def chunk(items, step):
    step = step or 1
    return items[::step]

print(chunk([1, 2, 3, 4], 0))`,
    explanation: 'Python slices forbid a step of 0 because it cannot advance.',
    howUsed: 'Validate or normalize the step parameter before slicing (e.g., step = step or 1, or raise a domain-specific ValueError if 0 is invalid).',
    whenUseful: 'Useful in pagination, sampling, and strided data-processing utilities where step sizes come from user input or config.',
    preventionTip: 'Validate that slice step arguments are non-zero before evaluating seq[::step].',
  },
  {
    id: 'dbg-hard-050',
    title: 'Starred Assignment Outside Iterable Unpacking',
    difficulty: 'Hard',
    category: 'SyntaxError',
    mode: 'Find the error',
    description: 'Using a starred target without a comma or list/tuple target raises SyntaxError.',
    buggyCode: `*items = [1, 2, 3]
print(items)`,
    expectedOutput: '[1, 2, 3]',
    hint: 'Either remove * or write *items, = [1, 2, 3].',
    solution: `items = [1, 2, 3]
print(items)`,
    explanation: 'Starred assignment targets must be inside a tuple or list unpacking expression.',
    howUsed: 'Use normal assignment (items = [1, 2, 3]) for a single target, or include a comma/brackets (*items, = [1, 2, 3]) when performing starred unpacking.',
    whenUseful: 'Helpful when unpacking head/tail elements from sequences like first, *rest = items.',
    preventionTip: 'Only use the *target syntax inside multi-target tuple or list unpacking (at least one comma or bracket pair).',
  },
  {
    id: 'dbg-hard-051',
    title: 'Method Resolution AttributeError on Staticmethod',
    difficulty: 'Hard',
    category: 'AttributeError',
    mode: 'Fix the code',
    description: 'A @staticmethod tries to read self.factor, but staticmethods do not receive self.',
    buggyCode: `class Scaler:
    factor = 10
    @staticmethod
    def scale(x):
        return x * self.factor

print(Scaler.scale(3))`,
    expectedOutput: '30',
    hint: 'Use @classmethod with cls instead of @staticmethod.',
    solution: `class Scaler:
    factor = 10
    @classmethod
    def scale(cls, x):
        return x * cls.factor

print(Scaler.scale(3))`,
    explanation: '@staticmethod receives no implicit self or cls; @classmethod receives cls and can access class attributes.',
    howUsed: 'Replace @staticmethod with @classmethod and accept cls as the first parameter so the method can read cls.factor on the class or subclass.',
    whenUseful: 'Ideal for factory methods, class-level configuration helpers, and methods that depend on class attributes rather than instance state.',
    preventionTip: 'Use @classmethod (with cls) whenever a method needs class attributes, and reserve @staticmethod for helpers needing neither self nor cls.',
  },
  {
    id: 'dbg-hard-052',
    title: 'String Concatenation in Loop With None Element',
    difficulty: 'Hard',
    category: 'TypeError',
    mode: 'Fix the code',
    description: 'Joining values that include None raises TypeError: expected str instance, NoneType found.',
    buggyCode: `fields = ["Ada", None, "UK"]
print(",".join(fields))`,
    expectedOutput: 'Ada,UK',
    hint: 'Filter out None values (or convert them) before calling join.',
    solution: `fields = ["Ada", None, "UK"]
print(",".join(f for f in fields if f is not None))`,
    explanation: 'str.join rejects None elements with TypeError; filtering None values produces a clean CSV line.',
    howUsed: 'Filter or convert non-string elements in a generator expression before joining, such as ",".join(f for f in fields if f is not None).',
    whenUseful: 'Common when formatting CSV rows, building URL query strings, or assembling log lines from optional database fields.',
    preventionTip: 'Sanitize or filter out None and non-string values before passing an iterable to str.join().',
  },
];
