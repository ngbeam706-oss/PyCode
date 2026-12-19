import { LEVEL8_EXTRA } from './level8_extra.js';

export const LESSONS = [
  {
    id: 'py-searching-022',
    title: 'Linear & Binary Search',
    topic: 'Searching',
    estimatedMinutes: 15,
    description: 'Compare O(n) linear search with O(log n) binary search on sorted arrays.',
    objectives: ['Implement binary search iteratively', 'Understand sorted precondition'],
    concept: `### 1. Mental Model: Halving the Search Space Each Step
**Linear search** checks elements one by one in **O(n)** time. **Binary search** requires a **sorted** list and eliminates half of the remaining candidates on every comparison—running in **O(log n)** time.

### 2. Step-by-Step Mechanics
- **Pointers:** Start \`left = 0\`, \`right = len(nums) - 1\`.
- **Midpoint:** \`mid = (left + right) // 2\`.
- **Branching:**
  - If \`nums[mid] == target\`: found! Return \`mid\`.
  - If \`nums[mid] < target\`: target must be to the right -> \`left = mid + 1\`.
  - Else: target must be to the left -> \`right = mid - 1\`.

### 3. Execution Trace Walkthrough
Searching \`13\` in \`[2, 5, 8, 13, 21]\`:
1. \`l=0, r=4, m=2\` -> \`nums[2]=8 < 13\` -> \`l = 3\`.
2. \`l=3, r=4, m=3\` -> \`nums[3]=13 == 13\` -> returns \`3\` in just 2 steps!

### 4. Best Practices & Pitfalls
- **Precondition:** Never run binary search on an unsorted list.`,
    syntax: `\`\`\`python
mid = (left + right) // 2
\`\`\``,
    realWorldExample: 'Searching sorted indexes, timestamps, and dictionary lookups.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Finding Target in Sorted Timestamps',
        scenario: 'Locating an exact log timestamp index in O(log n).',
        code: `def bsearch(arr, t):\n    l, r = 0, len(arr) - 1\n    while l <= r:\n        m = (l + r) // 2\n        if arr[m] == t: return m\n        if arr[m] < t: l = m + 1\n        else: r = m - 1\n    return -1\nprint("Found at:", bsearch([100, 200, 350, 500], 350))`,
        output: 'Found at: 2',
      },
      {
        title: 'Real-Time Example 2: First Version That Broke (First Bad)',
        scenario: 'Using lower-bound binary search to find the earliest failing release.',
        code: `releases = [True, True, False, False, False]  # False = broken\nl, r = 0, len(releases) - 1\nwhile l < r:\n    m = (l + r) // 2\n    if not releases[m]: r = m\n    else: l = m + 1\nprint("First broken index:", l)`,
        output: 'First broken index: 2',
      },
    ],
    runnableCode: `def binary_search(nums, target):\n    left, right = 0, len(nums) - 1\n    while left <= right:\n        mid = (left + right) // 2\n        if nums[mid] == target:\n            return mid\n        elif nums[mid] < target:\n            left = mid + 1\n        else:\n            right = mid - 1\n    return -1\n\nprint("Index of 13:", binary_search([2, 5, 8, 13, 21], 13))\n`,
    expectedOutput: 'Index of 13: 3',
    commonMistakes: ['Using binary search on an unsorted list produces wrong results.'],
    exercise: {
      prompt: 'Test binary_search with a missing target (e.g. 9) and print the result.',
      starterCode: 'def binary_search(nums, target):\n    left, right = 0, len(nums) - 1\n    while left <= right:\n        mid = (left + right) // 2\n        if nums[mid] == target: return mid\n        if nums[mid] < target: left = mid + 1\n        else: right = mid - 1\n    return -1\n\nprint(binary_search([2, 5, 8, 13], 9))\n',
      hint: 'Missing target returns -1.',
    },
    relatedLessonIds: ['py-sorting-023'],
  },
  {
    id: 'py-sorting-023',
    title: 'Sorting Algorithms in Python',
    topic: 'Sorting',
    estimatedMinutes: 16,
    description: 'Understand Merge Sort and Python’s built-in Timsort (sorted / .sort).',
    objectives: ['Sort with custom key functions', 'Implement Merge Sort'],
    concept: `### 1. Mental Model: Timsort & Custom Key Ranking
Python’s built-in \`sorted()\` and \`.sort()\` run **Timsort**, an adaptive O(n log n) algorithm that exploits already-sorted runs in real-world data and guarantees **stability** (equal keys keep their original order).

### 2. Step-by-Step Mechanics
- **\`sorted(items, key=..., reverse=False)\`:** Returns a new list, leaving the original untouched.
- **\`items.sort()\`:** Sorts in place and returns \`None\`.
- **Tuple keys:** Return \`(-score, name)\` from \`key=\` to sort primary descending, secondary ascending.

### 3. Execution Trace Walkthrough
\`sorted([("Ada", 95), ("Bob", 82), ("Cara", 99)], key=lambda s: s[1], reverse=True)\`:
1. Extracts keys \`95, 82, 99\`.
2. Sorts descending -> \`[("Cara", 99), ("Ada", 95), ("Bob", 82)]\`.

### 4. Best Practices & Pitfalls
- **Never write \`items = items.sort()\`**—\`.sort()\` returns \`None\`.`,
    syntax: `\`\`\`python
sorted(items, key=lambda x: x[1])
\`\`\``,
    realWorldExample: 'Ranking leaderboard entries or sorting records by date.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Sorting Releases by Semantic Tuple',
        scenario: 'Sorting version strings like "1.10.0" vs "1.2.0" numerically.',
        code: `versions = ["1.10.0", "1.2.0", "1.9.1"]\nprint(sorted(versions, key=lambda v: tuple(map(int, v.split(".")))))`,
        output: "['1.2.0', '1.9.1', '1.10.0']",
      },
      {
        title: 'Real-Time Example 2: Stable Secondary Sort',
        scenario: 'Sorting tasks by priority while preserving original tie order.',
        code: `tasks = [("A", 2), ("B", 1), ("C", 2)]\nprint(sorted(tasks, key=lambda t: t[1]))`,
        output: "[('B', 1), ('A', 2), ('C', 2)]",
      },
    ],
    runnableCode: `students = [("Ada", 95), ("Bob", 82), ("Cara", 99)]\nby_score = sorted(students, key=lambda s: s[1], reverse=True)\nprint(by_score)\n`,
    expectedOutput: "[('Cara', 99), ('Ada', 95), ('Bob', 82)]",
    commonMistakes: ['list.sort() mutates in place and returns None, whereas sorted(list) returns a new list.'],
    exercise: {
      prompt: 'Sort ["pear", "fig", "banana"] by string length.',
      starterCode: 'words = ["pear", "fig", "banana"]\nprint(sorted(words, key=len))\n',
      hint: 'Pass key=len to sorted().',
    },
    relatedLessonIds: ['py-dp-024'],
  },
  {
    id: 'py-dp-024',
    title: 'Dynamic Programming Basics',
    topic: 'Dynamic Programming',
    estimatedMinutes: 20,
    description: 'Optimize overlapping subproblems using memoization and bottom-up tabulation.',
    objectives: ['Recognize overlapping subproblems', 'Solve Climbing Stairs in O(n) time'],
    concept: `### 1. Mental Model: Remembering Past Work Instead of Repeating It
Naive recursion often solves the exact same subproblem millions of times. **Dynamic Programming (DP)** stores each subproblem’s answer once (via top-down memoization or bottom-up tabulation), turning exponential O(2ⁿ) time into polynomial O(n).

### 2. Step-by-Step Mechanics
- **State definition:** What does \`dp[i]\` represent? (e.g., ways to reach step \`i\`).
- **Transition:** \`dp[i] = dp[i - 1] + dp[i - 2]\`.
- **Space compression:** When \`dp[i]\` only depends on the last 2 states, keep two variables \`a, b\` in **O(1)** space!

### 3. Execution Trace Walkthrough
\`climb_stairs(5)\`:
1. Base: \`a=1 (step 1), b=2 (step 2)\`.
2. Step 3: \`a, b = 2, 3\`. Step 4: \`a, b = 3, 5\`. Step 5: \`a, b = 5, 8\`.
3. Returns \`8\`.

### 4. Best Practices & Pitfalls
- **Always define base cases first** (\`n = 0, 1, 2\`) before writing the transition loop.`,
    syntax: `\`\`\`python
dp = [0] * (n + 1)
\`\`\``,
    realWorldExample: 'Route optimization, resource allocation, and edit distance.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Minimum Cost Stairs',
        scenario: 'Choosing cheapest 1-step or 2-step jumps across a cost array.',
        code: `cost = [10, 15, 20]\na, b = cost[0], cost[1]\nfor c in cost[2:]:\n    a, b = b, c + min(a, b)\nprint("Min cost to top:", min(a, b))`,
        output: 'Min cost to top: 15',
      },
      {
        title: 'Real-Time Example 2: Coin Change Ways',
        scenario: 'Counting ways to make amount 5 with coins [1, 2, 5].',
        code: `dp = [1, 0, 0, 0, 0, 0]\nfor coin in [1, 2, 5]:\n    for x in range(coin, 6):\n        dp[x] += dp[x - coin]\nprint("Ways to make 5:", dp[5])`,
        output: 'Ways to make 5: 4',
      },
    ],
    runnableCode: `def climb_stairs(n):\n    if n <= 2:\n        return n\n    a, b = 1, 2\n    for _ in range(3, n + 1):\n        a, b = b, a + b\n    return b\n\nprint("Ways for 5 stairs:", climb_stairs(5))\n`,
    expectedOutput: 'Ways for 5 stairs: 8',
    commonMistakes: ['Forgetting base cases for n = 0, 1, or 2.'],
    exercise: {
      prompt: 'Compute climb_stairs(6) and print the result.',
      starterCode: 'def climb_stairs(n):\n    if n <= 2: return n\n    a, b = 1, 2\n    for _ in range(3, n + 1):\n        a, b = b, a + b\n    return b\n\nprint(climb_stairs(6))\n',
      hint: 'Call climb_stairs(6).',
    },
    relatedLessonIds: ['py-trees-bfs-033'],
  },
  {
    id: 'py-trees-bfs-033',
    title: 'Trees & Breadth-First Traversal',
    topic: 'Trees & Graphs',
    estimatedMinutes: 18,
    description: 'Traverse hierarchical trees and graphs level-by-level using collections.deque.',
    objectives: [
      'Represent a binary tree or org chart in Python',
      'Perform level-order (BFS) traversal with a queue',
    ],
    concept: `### 1. Mental Model: Ripple-Out Exploration Level by Level
**Breadth-First Search (BFS)** explores a tree or graph like ripples on a pond—visiting every node at distance 1 before distance 2, using a FIFO \`collections.deque\`.

### 2. Step-by-Step Mechanics
- **Level grouping:** At the start of each \`while q:\` iteration, \`size = len(q)\` equals the exact number of nodes in the current level.
- **O(1) queue:** Always use \`q.popleft()\` (never \`list.pop(0)\`).
- **Graphs:** Maintain a \`visited\` set when edges can form cycles.

### 3. Execution Trace Walkthrough
1. Queue starts with \`["CEO"]\` (\`size = 1\`) -> Level 0: \`['CEO']\`, enqueues \`VP Eng\`, \`VP Product\`.
2. Next \`size = 2\` -> Level 1: \`['VP Eng', 'VP Product']\`, enqueues their reports.
3. Level 2: \`['Backend Lead', 'Frontend Lead', 'PM']\`.

### 4. Best Practices & Pitfalls
- **Mark nodes visited when enqueueing** (not when popping) in graphs to prevent duplicate queue entries.`,
    syntax: `\`\`\`python
from collections import deque
q = deque([root])
while q:
    node = q.popleft()
\`\`\``,
    realWorldExample: 'Printing an organization hierarchy, finding shortest social connections, or crawling web pages by depth.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Shortest Social Connection Hops',
        scenario: 'Finding degrees of separation between two users via BFS.',
        code: `from collections import deque\nfriends = {"Ada": ["Bob"], "Bob": ["Cara"], "Cara": []}\nq = deque([("Ada", 0)]); seen = {"Ada"}\nwhile q:\n    u, d = q.popleft()\n    if u == "Cara": print("Hops to Cara:", d); break\n    for v in friends[u]:\n        if v not in seen: seen.add(v); q.append((v, d + 1))`,
        output: 'Hops to Cara: 2',
      },
      {
        title: 'Real-Time Example 2: Binary Tree Max Depth via BFS',
        scenario: 'Counting levels in a nested binary tree dict.',
        code: `from collections import deque\ntree = {"v": 1, "l": {"v": 2}, "r": {"v": 3, "l": {"v": 4}}}\nq = deque([tree]); depth = 0\nwhile q:\n    depth += 1\n    for _ in range(len(q)):\n        n = q.popleft()\n        if n.get("l"): q.append(n["l"])\n        if n.get("r"): q.append(n["r"])\nprint("Max depth:", depth)`,
        output: 'Max depth: 3',
      },
    ],
    runnableCode: `# Real-time example: Level-Order Org Chart Traversal\nfrom collections import deque\n\norg_tree = {\n    "CEO": ["VP Eng", "VP Product"],\n    "VP Eng": ["Backend Lead", "Frontend Lead"],\n    "VP Product": ["PM"],\n    "Backend Lead": [],\n    "Frontend Lead": [],\n    "PM": [],\n}\n\ndef bfs_levels(tree, root):\n    q = deque([root])\n    level = 0\n    while q:\n        size = len(q)\n        current_level = []\n        for _ in range(size):\n            node = q.popleft()\n            current_level.append(node)\n            q.extend(tree.get(node, []))\n        print(f"Level {level}: {current_level}")\n        level += 1\n\nbfs_levels(org_tree, "CEO")\n`,
    expectedOutput: "Level 0: ['CEO']\nLevel 1: ['VP Eng', 'VP Product']\nLevel 2: ['Backend Lead', 'Frontend Lead', 'PM']",
    commonMistakes: [
      'Using list.pop(0) instead of deque.popleft()—list.pop(0) is O(n) while deque.popleft() is O(1).',
    ],
    exercise: {
      prompt: 'Run bfs_levels starting from "VP Eng" and observe the subtree levels.',
      starterCode: 'from collections import deque\norg = {"VP Eng": ["Backend", "Frontend"], "Backend": [], "Frontend": []}\nq = deque(["VP Eng"])\norder = []\nwhile q:\n    n = q.popleft()\n    order.append(n)\n    q.extend(org[n])\nprint(order)\n',
      hint: 'Pop from left of deque and extend with children.',
    },
    relatedLessonIds: ['py-heapq-050'],
  },
  ...LEVEL8_EXTRA,
];
