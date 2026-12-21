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
  },
];
