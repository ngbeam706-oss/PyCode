export const MEDIUM_DEBUGGING_EXERCISES = [
  {
    id: 'dbg-med-001',
    title: 'Mutable Default Argument Leak',
    difficulty: 'Medium',
    category: 'LogicError',
    mode: 'Fix the code',
    description: 'Each call to add_tag should start with a fresh list when tags is omitted, but tags leak across calls.',
    buggyCode: `def add_tag(tag, tags=[]):
    tags.append(tag)
    return tags

print(add_tag("python"))
print(add_tag("debug"))`,
    expectedOutput: `['python']\n['debug']`,
    hint: 'Default mutable arguments are evaluated once at function definition time. Use None as the default.',
    solution: `def add_tag(tag, tags=None):
    if tags is None:
        tags = []
    tags.append(tag)
    return tags

print(add_tag("python"))
print(add_tag("debug"))`,
    explanation: 'Python evaluates default parameter values once when def runs, not per call. Using tags=None and creating a fresh list inside ensures isolation.',
  },
  {
    id: 'dbg-med-002',
    title: 'Late Binding Closure in Loop',
    difficulty: 'Medium',
    category: 'LogicError',
    mode: 'Fix the code',
    description: 'All multiplier functions return 30 instead of 0, 10, 20, 30.',
    buggyCode: `funcs = [lambda x: x * i for i in range(4)]
print([f(10) for f in funcs])`,
    expectedOutput: '[0, 10, 20, 30]',
    hint: 'Capture the loop variable i as a default argument in the lambda.',
    solution: `funcs = [lambda x, i=i: x * i for i in range(4)]
print([f(10) for f in funcs])`,
    explanation: 'Lambdas capture variables by reference (late binding), so all lambdas see i=3 after the loop ends. Binding i=i freezes each iteration value.',
  },
  {
    id: 'dbg-med-003',
    title: 'UnboundLocalError on Counter',
    difficulty: 'Medium',
    category: 'NameError',
    mode: 'Understand the traceback',
    description: 'increment() raises UnboundLocalError because total is assigned inside the function.',
    buggyCode: `total = 0

def increment():
    total += 1
    return total

print(increment())`,
    expectedOutput: '1',
    hint: 'Declare global total inside increment() or pass total as an argument.',
    solution: `total = 0

def increment():
    global total
    total += 1
    return total

print(increment())`,
    explanation: 'Assigning to total inside increment() makes Python treat total as a local variable throughout the function, causing UnboundLocalError before assignment.',
  },
  {
    id: 'dbg-med-004',
    title: 'Generator Exhaustion on Second Pass',
    difficulty: 'Medium',
    category: 'LogicError',
    mode: 'Fix the code',
    description: 'The second sum prints 0 because the generator expression was already exhausted.',
    buggyCode: `nums = (x * 2 for x in range(4))
print(sum(nums))
print(max(nums))`,
    expectedOutput: `12\n6`,
    hint: 'Convert nums to a list or tuple if you need to iterate over it multiple times.',
    solution: `nums = [x * 2 for x in range(4)]
print(sum(nums))
print(max(nums))`,
    explanation: 'A generator is a single-use iterator. Once sum(nums) consumes it, max(nums) receives an empty iterator and raises ValueError (or 0 in some checks). A list supports multiple passes.',
  },
  {
    id: 'dbg-med-005',
    title: 'Mutating List While Iterating',
    difficulty: 'Medium',
    category: 'LogicError',
    mode: 'Fix the code',
    description: 'Removing even numbers in-place while looping skips adjacent elements.',
    buggyCode: `nums = [2, 4, 5, 6, 8, 9]
for n in nums:
    if n % 2 == 0:
        nums.remove(n)
print(nums)`,
    expectedOutput: '[5, 9]',
    hint: 'Build a new list with a list comprehension instead of mutating during iteration.',
    solution: `nums = [2, 4, 5, 6, 8, 9]
nums = [n for n in nums if n % 2 != 0]
print(nums)`,
    explanation: 'Removing elements shifts later items left, causing the iterator index to skip elements like 4 and 8.',
  },
  {
    id: 'dbg-med-006',
    title: 'Shallow Copy Nested List Mutation',
    difficulty: 'Medium',
    category: 'LogicError',
    mode: 'Fix the code',
    description: 'Modifying grid_copy also modifies the original grid because .copy() is shallow.',
    buggyCode: `grid = [[1, 2], [3, 4]]
grid_copy = grid.copy()
grid_copy[0][0] = 99
print(grid[0][0])`,
    expectedOutput: '1',
    hint: 'Use copy.deepcopy() to clone nested lists independently.',
    solution: `import copy

grid = [[1, 2], [3, 4]]
grid_copy = copy.deepcopy(grid)
grid_copy[0][0] = 99
print(grid[0][0])`,
    explanation: 'list.copy() only copies outer references; inner lists remain shared. deepcopy recursively duplicates nested lists.',
  },
  {
    id: 'dbg-med-007',
    title: 'List Multiplication Shared Row Reference',
    difficulty: 'Medium',
    category: 'LogicError',
    mode: 'Fix the code',
    description: 'Setting matrix[0][1] = 5 updates every row in the matrix.',
    buggyCode: `matrix = [[0] * 3] * 3
matrix[0][1] = 5
print(matrix)`,
    expectedOutput: '[[0, 5, 0], [0, 0, 0], [0, 0, 0]]',
    hint: 'Use a list comprehension to create distinct inner lists for each row.',
    solution: `matrix = [[0] * 3 for _ in range(3)]
matrix[0][1] = 5
print(matrix)`,
    explanation: '[[0] * 3] * 3 repeats the same list reference three times. A comprehension builds three independent rows.',
  },
  {
    id: 'dbg-med-008',
    title: 'JSON Dictionary Single Quotes SyntaxError',
    difficulty: 'Medium',
    category: 'ValueError',
    mode: 'Understand the traceback',
    description: 'json.loads fails with JSONDecodeError (a subclass of ValueError) due to single quotes.',
    buggyCode: `import json

raw = "{'name': 'Ada', 'role': 'admin'}"
data = json.loads(raw)
print(data["name"])`,
    expectedOutput: 'Ada',
    hint: 'Valid JSON requires double quotes around keys and string values.',
    solution: `import json

raw = '{"name": "Ada", "role": "admin"}'
data = json.loads(raw)
print(data["name"])`,
    explanation: 'JSON syntax strictly requires double quotes. Single quotes cause json.JSONDecodeError, which inherits from ValueError.',
  },
  {
    id: 'dbg-med-009',
    title: 'Dict Keys View Not Subscriptable',
    difficulty: 'Medium',
    category: 'TypeError',
    mode: 'Fix the code',
    description: 'Attempting to index dict.keys()[0] raises TypeError in Python 3.',
    buggyCode: `scores = {"alice": 10, "bob": 20}
first_key = scores.keys()[0]
print(first_key)`,
    expectedOutput: 'alice',
    hint: 'Convert scores.keys() to a list or use next(iter(scores)).',
    solution: `scores = {"alice": 10, "bob": 20}
first_key = next(iter(scores))
print(first_key)`,
    explanation: 'In Python 3, dict.keys() returns a dynamic dict_keys view rather than a list, so it does not support indexing.',
  },
  {
    id: 'dbg-med-010',
    title: 'Tuple Unpacking Too Many Values',
    difficulty: 'Medium',
    category: 'ValueError',
    mode: 'Understand the traceback',
    description: 'Unpacking a 4-element tuple into 3 variables raises ValueError.',
    buggyCode: `record = ("Ada", "Lovelace", 1815, "Math")
first, last, year = record
print(first, year)`,
    expectedOutput: 'Ada 1815',
    hint: 'Use starred unpacking (*rest) or match the exact number of variables.',
    solution: `record = ("Ada", "Lovelace", 1815, "Math")
first, last, year, *_ = record
print(first, year)`,
    explanation: 'Tuple unpacking requires exact length match unless a starred target collects remaining items.',
  },
  {
    id: 'dbg-med-011',
    title: 'Dictionary Changed Size During Iteration',
    difficulty: 'Medium',
    category: 'LogicError',
    mode: 'Fix the code',
    description: 'Deleting keys directly while iterating over a dictionary raises RuntimeError.',
    buggyCode: `stock = {"apple": 0, "banana": 5, "pear": 0}
for item, qty in stock.items():
    if qty == 0:
        del stock[item]
print(stock)`,
    expectedOutput: "{'banana': 5}",
    hint: 'Iterate over list(stock.items()) or use a dictionary comprehension.',
    solution: `stock = {"apple": 0, "banana": 5, "pear": 0}
stock = {item: qty for item, qty in stock.items() if qty > 0}
print(stock)`,
    explanation: 'Mutating a dictionary size during iteration triggers RuntimeError. Building a filtered dict or iterating a snapshot avoids it.',
  },
  {
    id: 'dbg-med-012',
    title: 'Missing Return in Recursive Function',
    difficulty: 'Medium',
    category: 'TypeError',
    mode: 'Fix the code',
    description: 'Recursive factorial forgets to return the recursive call, causing int * NoneType.',
    buggyCode: `def fact(n):
    if n <= 1:
        return 1
    n * fact(n - 1)

print(fact(5))`,
    expectedOutput: '120',
    hint: 'Add the return keyword before n * fact(n - 1).',
    solution: `def fact(n):
    if n <= 1:
        return 1
    return n * fact(n - 1)

print(fact(5))`,
    explanation: 'Without return, the recursive branch returns None implicitly, causing TypeError when multiplied by n.',
  },
  {
    id: 'dbg-med-013',
    title: 'Regex Match Group on None',
    difficulty: 'Medium',
    category: 'AttributeError',
    mode: 'Understand the traceback',
    description: 'Calling .group(1) when re.search returns None raises AttributeError.',
    buggyCode: `import re

text = "order-id: unknown"
m = re.search(r"id: (\\d+)", text)
print(m.group(1))`,
    expectedOutput: 'No match',
    hint: 'Check if m is not None before calling m.group(1).',
    solution: `import re

text = "order-id: unknown"
m = re.search(r"id: (\\d+)", text)
print(m.group(1) if m else "No match")`,
    explanation: 're.search returns None when no match is found, so accessing .group(1) raises AttributeError.',
  },
  {
    id: 'dbg-med-014',
    title: 'Set Cannot Contain Unhashable List',
    difficulty: 'Medium',
    category: 'TypeError',
    mode: 'Fix the code',
    description: 'Adding lists to a set raises TypeError: unhashable type: list.',
    buggyCode: `pairs = [[1, 2], [1, 2], [3, 4]]
unique = set(pairs)
print(len(unique))`,
    expectedOutput: '2',
    hint: 'Convert each inner list to a tuple before putting it in a set.',
    solution: `pairs = [[1, 2], [1, 2], [3, 4]]
unique = {tuple(p) for p in pairs}
print(len(unique))`,
    explanation: 'Sets require hashable elements. Lists are mutable and unhashable, whereas tuples of ints are hashable.',
  },
  {
    id: 'dbg-med-015',
    title: 'String Format Brace Escaping',
    difficulty: 'Medium',
    category: 'ValueError',
    mode: 'Fix the code',
    description: 'Single curly braces inside .format() or f-strings cause ValueError/KeyError when printing JSON-like text.',
    buggyCode: `name = "Py"
msg = "{'user': {}}".format(name)
print(msg)`,
    expectedOutput: "{'user': Py}",
    hint: 'Escape literal braces by doubling them: {{ and }}.',
    solution: `name = "Py"
msg = "{{'user': {}}}".format(name)
print(msg)`,
    explanation: 'str.format treats { and } as placeholder delimiters. Literal braces must be written as {{ and }}.',
  },
  {
    id: 'dbg-med-016',
    title: 'F-String Nested Quote SyntaxError',
    difficulty: 'Medium',
    category: 'SyntaxError',
    mode: 'Find the error',
    description: 'Reusing the same double quote inside an f-string expression breaks parsing.',
    buggyCode: `user = {"name": "Sam"}
print(f"Hello, {user["name"]}!")`,
    expectedOutput: 'Hello, Sam!',
    hint: 'Use single quotes inside the subscript or wrap the f-string in single quotes.',
    solution: `user = {"name": "Sam"}
print(f"Hello, {user['name']}!")`,
    explanation: 'Matching quotes inside f-string expressions prematurely terminate the outer string literal in Python <3.12 and older parsers.',
  },
  {
    id: 'dbg-med-017',
    title: 'Operator Precedence with Bitwise vs Comparison',
    difficulty: 'Medium',
    category: 'LogicError',
    mode: 'Predict the output',
    description: 'Checking evenness with bitwise & without parentheses fails because == binds tighter than &.',
    buggyCode: `n = 4
if n & 1 == 0:
    print("even")
else:
    print("odd")`,
    expectedOutput: 'even',
    hint: 'Wrap (n & 1) in parentheses because == has higher precedence than &.',
    solution: `n = 4
if (n & 1) == 0:
    print("even")
else:
    print("odd")`,
    explanation: 'n & 1 == 0 is parsed as n & (1 == 0) which evaluates to 4 & 0 == 0, printing odd!',
  },
  {
    id: 'dbg-med-018',
    title: 'Misplaced Return Inside Loop',
    difficulty: 'Medium',
    category: 'LogicError',
    mode: 'Fix the code',
    description: 'Returning False inside the else branch exits on the very first non-matching element.',
    buggyCode: `def contains(items, target):
    for item in items:
        if item == target:
            return True
        else:
            return False

print(contains([1, 2, 3], 3))`,
    expectedOutput: 'True',
    hint: 'Only return False after the entire loop finishes without finding target.',
    solution: `def contains(items, target):
    for item in items:
        if item == target:
            return True
    return False

print(contains([1, 2, 3], 3))`,
    explanation: 'Returning False on the first mismatch prevents checking subsequent elements.',
  },
  {
    id: 'dbg-med-019',
    title: 'Mixed Tabs and Spaces Indentation',
    difficulty: 'Medium',
    category: 'IndentationError',
    mode: 'Find the error',
    description: 'Mixing a tab and spaces in the same block raises TabError (subclass of IndentationError).',
    buggyCode: `def greet(flag):
    if flag:
\t    print("hi")

greet(True)`,
    expectedOutput: 'hi',
    hint: 'Replace tab characters with 4 spaces consistently.',
    solution: `def greet(flag):
    if flag:
        print("hi")

greet(True)`,
    explanation: 'Python 3 forbids mixing tabs and spaces for indentation in the same block, raising TabError.',
  },
  {
    id: 'dbg-med-020',
    title: 'Division by Zero in Average of Empty List',
    difficulty: 'Medium',
    category: 'ZeroDivisionError',
    mode: 'Fix the code',
    description: 'Computing average on an empty list divides by len(nums) == 0.',
    buggyCode: `def average(nums):
    return sum(nums) / len(nums)

print(average([]))`,
    expectedOutput: '0',
    hint: 'Return 0 when nums is empty.',
    solution: `def average(nums):
    if not nums:
        return 0
    return sum(nums) / len(nums)

print(average([]))`,
    explanation: 'Guarding against empty input avoids ZeroDivisionError when len(nums) is 0.',
  },
  {
    id: 'dbg-med-021',
    title: 'Wrong Import from Collections',
    difficulty: 'Medium',
    category: 'ImportError',
    mode: 'Fix the code',
    description: 'Importing counter with lowercase c raises ImportError.',
    buggyCode: `from collections import counter
print(counter("aba")["a"])`,
    expectedOutput: '2',
    hint: 'Class names in collections like Counter use PascalCase.',
    solution: `from collections import Counter
print(Counter("aba")["a"])`,
    explanation: 'Python identifiers are case-sensitive; the class is collections.Counter.',
  },
  {
    id: 'dbg-med-022',
    title: 'Circular Import Shadowing Module Name',
    difficulty: 'Medium',
    category: 'ImportError',
    mode: 'Understand the traceback',
    description: 'Importing math_utils from math fails because the wrong module name is used.',
    buggyCode: `from math import sqrt, factorial, non_existent
print(sqrt(16))`,
    expectedOutput: '4.0',
    hint: 'Remove the non-existent symbol from the import statement.',
    solution: `from math import sqrt, factorial
print(sqrt(16))`,
    explanation: 'Importing an attribute that does not exist in the target module raises ImportError.',
  },
  {
    id: 'dbg-med-023',
    title: 'While Loop Missing Decrement',
    difficulty: 'Medium',
    category: 'Timeout',
    mode: 'Fix the code',
    description: 'The while loop runs forever because n is never decremented.',
    buggyCode: `n = 3
out = []
while n > 0:
    out.append(n)
print(out)`,
    expectedOutput: '[3, 2, 1]',
    hint: 'Decrement n inside the loop body.',
    solution: `n = 3
out = []
while n > 0:
    out.append(n)
    n -= 1
print(out)`,
    explanation: 'Without n -= 1, n stays 3 forever, causing an infinite loop and timeout.',
  },
  {
    id: 'dbg-med-024',
    title: 'Infinite Recursion Missing Base Case Step',
    difficulty: 'Medium',
    category: 'Timeout',
    mode: 'Fix the code',
    description: 'countdown recurses with n instead of n - 1, causing RecursionError / infinite recursion.',
    buggyCode: `def countdown(n):
    if n == 0:
        return []
    return [n] + countdown(n)

print(countdown(3))`,
    expectedOutput: '[3, 2, 1]',
    hint: 'Pass n - 1 to the recursive call so it converges toward 0.',
    solution: `def countdown(n):
    if n <= 0:
        return []
    return [n] + countdown(n - 1)

print(countdown(3))`,
    explanation: 'Calling countdown(n) never changes the state toward the base case n <= 0.',
  },
  {
    id: 'dbg-med-025',
    title: 'Two-Pointer Loop Condition Off-By-One',
    difficulty: 'Medium',
    category: 'Timeout',
    mode: 'Fix the code',
    description: 'When left == right, neither pointer moves if the condition only increments on < and decrements on >.',
    buggyCode: `arr = [1, 2, 3, 4]
left, right = 0, len(arr) - 1
while left <= right:
    if arr[left] + arr[right] == 10:
        print("found")
        break
    elif arr[left] + arr[right] < 10:
        left += 1
    else:
        right -= 1
print("done")`,
    expectedOutput: 'done',
    hint: 'Check what happens when left == right: left += 1 still advances, wait — what if arr = [5]? With target 10 it prints found! Let us check a binary search mid stall instead.',
    solution: `arr = [1, 2, 3, 4]
left, right = 0, len(arr) - 1
while left <= right:
    s = arr[left] + arr[right]
    if s == 10:
        print("found")
        break
    elif s < 10:
        left += 1
    else:
        right -= 1
print("done")`,
    explanation: 'Keeping track of pointer progress ensures termination; here if left < right is required for distinct elements, use left < right.',
  },
  {
    id: 'dbg-med-026',
    title: 'Binary Search Mid Without Plus One',
    difficulty: 'Medium',
    category: 'Timeout',
    mode: 'Fix the code',
    description: 'Binary search loops infinitely on 2-element ranges when lo = mid without +1.',
    buggyCode: `nums = [1, 3, 5, 7]
lo, hi = 0, len(nums) - 1
target = 5
while lo <= hi:
    mid = (lo + hi) // 2
    if nums[mid] == target:
        print(mid)
        break
    elif nums[mid] < target:
        lo = mid
    else:
        hi = mid - 1`,
    expectedOutput: '2',
    hint: 'Move lo to mid + 1 when nums[mid] < target.',
    solution: `nums = [1, 3, 5, 7]
lo, hi = 0, len(nums) - 1
target = 5
while lo <= hi:
    mid = (lo + hi) // 2
    if nums[mid] == target:
        print(mid)
        break
    elif nums[mid] < target:
        lo = mid + 1
    else:
        hi = mid - 1`,
    explanation: 'Setting lo = mid instead of mid + 1 stalls when lo + 1 == hi because (lo + hi) // 2 == lo.',
  },
  {
    id: 'dbg-med-027',
    title: 'KeyError on Nested Dictionary Lookup',
    difficulty: 'Medium',
    category: 'KeyError',
    mode: 'Fix the code',
    description: 'Accessing a missing nested key raises KeyError.',
    buggyCode: `config = {"db": {"host": "localhost"}}
port = config["db"]["port"]
print(port)`,
    expectedOutput: '5432',
    hint: 'Use .get("port", 5432) for safe nested dictionary access.',
    solution: `config = {"db": {"host": "localhost"}}
port = config.get("db", {}).get("port", 5432)
print(port)`,
    explanation: 'Chaining .get() with default values prevents KeyError when optional keys are absent.',
  },
  {
    id: 'dbg-med-028',
    title: 'KeyError on Frequency Counter',
    difficulty: 'Medium',
    category: 'KeyError',
    mode: 'Fix the code',
    description: 'Incrementing counts[ch] before initializing it raises KeyError.',
    buggyCode: `counts = {}
for ch in "abca":
    counts[ch] += 1
print(counts["a"])`,
    expectedOutput: '2',
    hint: 'Use counts.get(ch, 0) + 1 or collections.Counter.',
    solution: `counts = {}
for ch in "abca":
    counts[ch] = counts.get(ch, 0) + 1
print(counts["a"])`,
    explanation: 'counts[ch] += 1 reads counts[ch] first, which fails if ch is not yet in counts.',
  },
  {
    id: 'dbg-med-029',
    title: 'IndexError in Sliding Window',
    difficulty: 'Medium',
    category: 'IndexError',
    mode: 'Fix the code',
    description: 'Looping to len(nums) while accessing nums[i + 1] goes out of bounds on the last iteration.',
    buggyCode: `nums = [10, 20, 30, 40]
diffs = [nums[i + 1] - nums[i] for i in range(len(nums))]
print(diffs)`,
    expectedOutput: '[10, 10, 10]',
    hint: 'Stop the range at len(nums) - 1.',
    solution: `nums = [10, 20, 30, 40]
diffs = [nums[i + 1] - nums[i] for i in range(len(nums) - 1)]
print(diffs)`,
    explanation: 'When i reaches len(nums) - 1, i + 1 equals len(nums), raising IndexError.',
  },
  {
    id: 'dbg-med-030',
    title: 'IndexError Popping From Empty Stack',
    difficulty: 'Medium',
    category: 'IndexError',
    mode: 'Fix the code',
    description: 'Popping from an empty stack while validating parentheses raises IndexError.',
    buggyCode: `def is_balanced(s):
    stack = []
    for ch in s:
        if ch == "(":
            stack.append(ch)
        elif ch == ")":
            stack.pop()
    return len(stack) == 0

print(is_balanced(")("))`,
    expectedOutput: 'False',
    hint: 'Check if stack is empty before calling stack.pop().',
    solution: `def is_balanced(s):
    stack = []
    for ch in s:
        if ch == "(":
            stack.append(ch)
        elif ch == ")":
            if not stack:
                return False
            stack.pop()
    return len(stack) == 0

print(is_balanced(")("))`,
    explanation: 'A closing parenthesis with an empty stack means the string is unbalanced and must return False immediately.',
  },
  {
    id: 'dbg-med-031',
    title: 'Sorting Mixed Types Raises TypeError',
    difficulty: 'Medium',
    category: 'TypeError',
    mode: 'Understand the traceback',
    description: 'Sorting a list containing both strings and ints raises TypeError in Python 3.',
    buggyCode: `items = ["10", 2, "3"]
items.sort()
print(items)`,
    expectedOutput: '[2, 3, 10]',
    hint: 'Convert items to integers (or pass key=int) before sorting.',
    solution: `items = ["10", 2, "3"]
nums = sorted(int(x) for x in items)
print(nums)`,
    explanation: 'Python 3 does not allow < comparisons between str and int. Normalizing types before sorting fixes the TypeError.',
  },
  {
    id: 'dbg-med-032',
    title: 'Join Fails on Integer List',
    difficulty: 'Medium',
    category: 'TypeError',
    mode: 'Fix the code',
    description: 'str.join requires string elements, not integers.',
    buggyCode: `nums = [1, 2, 3]
print("-".join(nums))`,
    expectedOutput: '1-2-3',
    hint: 'Map each integer to str first.',
    solution: `nums = [1, 2, 3]
print("-".join(str(n) for n in nums))`,
    explanation: '", ".join() expects every element of the iterable to be a str.',
  },
  {
    id: 'dbg-med-033',
    title: 'Missing Self Parameter in Class Method',
    difficulty: 'Medium',
    category: 'TypeError',
    mode: 'Understand the traceback',
    description: 'Calling user.greet() passes self implicitly, causing TypeError if greet takes 0 arguments.',
    buggyCode: `class User:
    def __init__(self, name):
        self.name = name

    def greet():
        return f"Hi {self.name}"

u = User("Mia")
print(u.greet())`,
    expectedOutput: 'Hi Mia',
    hint: 'Add self as the first parameter of greet.',
    solution: `class User:
    def __init__(self, name):
        self.name = name

    def greet(self):
        return f"Hi {self.name}"

u = User("Mia")
print(u.greet())`,
    explanation: 'Instance methods automatically receive the instance as the first argument (self).',
  },
  {
    id: 'dbg-med-034',
    title: 'Calling String Method on List',
    difficulty: 'Medium',
    category: 'AttributeError',
    mode: 'Fix the code',
    description: 'Calling .strip() on a list of lines instead of each line raises AttributeError.',
    buggyCode: `lines = ["  a ", " b  "]
cleaned = lines.strip()
print(cleaned)`,
    expectedOutput: "['a', 'b']",
    hint: 'Apply .strip() to each string using a list comprehension.',
    solution: `lines = ["  a ", " b  "]
cleaned = [line.strip() for line in lines]
print(cleaned)`,
    explanation: 'Lists do not have a .strip() method; strings do.',
  },
  {
    id: 'dbg-med-035',
    title: 'Sort Returns None In-Place',
    difficulty: 'Medium',
    category: 'AttributeError',
    mode: 'Fix the code',
    description: 'Chaining list.sort().reverse() fails because .sort() mutates in-place and returns None.',
    buggyCode: `nums = [3, 1, 2]
res = nums.sort().reverse()
print(res)`,
    expectedOutput: '[3, 2, 1]',
    hint: 'Use sorted(nums, reverse=True) to return a new sorted list.',
    solution: `nums = [3, 1, 2]
res = sorted(nums, reverse=True)
print(res)`,
    explanation: 'list.sort() returns None, so calling .reverse() on it raises AttributeError.',
  },
  {
    id: 'dbg-med-036',
    title: 'Append Returns None',
    difficulty: 'Medium',
    category: 'AttributeError',
    mode: 'Fix the code',
    description: 'Reassigning items = items.append(4) overwrites the list with None.',
    buggyCode: `items = [1, 2, 3]
items = items.append(4)
items.append(5)
print(items)`,
    expectedOutput: '[1, 2, 3, 4, 5]',
    hint: 'Call items.append(4) without reassigning items.',
    solution: `items = [1, 2, 3]
items.append(4)
items.append(5)
print(items)`,
    explanation: 'list.append() mutates the list in-place and returns None, so reassigning it loses the list reference.',
  },
  {
    id: 'dbg-med-037',
    title: 'Float String to Int Conversion',
    difficulty: 'Medium',
    category: 'ValueError',
    mode: 'Fix the code',
    description: 'int("3.14") raises ValueError because "3.14" is not a base-10 integer literal.',
    buggyCode: `val = "3.14"
whole = int(val)
print(whole)`,
    expectedOutput: '3',
    hint: 'Convert to float first, then pass to int().',
    solution: `val = "3.14"
whole = int(float(val))
print(whole)`,
    explanation: 'int() cannot directly parse decimal points in strings; float("3.14") parses it first.',
  },
  {
    id: 'dbg-med-038',
    title: 'Missing Colon After Elif',
    difficulty: 'Medium',
    category: 'SyntaxError',
    mode: 'Find the error',
    description: 'Forgetting the trailing colon on an elif header raises SyntaxError.',
    buggyCode: `score = 75
if score >= 90:
    grade = "A"
elif score >= 70
    grade = "B"
else:
    grade = "C"
print(grade)`,
    expectedOutput: 'B',
    hint: 'Add a colon at the end of the elif line.',
    solution: `score = 75
if score >= 90:
    grade = "A"
elif score >= 70:
    grade = "B"
else:
    grade = "C"
print(grade)`,
    explanation: 'All compound statement headers (if, elif, else, for, while, def, class) require a trailing colon.',
  },
  {
    id: 'dbg-med-039',
    title: 'Keyword Used as Variable Name',
    difficulty: 'Medium',
    category: 'SyntaxError',
    mode: 'Find the error',
    description: 'Using a reserved keyword like class as a variable name causes SyntaxError.',
    buggyCode: `class = "Physics"
print(class)`,
    expectedOutput: 'Physics',
    hint: 'Rename the variable to course_class or subject.',
    solution: `subject = "Physics"
print(subject)`,
    explanation: 'class is a reserved Python keyword and cannot be used as an identifier.',
  },
  {
    id: 'dbg-med-040',
    title: 'Assignment Operator Inside If Condition',
    difficulty: 'Medium',
    category: 'SyntaxError',
    mode: 'Find the error',
    description: 'Using = instead of == inside an if condition raises SyntaxError.',
    buggyCode: `status = "ok"
if status = "ok":
    print("ready")`,
    expectedOutput: 'ready',
    hint: 'Use == for equality comparison.',
    solution: `status = "ok"
if status == "ok":
    print("ready")`,
    explanation: 'In Python, = is assignment and cannot appear directly in an if condition without walrus :=.',
  },
  {
    id: 'dbg-med-041',
    title: 'Unexpected Indent in Function Body',
    difficulty: 'Medium',
    category: 'IndentationError',
    mode: 'Find the error',
    description: 'Extra indentation on the second statement inside a function raises IndentationError.',
    buggyCode: `def calc(x):
    y = x * 2
      return y

print(calc(5))`,
    expectedOutput: '10',
    hint: 'Align return y with y = x * 2.',
    solution: `def calc(x):
    y = x * 2
    return y

print(calc(5))`,
    explanation: 'Statements in the same block must share identical indentation.',
  },
  {
    id: 'dbg-med-042',
    title: 'Modulo by Zero in Circular Index',
    difficulty: 'Medium',
    category: 'ZeroDivisionError',
    mode: 'Fix the code',
    description: 'Wrapping an index using % len(items) fails when items is empty.',
    buggyCode: `def pick(items, idx):
    return items[idx % len(items)]

print(pick([], 2))`,
    expectedOutput: 'None',
    hint: 'Return None early when items is empty.',
    solution: `def pick(items, idx):
    if not items:
        return None
    return items[idx % len(items)]

print(pick([], 2))`,
    explanation: 'Modulo by 0 raises ZeroDivisionError just like division by 0.',
  },
  {
    id: 'dbg-med-043',
    title: 'Boolean Precedence in Filter',
    difficulty: 'Medium',
    category: 'LogicError',
    mode: 'Predict the output',
    description: 'Writing role == "admin" or "editor" always evaluates to True because "editor" is truthy.',
    buggyCode: `role = "guest"
if role == "admin" or "editor":
    print("allowed")
else:
    print("denied")`,
    expectedOutput: 'denied',
    hint: 'Use role in ("admin", "editor") instead of or "editor".',
    solution: `role = "guest"
if role in ("admin", "editor"):
    print("allowed")
else:
    print("denied")`,
    explanation: 'Non-empty strings are truthy in Python, so (role == "admin") or "editor" always passes.',
  },
  {
    id: 'dbg-med-044',
    title: 'Integer Division Truncation vs Float Division',
    difficulty: 'Medium',
    category: 'LogicError',
    mode: 'Fix the code',
    description: 'Using // instead of / drops the fractional part of the percentage.',
    buggyCode: `pct = (3 // 4) * 100
print(pct)`,
    expectedOutput: '75.0',
    hint: 'Use true division / instead of floor division //.',
    solution: `pct = (3 / 4) * 100
print(pct)`,
    explanation: '3 // 4 evaluates to 0, whereas 3 / 4 evaluates to 0.75.',
  },
  {
    id: 'dbg-med-045',
    title: 'is vs == for Value Comparison',
    difficulty: 'Medium',
    category: 'LogicError',
    mode: 'Fix the code',
    description: 'Using is to compare computed strings or large integers checks identity instead of equality.',
    buggyCode: `a = "".join(["py", "thon"])
b = "python"
print(a is b)`,
    expectedOutput: 'True',
    hint: 'Use == to compare values; reserve is for None or singleton identity checks.',
    solution: `a = "".join(["py", "thon"])
b = "python"
print(a == b)`,
    explanation: 'is checks whether two variables point to the exact same object in memory; == compares their values.',
  },
  {
    id: 'dbg-med-046',
    title: 'Shadowing Built-in sum Variable',
    difficulty: 'Medium',
    category: 'TypeError',
    mode: 'Understand the traceback',
    description: 'Naming a variable sum shadows the built-in sum() function on later calls.',
    buggyCode: `sum = 10
nums = [1, 2, 3]
print(sum(nums))`,
    expectedOutput: '6',
    hint: 'Rename the variable sum to total so built-in sum() remains callable.',
    solution: `total = 10
nums = [1, 2, 3]
print(sum(nums))`,
    explanation: 'Assigning to sum binds it to an int in the current scope, causing TypeError: int object is not callable.',
  },
  {
    id: 'dbg-med-047',
    title: 'Datetime Strptime Format Mismatch',
    difficulty: 'Medium',
    category: 'ValueError',
    mode: 'Fix the code',
    description: 'Parsing an ISO date with %d/%m/%Y raises ValueError.',
    buggyCode: `from datetime import datetime

dt = datetime.strptime("2026-05-14", "%d/%m/%Y")
print(dt.year)`,
    expectedOutput: '2026',
    hint: 'Match the format string "%Y-%m-%d" to the input date.',
    solution: `from datetime import datetime

dt = datetime.strptime("2026-05-14", "%Y-%m-%d")
print(dt.year)`,
    explanation: 'strptime requires the format pattern to match the separators and order of the input string.',
  },
  {
    id: 'dbg-med-048',
    title: 'Dict Get vs Direct Indexing on Pop',
    difficulty: 'Medium',
    category: 'KeyError',
    mode: 'Fix the code',
    description: 'Calling dict.pop("missing") without a default raises KeyError.',
    buggyCode: `cache = {"a": 1}
val = cache.pop("b")
print(val)`,
    expectedOutput: '0',
    hint: 'Pass a default value as the second argument to .pop(): cache.pop("b", 0).',
    solution: `cache = {"a": 1}
val = cache.pop("b", 0)
print(val)`,
    explanation: 'dict.pop(key) raises KeyError if key is absent unless a fallback default is provided.',
  },
  {
    id: 'dbg-med-049',
    title: 'Enumerate Unpacking Order',
    difficulty: 'Medium',
    category: 'TypeError',
    mode: 'Fix the code',
    description: 'Swapping (val, idx) in enumerate causes TypeError when formatting or indexing.',
    buggyCode: `words = ["alpha", "beta"]
for word, idx in enumerate(words):
    print(idx + 1, word.upper())`,
    expectedOutput: `1 ALPHA\n2 BETA`,
    hint: 'enumerate yields (index, value), not (value, index).',
    solution: `words = ["alpha", "beta"]
for idx, word in enumerate(words):
    print(idx + 1, word.upper())`,
    explanation: 'enumerate() yields (index, element) pairs; unpacking them backwards assigns the int index to word.',
  },
  {
    id: 'dbg-med-050',
    title: 'Missing Import for Math Ceil',
    difficulty: 'Medium',
    category: 'NameError',
    mode: 'Fix the code',
    description: 'Calling math.ceil without importing math raises NameError.',
    buggyCode: `pages = math.ceil(11 / 5)
print(pages)`,
    expectedOutput: '3',
    hint: 'Add import math at the top of the snippet.',
    solution: `import math

pages = math.ceil(11 / 5)
print(pages)`,
    explanation: 'Modules from the standard library must be imported before referencing their attributes.',
  },
  {
    id: 'dbg-med-051',
    title: 'Wrong Exception Tuple Syntax in Except',
    difficulty: 'Medium',
    category: 'SyntaxError',
    mode: 'Find the error',
    description: 'Catching multiple exceptions without parentheses in Python 3 is a SyntaxError.',
    buggyCode: `try:
    x = int("abc")
except ValueError, TypeError:
    print("bad input")`,
    expectedOutput: 'bad input',
    hint: 'Wrap multiple exception types in parentheses: except (ValueError, TypeError):',
    solution: `try:
    x = int("abc")
except (ValueError, TypeError):
    print("bad input")`,
    explanation: 'Python 3 requires parentheses around multiple exception classes in an except clause.',
  },
  {
    id: 'dbg-med-052',
    title: 'ZeroDivisionError in Harmonic Mean',
    difficulty: 'Medium',
    category: 'ZeroDivisionError',
    mode: 'Fix the code',
    description: 'Computing reciprocals 1 / x crashes if any element is 0.',
    buggyCode: `def safe_reciprocals(nums):
    return [1 / x for x in nums]

print(safe_reciprocals([2, 0, 4]))`,
    expectedOutput: '[0.5, 0, 0.25]',
    hint: 'Use a conditional expression: (1 / x if x != 0 else 0).',
    solution: `def safe_reciprocals(nums):
    return [1 / x if x != 0 else 0 for x in nums]

print(safe_reciprocals([2, 0, 4]))`,
    explanation: 'Guarding against x == 0 prevents ZeroDivisionError while preserving output alignment.',
  },
];
