export const LEVEL8_EXTRA = [
  {
    id: 'py-heapq-050',
    title: 'Priority Queues & Top-K with heapq',
    topic: 'Heaps',
    estimatedMinutes: 16,
    description: 'Schedule urgent tasks and find Top-K items in O(n log k) time using min-heaps.',
    objectives: [
      'Push and pop items with heapq.heappush and heappop',
      'Find largest/smallest K items with nlargest / nsmallest',
    ],
    concept: `### 1. Mental Model: Always Keeping the Highest-Priority Item at the Top
A **min-heap** (\`heapq\`) is a binary tree stored inside a flat Python list where the smallest element always sits at index \`0\`. Pushing or popping takes **O(log n)**, and peeking \`heap[0]\` is **O(1)**.

### 2. Step-by-Step Mechanics
- **Tuple priorities:** Push \`(priority, item)\` so lower priority numbers pop first.
- **Max-heap simulation:** Negate numeric scores (\`-score\`) when you need largest-first order.
- **\`heapq.nlargest(k, items)\`:** Finds Top-K in O(n log k) without sorting the entire list.

### 3. Execution Trace Walkthrough
1. Push \`(3, "Update docs")\`, \`(1, "Database down")\`, \`(2, "Checkout slow")\`.
2. \`heappop\` returns \`(1, "Database down")\`, then \`(2, "Checkout slow")\`, then \`(3, "Update docs")\`.

### 4. Best Practices & Pitfalls
- **Tie-breaker in tuples:** If two items can share the same priority and items aren’t comparable (like dicts), store \`(priority, counter, item)\`.`,
    syntax: `\`\`\`python
import heapq
heapq.heappush(pq, (priority, task))
\`\`\``,
    realWorldExample: 'Job schedulers, Dijkstra’s shortest path, and Top-K trending products.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Max-Heap Leaderboard Top 2',
        scenario: 'Using negated scores for max-heap pop order.',
        code: `import heapq\npq = [(-95, "Ada"), (-88, "Bob"), (-99, "Cara")]\nheapq.heapify(pq)\nprint("1st:", heapq.heappop(pq)[1], "| 2nd:", heapq.heappop(pq)[1])`,
        output: '1st: Cara | 2nd: Ada',
      },
      {
        title: 'Real-Time Example 2: Merging Sorted Log Streams',
        scenario: 'Using heapq.merge() to combine sorted timestamp streams lazily.',
        code: `import heapq\ns1, s2 = [1, 4, 8], [2, 3, 9]\nprint(list(heapq.merge(s1, s2)))`,
        output: '[1, 2, 3, 4, 8, 9]',
      },
    ],
    runnableCode: `# Real-time example: Support Ticket Priority Queue\nimport heapq\n\ntickets = []\nheapq.heappush(tickets, (3, "Update docs"))\nheapq.heappush(tickets, (1, "Database down"))\nheapq.heappush(tickets, (2, "Checkout slow"))\n\nwhile tickets:\n    prio, title = heapq.heappop(tickets)\n    print(f"P{prio}: {title}")\n`,
    expectedOutput: 'P1: Database down\nP2: Checkout slow\nP3: Update docs',
    commonMistakes: ['heapq only provides a min-heap; negate numeric priorities (-val) to simulate a max-heap.'],
    exercise: {
      prompt: 'Use heapq.nlargest(3, [4, 19, 2, 45, 8, 27]) to print the top 3 numbers.',
      starterCode: 'import heapq\nprint(heapq.nlargest(3, [4, 19, 2, 45, 8, 27]))\n',
      hint: 'Call heapq.nlargest(3, nums).',
    },
    relatedLessonIds: ['py-sliding-window-051'],
  },
  {
    id: 'py-sliding-window-051',
    title: 'Two Pointers & Sliding Window Pattern',
    topic: 'Patterns',
    estimatedMinutes: 18,
    description: 'Reduce O(n²) nested loops to O(n) single-pass solutions with two pointers.',
    objectives: [
      'Solve fixed and variable sliding-window problems',
      'Apply converging left/right pointers on sorted arrays',
    ],
    concept: `### 1. Mental Model: Reusing Work Instead of Re-Scanning From Scratch
Brute-force subarray checks recompute overlapping sums in **O(n²)** time. **Sliding Window** and **Two Pointers** maintain a running window state, updating in **O(1)** per step for **O(n)** total time.

### 2. Step-by-Step Mechanics
- **Fixed window (size \`k\`):** \`window_sum += nums[i] - nums[i - k]\`.
- **Variable window:** Expand \`right\` to include new items; shrink \`left\` while a constraint is violated.
- **Converging pointers:** Start \`l = 0, r = n - 1\` on sorted arrays and move inward based on comparison.

### 3. Execution Trace Walkthrough
Traffic \`[12, 25, 18, 40, 55]\`, \`k = 3\`:
1. Initial window \`[12, 25, 18]\` = \`55\`.
2. Slide to \`i=3\`: \`55 + 40 - 12 = 83\`.
3. Slide to \`i=4\`: \`83 + 55 - 25 = 113\` -> \`best = 113\`.

### 4. Best Practices & Pitfalls
- **Check \`len(nums) < k\`** before slicing the initial window.`,
    syntax: `\`\`\`python
window_sum += nums[right] - nums[right - k]
\`\`\``,
    realWorldExample: 'Computing rolling 7-day moving averages or finding peak traffic windows.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Rolling 3-Day Average Temperature',
        scenario: 'Computing moving averages in O(n) time.',
        code: `temps = [20, 22, 24, 26, 21]\nk = 3; s = sum(temps[:k]); avgs = [round(s/k, 1)]\nfor i in range(k, len(temps)):\n    s += temps[i] - temps[i - k]; avgs.append(round(s/k, 1))\nprint("Moving avgs:", avgs)`,
        output: 'Moving avgs: [22.0, 24.0, 23.7]',
      },
      {
        title: 'Real-Time Example 2: Sorted Pair Sum with Two Pointers',
        scenario: 'Finding if two sorted prices sum to a gift card budget.',
        code: `prices = [5, 12, 18, 25, 40]; target = 30\nl, r = 0, len(prices) - 1\nwhile l < r:\n    s = prices[l] + prices[r]\n    if s == target: print("Pair:", prices[l], prices[r]); break\n    if s < target: l += 1\n    else: r -= 1`,
        output: 'Pair: 12 18',
      },
    ],
    runnableCode: `# Real-time example: Peak 3-Minute Traffic Window\nrequests_per_min = [12, 25, 18, 40, 55, 22, 15]\nk = 3\nwindow_sum = sum(requests_per_min[:k])\nbest = window_sum\n\nfor i in range(k, len(requests_per_min)):\n    window_sum += requests_per_min[i] - requests_per_min[i - k]\n    best = max(best, window_sum)\n\nprint(f"Max {k}-min traffic:", best)\n`,
    expectedOutput: 'Max 3-min traffic: 117',
    commonMistakes: ['Forgetting to check len(nums) < k before slicing the initial window.'],
    exercise: {
      prompt: 'Find the maximum sum of any 2 consecutive elements in [3, 8, 2, 9, 4].',
      starterCode: 'nums = [3, 8, 2, 9, 4]\nk = 2\nw = sum(nums[:k])\nbest = w\nfor i in range(k, len(nums)):\n    w += nums[i] - nums[i - k]\n    best = max(best, w)\nprint(best)\n',
      hint: 'Slide window of size k=2.',
    },
    relatedLessonIds: ['py-graph-dfs-052'],
  },
  {
    id: 'py-graph-dfs-052',
    title: 'Graph DFS & Cycle Detection',
    topic: 'Graphs',
    estimatedMinutes: 18,
    description: 'Explore connected components and detect dependency cycles using Depth-First Search.',
    objectives: [
      'Traverse graphs recursively with a visited set',
      'Detect cycles in directed dependency graphs',
    ],
    concept: `### 1. Mental Model: Exploring Deeply & Detecting Directed Cycles
**Depth-First Search (DFS)** explores each branch as far as possible before backtracking. On directed graphs, tracking **3 states** (\`0=unvisited\`, \`1=visiting\`, \`2=done\`) distinguishes a true cycle from a harmless shared dependency.

### 2. Step-by-Step Mechanics
- **Cycle rule:** If DFS encounters a neighbor with state \`1\` (**visiting**—still on the active call stack), a cycle exists!
- **Memoized safe rule:** If state is \`2\` (**done**), skip immediately in O(1).
- **Complexity:** **O(V + E)** time and space.

### 3. Execution Trace Walkthrough
Tracing \`app -> auth -> db -> auth\`:
1. \`app\` (state=1) -> \`auth\` (state=1) -> \`db\` (state=1).
2. \`db\` sees neighbor \`auth\` with \`state == 1\` -> returns \`True\` (circular dependency!).

### 4. Best Practices & Pitfalls
- **A single \`visited\` set is NOT enough** for directed cycle detection—always use 3 states.`,
    syntax: `\`\`\`python
def dfs(node):
    visited.add(node)
    for nxt in graph[node]: ...
\`\`\``,
    realWorldExample: 'Detecting circular package dependencies or infinite spreadsheet formula references.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Spreadsheet Formula Cycle Check',
        scenario: 'Detecting if cell A1 references B1 which references A1.',
        code: `cells = {"A1": ["B1"], "B1": ["A1"], "C1": []}\nvisiting, done = set(), set()\ndef cyc(u):\n    if u in visiting: return True\n    if u in done: return False\n    visiting.add(u)\n    if any(cyc(v) for v in cells[u]): return True\n    visiting.remove(u); done.add(u); return False\nprint("Formula cycle?", any(cyc(k) for k in cells))`,
        output: 'Formula cycle? True',
      },
      {
        title: 'Real-Time Example 2: Reachable Microservices',
        scenario: 'Finding all downstream services reachable from api-gateway.',
        code: `g = {"gw": ["auth", "orders"], "auth": ["db"], "orders": ["db"], "db": []}\nseen = set()\ndef dfs(u):\n    seen.add(u)\n    for v in g[u]:\n        if v not in seen: dfs(v)\ndfs("gw"); print("Reachable:", sorted(seen))`,
        output: "Reachable: ['auth', 'db', 'gw', 'orders']",
      },
    ],
    runnableCode: `# Real-time example: Package Dependency Cycle Check\ndeps = {\n    "app": ["auth", "ui"],\n    "auth": ["db"],\n    "ui": [],\n    "db": ["auth"],  # circular dependency!\n}\n\nstate = {}  # 1=visiting, 2=done\ndef has_cycle(node):\n    if state.get(node) == 1: return True\n    if state.get(node) == 2: return False\n    state[node] = 1\n    for nxt in deps.get(node, []):\n        if has_cycle(nxt): return True\n    state[node] = 2\n    return False\n\nprint("Circular dependency found?", any(has_cycle(k) for k in deps))\n`,
    expectedOutput: 'Circular dependency found? True',
    commonMistakes: ['Using a single visited set on a directed graph can confuse shared diamonds with cycles.'],
    exercise: {
      prompt: 'Count reachable nodes from "A" in {"A": ["B", "C"], "B": ["D"], "C": [], "D": []}.',
      starterCode: 'g = {"A": ["B", "C"], "B": ["D"], "C": [], "D": []}\nseen = set()\ndef dfs(u):\n    seen.add(u)\n    for v in g[u]:\n        if v not in seen: dfs(v)\ndfs("A")\nprint(len(seen))\n',
      hint: 'Run DFS from "A" and print len(seen).',
    },
    relatedLessonIds: ['py-bisect-095'],
  },
  {
    id: 'py-bisect-095',
    title: 'Binary Search Shortcuts with bisect',
    topic: 'Searching',
    estimatedMinutes: 13,
    description: 'Insert into sorted lists and find grade/tier boundaries in O(log n) with Python’s bisect.',
    objectives: ['Use bisect_left and bisect_right', 'Map numeric scores to grade buckets cleanly'],
    concept: `### 1. Mental Model: Battle-Tested Binary Search in C
Instead of rewriting \`l, r, mid\` binary search loops by hand, Python’s \`bisect\` module gives you C-speed lower/upper bound searches with zero off-by-one risk.

### 2. Step-by-Step Mechanics
- **\`bisect_left(arr, x)\`:** Leftmost index where \`x\` can be inserted while keeping \`arr\` sorted (first \`>= x\`).
- **\`bisect_right(arr, x)\`:** Rightmost insertion index (first \`> x\`).
- **Range count:** \`bisect_right(arr, hi) - bisect_left(arr, lo)\` counts items in \`[lo, hi]\` in O(log n).

### 3. Execution Trace Walkthrough
With \`breakpoints = [60, 70, 80, 90]\` and \`grades = "FDCBA"\`:
1. \`score = 72\` -> \`bisect_right(breakpoints, 72)\` returns \`2\`.
2. \`grades[2]\` -> \`"C"\`.

### 4. Best Practices & Pitfalls
- **Input must be sorted**—\`bisect\` does not check or sort for you.`,
    syntax: `\`\`\`python
import bisect
idx = bisect.bisect_left(sorted_arr, target)
\`\`\``,
    realWorldExample: 'Mapping numeric scores to letter grades or finding time-series log entries by timestamp.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Counting Elements in [low, high]',
        scenario: 'Using bisect_right - bisect_left on sorted timestamps.',
        code: `import bisect\nts = [10, 20, 20, 35, 50, 80]\nprint("Count in [20..50]:", bisect.bisect_right(ts, 50) - bisect.bisect_left(ts, 20))`,
        output: 'Count in [20..50]: 4',
      },
      {
        title: 'Real-Time Example 2: Keeping a Small List Sorted with insort',
        scenario: 'Inserting a new score into a sorted list.',
        code: `import bisect\nscores = [10, 30, 50]\nbisect.insort(scores, 25)\nprint(scores)`,
        output: '[10, 25, 30, 50]',
      },
    ],
    runnableCode: `import bisect\n\nbreakpoints = [60, 70, 80, 90]\ngrades = "FDCBA"\ndef get_grade(score):\n    return grades[bisect.bisect_right(breakpoints, score)]\n\nfor s in [55, 72, 89, 95]:\n    print(f"Score {s} -> Grade {get_grade(s)}")\n`,
    expectedOutput: 'Score 55 -> Grade F\nScore 72 -> Grade C\nScore 89 -> Grade B\nScore 95 -> Grade A',
    commonMistakes: ['Calling bisect on an unsorted list returns meaningless indices.'],
    exercise: { prompt: 'Use bisect.bisect_left([10, 20, 30, 40], 25) to find the insertion index.', starterCode: 'import bisect\nprint(bisect.bisect_left([10, 20, 30, 40], 25))\n', hint: 'bisect_left returns 2.' },
    relatedLessonIds: ['py-prefix-sum-096'],
  },
  {
    id: 'py-prefix-sum-096',
    title: 'Prefix Sums & Range Queries in O(1)',
    topic: 'Patterns',
    estimatedMinutes: 14,
    description: 'Precompute cumulative sums so any subarray sum query [L..R] answers in constant O(1) time.',
    objectives: ['Build a prefix sum array of length n + 1', 'Answer range sum queries with prefix[r+1] - prefix[l]'],
    concept: `### 1. Mental Model: Precomputing Running Totals for Instant Queries
If you need to compute many subarray sums \`sum(nums[l:r+1])\`, slicing takes O(n) per query. A **prefix sum** array precomputes cumulative sums once in O(n) so every query answers in **O(1)**.

### 2. Step-by-Step Mechanics
- **Build:** \`prefix = [0]\`, then \`prefix.append(prefix[-1] + x)\` for each \`x\`.
- **Query \`[l..r]\` inclusive:** \`prefix[r + 1] - prefix[l]\`.
- **Leading zero:** \`prefix[0] = 0\` makes \`l = 0\` work without an \`if l == 0\` branch.

### 3. Execution Trace Walkthrough
\`daily_sales = [100, 250, 150, 300, 200]\`:
1. \`prefix = [0, 100, 350, 500, 800, 1000]\`.
2. \`range_sum(1, 3)\` = \`prefix[4] - prefix[1]\` = \`800 - 100 = 700\`.

### 4. Best Practices & Pitfalls
- **Pair with a hash map** of seen prefix sums to count subarrays equaling \`k\` in O(n).`,
    syntax: `\`\`\`python
prefix = [0]
for x in nums: prefix.append(prefix[-1] + x)
\`\`\``,
    realWorldExample: 'Answering thousands of date-range revenue queries instantaneously.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Multi-Range Revenue Dashboard',
        scenario: 'Answering Q1 and H1 revenue queries in O(1) each.',
        code: `rev = [10, 20, 15, 30, 25, 40]\np = [0]\nfor x in rev: p.append(p[-1] + x)\nprint("Q1 (0..2):", p[3] - p[0], "| Q2 (3..5):", p[6] - p[3])`,
        output: 'Q1 (0..2): 45 | Q2 (3..5): 95',
      },
      {
        title: 'Real-Time Example 2: Equilibrium / Pivot Check',
        scenario: 'Comparing left sum vs right sum in O(1) per index.',
        code: `nums = [1, 7, 3, 6, 5, 6]\ntot, left = sum(nums), 0\nfor i, x in enumerate(nums):\n    if left == tot - left - x: print("Pivot index:", i); break\n    left += x`,
        output: 'Pivot index: 3',
      },
    ],
    runnableCode: `daily_sales = [100, 250, 150, 300, 200]\nprefix = [0]\nfor s in daily_sales:\n    prefix.append(prefix[-1] + s)\n\ndef range_sum(l, r):\n    return prefix[r + 1] - prefix[l]\n\nprint("Days 1..3 sales:", range_sum(1, 3))\nprint("Days 0..4 sales:", range_sum(0, 4))\n`,
    expectedOutput: 'Days 1..3 sales: 700\nDays 0..4 sales: 1000',
    commonMistakes: ['Forgetting the leading 0 in prefix causes off-by-one bugs when l == 0.'],
    exercise: { prompt: 'Compute the sum of indices 2..4 of [3, 1, 4, 1, 5] using prefix sums.', starterCode: 'nums = [3, 1, 4, 1, 5]\np = [0]\nfor x in nums: p.append(p[-1] + x)\nprint(p[5] - p[2])\n', hint: 'p[r+1] - p[l]' },
    relatedLessonIds: ['py-monotonic-stack-097'],
  },
  {
    id: 'py-monotonic-stack-097',
    title: 'Monotonic Stack Pattern',
    topic: 'Stacks',
    estimatedMinutes: 16,
    description: 'Find the next greater element for every item in an array in linear O(n) time.',
    objectives: ['Maintain a decreasing stack of unresolved indices', 'Understand why amortized time is O(n)'],
    concept: `### 1. Mental Model: Resolving Waiting Elements in One Pass
A **monotonic stack** keeps a list of unresolved indices whose values are strictly decreasing (or increasing). When a larger element arrives, it immediately resolves all smaller elements waiting on top of the stack.

### 2. Step-by-Step Mechanics
- **Push indices, not values:** Lets you write answers directly into \`res[idx]\` and compute index distances (\`i - idx\`).
- **Amortized O(n):** Each element is pushed once and popped at most once across the entire loop.

### 3. Execution Trace Walkthrough
\`next_greater([2, 1, 5])\`:
1. \`i=0 (2)\`: stack \`[0]\`.
2. \`i=1 (1)\`: \`1 < 2\`, push \`1\` -> stack \`[0, 1]\`.
3. \`i=2 (5)\`: \`5 > 1\` -> pop \`1\`, \`res[1]=5\`; \`5 > 2\` -> pop \`0\`, \`res[0]=5\`; push \`2\` -> \`[5, 5, -1]\`.

### 4. Best Practices & Pitfalls
- **Default unresolved entries** to \`-1\` or \`0\` before the loop so remaining stack items need no post-pass.`,
    syntax: `\`\`\`python
while stack and nums[stack[-1]] < val:
    idx = stack.pop()
\`\`\``,
    realWorldExample: 'Stock span analysis, daily warmer temperatures, and histogram area problems.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Days Until Warmer Weather',
        scenario: 'Computing wait days for each day in a forecast.',
        code: `temps = [70, 68, 72, 75]\nres, st = [0]*len(temps), []\nfor i, t in enumerate(temps):\n    while st and temps[st[-1]] < t:\n        j = st.pop(); res[j] = i - j\n    st.append(i)\nprint("Wait days:", res)`,
        output: 'Wait days: [2, 1, 1, 0]',
      },
      {
        title: 'Real-Time Example 2: Next Lower Price',
        scenario: 'Finding the next discounted price to the right.',
        code: `prices = [8, 4, 6, 2, 3]\ndisc = prices[:]; st = []\nfor i, p in enumerate(prices):\n    while st and prices[st[-1]] >= p:\n        disc[st.pop()] -= p\n    st.append(i)\nprint("Final prices:", disc)`,
        output: 'Final prices: [4, 2, 4, 2, 3]',
      },
    ],
    runnableCode: `def next_greater(nums):\n    res = [-1] * len(nums)\n    stack = []\n    for i, val in enumerate(nums):\n        while stack and nums[stack[-1]] < val:\n            res[stack.pop()] = val\n        stack.append(i)\n    return res\n\nprint(next_greater([2, 1, 5, 3, 6]))\n`,
    expectedOutput: '[5, 5, 6, 6, -1]',
    commonMistakes: ['Storing values instead of indices on the stack when you need distances or result positions.'],
    exercise: { prompt: 'Run next_greater([4, 3, 2, 10]) and print the result.', starterCode: 'def next_greater(nums):\n    res, st = [-1]*len(nums), []\n    for i, v in enumerate(nums):\n        while st and nums[st[-1]] < v: res[st.pop()] = v\n        st.append(i)\n    return res\nprint(next_greater([4, 3, 2, 10]))\n', hint: 'Call next_greater([4, 3, 2, 10]).' },
    relatedLessonIds: ['py-backtracking-098'],
  },
  {
    id: 'py-backtracking-098',
    title: 'Backtracking Template (Choose, Explore, Unchoose)',
    topic: 'Backtracking',
    estimatedMinutes: 18,
    description: 'Solve permutation, combination, and constraint-satisfaction puzzles systematically.',
    objectives: ['Apply choose -> recurse -> unchoose', 'Prune invalid branches early'],
    concept: `### 1. Mental Model: Systematic Trial and Undo
**Backtracking** is DFS over a tree of choices. At each step you **choose** an option, **explore** deeper recursively, and **unchoose** (undo) it on return so the next branch starts clean.

### 2. Step-by-Step Mechanics
- **3-step core:** \`path.append(choice)\` -> \`backtrack(...)\` -> \`path.pop()\`.
- **Snapshot on goal:** Always append \`path[:]\` (a shallow copy), because \`path\` will be popped empty as recursion unwinds.
- **Pruning:** Skip invalid choices before recursing to avoid wasted branches.

### 3. Execution Trace Walkthrough
\`permute([1, 2])\`:
1. Choose \`1\` -> choose \`2\` -> len==2, save \`[1, 2]\` -> pop \`2\` -> pop \`1\`.
2. Choose \`2\` -> choose \`1\` -> len==2, save \`[2, 1]\` -> pop \`1\` -> pop \`2\`.

### 4. Best Practices & Pitfalls
- **Forgetting \`path[:]\`** causes \`res\` to end up as \`[[], []]\`!`,
    syntax: `\`\`\`python
path.append(choice)
backtrack(next_state)
path.pop()
\`\`\``,
    realWorldExample: 'Scheduling shifts, Sudoku solvers, and generating valid parameter combinations.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Generating Feature Flag Combos',
        scenario: 'Listing all subsets of optional feature flags.',
        code: `flags = ["dark", "beta"]\nres = []\ndef bt(i, cur):\n    if i == len(flags): res.append(cur[:]); return\n    bt(i + 1, cur)\n    cur.append(flags[i]); bt(i + 1, cur); cur.pop()\nbt(0, []); print(res)`,
        output: "[[], ['beta'], ['dark'], ['dark', 'beta']]",
      },
      {
        title: 'Real-Time Example 2: Balanced Bracket Generator',
        scenario: 'Pruning invalid closing brackets early.',
        code: `res = []\ndef gen(s, o, c, n):\n    if len(s) == 2*n: res.append(s); return\n    if o < n: gen(s+"(", o+1, c, n)\n    if c < o: gen(s+")", o, c+1, n)\ngen("", 0, 0, 2); print(res)`,
        output: "['(())', '()()']",
      },
    ],
    runnableCode: `def permute(nums):\n    res = []\n    def bt(path, used):\n        if len(path) == len(nums):\n            res.append(path[:])\n            return\n        for i, n in enumerate(nums):\n            if i in used: continue\n            used.add(i); path.append(n)\n            bt(path, used)\n            path.pop(); used.remove(i)\n    bt([], set())\n    return res\n\nprint(permute([1, 2, 3]))\n`,
    expectedOutput: '[[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]',
    commonMistakes: ['Appending path directly instead of path[:] stores references that get emptied later.'],
    exercise: { prompt: 'Print all permutations of ["A", "B"].', starterCode: 'def permute(nums):\n    res = []\n    def bt(p, u):\n        if len(p) == len(nums): res.append(p[:]); return\n        for i, n in enumerate(nums):\n            if i in u: continue\n            u.add(i); p.append(n); bt(p, u); p.pop(); u.remove(i)\n    bt([], set()); return res\nprint(permute(["A", "B"]))\n', hint: 'Call permute(["A", "B"]).' },
    relatedLessonIds: ['py-toposort-099'],
  },
  {
    id: 'py-toposort-099',
    title: 'Topological Sort (Kahn’s Algorithm)',
    topic: 'Graphs',
    estimatedMinutes: 18,
    description: 'Order tasks with prerequisites cleanly using in-degree counts and a queue.',
    objectives: ['Compute in-degrees for a DAG', 'Schedule courses/build steps in valid dependency order'],
    concept: `### 1. Mental Model: Scheduling Tasks With Prerequisites (Kahn’s Algorithm)
Given tasks with dependencies ("must run \`lint\` and \`test\` before \`build\`"), **Topological Sort** produces a valid execution order. Kahn’s algorithm repeatedly runs tasks with **zero remaining prerequisites** (\`indegree == 0\`).

### 2. Step-by-Step Mechanics
- **In-degree table:** Count incoming prerequisite edges for every node.
- **BFS queue:** Enqueue all nodes with \`indegree == 0\`.
- **Relaxation:** Pop \`u\`, append to \`order\`, decrement \`indegree[v]\` for each dependent \`v\`, and enqueue \`v\` if it hits \`0\`.

### 3. Execution Trace Walkthrough
1. \`lint\` and \`test\` have \`indegree == 0\` -> queued first.
2. Popping both drops \`build\`’s indegree \`2 -> 1 -> 0\` -> \`build\` queued.
3. Popping \`build\` drops \`deploy\` to \`0\` -> \`['lint', 'test', 'build', 'deploy']\`.

### 4. Best Practices & Pitfalls
- **Cycle detection:** If \`len(order) < len(nodes)\`, a circular dependency exists.`,
    syntax: `\`\`\`python
q = deque([n for n in nodes if indegree[n] == 0])
\`\`\``,
    realWorldExample: 'Build systems (Webpack/Vite), course prerequisite planners, and ETL DAG schedulers.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Course Prerequisite Check',
        scenario: 'Verifying a 3-course sequence has no cycle.',
        code: `from collections import deque\nindeg = {"CS101": 0, "CS102": 1, "CS201": 1}\nadj = {"CS101": ["CS102"], "CS102": ["CS201"], "CS201": []}\nq = deque(["CS101"]); order = []\nwhile q:\n    u = q.popleft(); order.append(u)\n    for v in adj[u]:\n        indeg[v] -= 1\n        if indeg[v] == 0: q.append(v)\nprint("Valid order:", order)`,
        output: "Valid order: ['CS101', 'CS102', 'CS201']",
      },
      {
        title: 'Real-Time Example 2: Detecting Impossible Circular Build',
        scenario: 'Catching a cycle when ordered count < total tasks.',
        code: `tasks = 2; order = []  # cycle prevents any indegree==0\nprint("Can finish?", len(order) == tasks)`,
        output: 'Can finish? False',
      },
    ],
    runnableCode: `from collections import deque\n\nprereqs = {"build": ["lint", "test"], "deploy": ["build"], "lint": [], "test": []}\nindeg = {k: 0 for k in prereqs}\ngraph = {k: [] for k in prereqs}\nfor task, deps in prereqs.items():\n    for d in deps:\n        graph[d].append(task)\n        indeg[task] += 1\n\nq = deque([k for k, v in indeg.items() if v == 0])\norder = []\nwhile q:\n    u = q.popleft()\n    order.append(u)\n    for v in graph[u]:\n        indeg[v] -= 1\n        if indeg[v] == 0: q.append(v)\nprint("Build order:", order)\n`,
    expectedOutput: "Build order: ['lint', 'test', 'build', 'deploy']",
    commonMistakes: ['If len(order) < len(nodes), the graph contains a cycle and no valid order exists.'],
    exercise: { prompt: 'Verify that deploy always appears after build in the printed order.', starterCode: 'order = ["lint", "test", "build", "deploy"]\nprint(order.index("build") < order.index("deploy"))\n', hint: 'Compare indices.' },
    relatedLessonIds: ['py-dijkstra-100'],
  },
  {
    id: 'py-dijkstra-100',
    title: 'Shortest Path in Weighted Graphs (Dijkstra)',
    topic: 'Graphs',
    estimatedMinutes: 20,
    description: 'Find minimum-cost routes in weighted networks using heapq.',
    objectives: ['Combine adjacency lists with a min-heap priority queue', 'Relax edges greedily in O((V+E) log V)'],
    concept: `### 1. Mental Model: Greedy Shortest Paths in Weighted Networks
BFS finds shortest paths when every edge costs 1, but fails when edges have different weights (latencies, distances). **Dijkstra’s algorithm** uses a min-heap (\`heapq\`) to always expand the closest unvisited node next.

### 2. Step-by-Step Mechanics
- **Non-negative weights:** Required so once a node is popped with minimum distance, no future path can beat it.
- **Stale heap entry check:** \`if d > dist[u]: continue\` skips outdated heap entries in O(1).
- **Complexity:** **O((V + E) log V)**.

### 3. Execution Trace Walkthrough
From \`A\` (\`A->B: 2\`, \`A->C: 5\`, \`B->C: 1\`):
1. Pop \`(0, A)\` -> push \`(2, B)\` and \`(5, C)\`.
2. Pop \`(2, B)\` -> relaxes \`C\` via \`2 + 1 = 3 < 5\` -> push \`(3, C)\`.
3. Pop \`(3, C)\` -> relaxes \`D\` to \`4\`. Later \`(5, C)\` is skipped as stale!

### 4. Best Practices & Pitfalls
- **Never use Dijkstra with negative edge weights**—use Bellman-Ford instead.`,
    syntax: `\`\`\`python
heapq.heappush(pq, (dist + weight, neighbor))
\`\`\``,
    realWorldExample: 'GPS road navigation and lowest-latency network packet routing.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Lowest-Latency Server Hop',
        scenario: 'Choosing a 2-hop 3ms path over a direct 10ms link.',
        code: `import heapq\ng = {"S": [("A", 1), ("B", 10)], "A": [("B", 2)], "B": []}\ndist = {"S": 0}; pq = [(0, "S")]\nwhile pq:\n    d, u = heapq.heappop(pq)\n    if d > dist[u]: continue\n    for v, w in g[u]:\n        if d + w < dist.get(v, 999):\n            dist[v] = d + w; heapq.heappush(pq, (dist[v], v))\nprint("Fastest to B:", dist["B"], "ms")`,
        output: 'Fastest to B: 3 ms',
      },
      {
        title: 'Real-Time Example 2: Unreachable Node Detection',
        scenario: 'Checking if a destination exists in the computed dist map.',
        code: `dist = {"A": 0, "B": 4}\nprint("To Z:", dist.get("Z", -1))`,
        output: 'To Z: -1',
      },
    ],
    runnableCode: `import heapq\n\ngraph = {\n    "A": [("B", 2), ("C", 5)],\n    "B": [("C", 1), ("D", 4)],\n    "C": [("D", 1)],\n    "D": [],\n}\n\ndef dijkstra(g, start):\n    dist = {start: 0}\n    pq = [(0, start)]\n    while pq:\n        d, u = heapq.heappop(pq)\n        if d > dist.get(u, float("inf")): continue\n        for v, w in g[u]:\n            nd = d + w\n            if nd < dist.get(v, float("inf")):\n                dist[v] = nd\n                heapq.heappush(pq, (nd, v))\n    return dist\n\nprint("Shortest distances from A:", dijkstra(graph, "A"))\n`,
    expectedOutput: "Shortest distances from A: {'A': 0, 'B': 2, 'C': 3, 'D': 4}",
    commonMistakes: ['Dijkstra fails with negative edge weights—use Bellman-Ford if weights can be negative.'],
    exercise: { prompt: 'Print the shortest distance from A to D.', starterCode: 'dist = {"A": 0, "B": 2, "C": 3, "D": 4}\nprint("A -> D:", dist["D"])\n', hint: 'Access dist["D"].' },
    relatedLessonIds: ['py-dp-knapsack-101'],
  },
  {
    id: 'py-dp-knapsack-101',
    title: '0/1 Knapsack & 2D Dynamic Programming',
    topic: 'Dynamic Programming',
    estimatedMinutes: 20,
    description: 'Optimize resource allocation under capacity constraints using 1D/2D DP tables.',
    objectives: ['Formulate take-or-skip recurrence', 'Optimize 2D DP space down to 1D'],
    concept: `### 1. Mental Model: Take-or-Skip Optimization Under a Capacity Budget
In **0/1 Knapsack**, each item can be picked **at most once** ("0 or 1"). For each item \`(w, v)\` and capacity \`c\`, you choose the better of skipping it (\`dp[c]\`) or taking it (\`dp[c - w] + v\`).

### 2. Step-by-Step Mechanics
- **1D space compression:** Loop \`c\` **backward** from \`capacity\` down to \`w\`.
- **Why backward?** Because \`dp[c - w]\` must still hold the value from the *previous* item iteration, preventing the same item from being counted twice!

### 3. Execution Trace Walkthrough
\`weights=[2, 3, 4], values=[40, 50, 70], cap=5\`:
1. Item (2, 40): \`dp[2..5] = 40\`.
2. Item (3, 50): \`dp[5] = max(40, dp[2] + 50) = 90\`.
3. Item (4, 70): \`dp[5] = max(90, dp[1] + 70) = 90\`.

### 4. Best Practices & Pitfalls
- **Forward loop = Unbounded Knapsack** (items reusable); **Backward loop = 0/1 Knapsack** (items used once).`,
    syntax: `\`\`\`python
for w, v in items:
    for c in range(cap, w - 1, -1):
        dp[c] = max(dp[c], dp[c - w] + v)
\`\`\``,
    realWorldExample: 'Selecting highest-value features within a sprint budget or packing server jobs into RAM.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Sprint Feature Selection',
        scenario: 'Picking highest-impact features within a 6-day sprint capacity.',
        code: `days, impact = [2, 3, 4], [20, 35, 45]\ndp = [0] * 7\nfor d, imp in zip(days, impact):\n    for c in range(6, d - 1, -1): dp[c] = max(dp[c], dp[c - d] + imp)\nprint("Max sprint impact:", dp[6])`,
        output: 'Max sprint impact: 65',
      },
      {
        title: 'Real-Time Example 2: Exact Subset Sum Check',
        scenario: 'Checking if a subset of weights can hit target 5 exactly.',
        code: `dp = [True] + [False] * 5\nfor w in [2, 3, 7]:\n    for c in range(5, w - 1, -1): dp[c] = dp[c] or dp[c - w]\nprint("Can hit 5?", dp[5])`,
        output: 'Can hit 5? True',
      },
    ],
    runnableCode: `def knapsack(weights, values, capacity):\n    dp = [0] * (capacity + 1)\n    for w, v in zip(weights, values):\n        for c in range(capacity, w - 1, -1):\n            dp[c] = max(dp[c], dp[c - w] + v)\n    return dp[capacity]\n\nprint("Max value:", knapsack([2, 3, 4], [40, 50, 70], 5))\n`,
    expectedOutput: 'Max value: 90',
    commonMistakes: ['Iterating capacity forward instead of backward allows reusing the same item multiple times!'],
    exercise: { prompt: 'Compute knapsack([1, 2, 3], [10, 15, 40], 4).', starterCode: 'def knapsack(W, V, cap):\n    dp = [0]*(cap+1)\n    for w, v in zip(W, V):\n        for c in range(cap, w-1, -1): dp[c] = max(dp[c], dp[c-w]+v)\n    return dp[cap]\nprint(knapsack([1, 2, 3], [10, 15, 40], 4))\n', hint: 'Result is 50 (items 1 and 3).' },
    relatedLessonIds: ['py-trie-autocomplete-102'],
  },
  {
    id: 'py-trie-autocomplete-102',
    title: 'Trie (Prefix Tree) for Autocomplete',
    topic: 'Trees & Graphs',
    estimatedMinutes: 18,
    description: 'Build an O(L) prefix search tree powering instant search-bar autocomplete.',
    objectives: ['Insert words into a nested dict Trie', 'Check prefix existence in O(len(prefix))'],
    concept: `### 1. Mental Model: Character-by-Character Prefix Tree
Scanning 100,000 words with \`.startswith()\` takes O(N * L) per keystroke. A **Trie** shares common prefixes in a tree of nested dictionaries so prefix lookup takes **O(L)**—depending only on the query length!

### 2. Step-by-Step Mechanics
- **Insert:** Walk \`node = node.setdefault(ch, {})\` for each character, then set \`node["#"] = True\` to mark a complete word.
- **Search / Prefix:** Walk character by character; if any char is missing, return \`False\` immediately.

### 3. Execution Trace Walkthrough
Inserting \`"python"\` and \`"pyodide"\`:
1. Both share \`root['p']['y']\`, then branch at \`'t'\` vs \`'o'\`.
2. \`starts_with("py")\` walks 2 dict lookups -> \`True\` in O(2) time!

### 4. Best Practices & Pitfalls
- **Always store an end-of-word marker (\`"#" \`)** so you can tell full words apart from prefixes.`,
    syntax: `\`\`\`python
node = node.setdefault(ch, {})
\`\`\``,
    realWorldExample: 'Search bar autocomplete, spell checkers, and IP routing tables.',
    realTimeExamples: [
      {
        title: 'Real-Time Example 1: Search Bar Autocomplete Suggestions',
        scenario: 'Collecting all words matching a typed prefix.',
        code: `words = ["python", "pyodide", "pandas", "pytest"]\nquery = "py"\nprint("Suggestions:", [w for w in words if w.startswith(query)])`,
        output: "Suggestions: ['python', 'pyodide', 'pytest']",
      },
      {
        title: 'Real-Time Example 2: Exact Word vs Prefix Check',
        scenario: 'Using "#" end-of-word marker inside a Trie.',
        code: `root = {}; n = root\nfor ch in "app": n = n.setdefault(ch, {})\nn["#"] = True\nprint("Has 'app'?", "#" in root["a"]["p"]["p"], "| Has 'ap'?", "#" in root["a"]["p"])`,
        output: "Has 'app'? True | Has 'ap'? False",
      },
    ],
    runnableCode: `class Trie:\n    def __init__(self):\n        self.root = {}\n    def insert(self, word):\n        node = self.root\n        for ch in word:\n            node = node.setdefault(ch, {})\n        node["#"] = True\n    def starts_with(self, prefix):\n        node = self.root\n        for ch in prefix:\n            if ch not in node: return False\n            node = node[ch]\n        return True\n\nt = Trie()\nfor w in ["python", "pyodide", "pandas"]: t.insert(w)\nprint("starts with 'py':", t.starts_with("py"))\nprint("starts with 'java':", t.starts_with("java"))\n`,
    expectedOutput: "starts with 'py': True\nstarts with 'java': False",
    commonMistakes: ['Forgetting an end-of-word marker ("#") makes it impossible to distinguish full words from prefixes.'],
    exercise: { prompt: 'Insert "flask" into the Trie and check starts_with("fl").', starterCode: 'root = {}\nnode = root\nfor ch in "flask": node = node.setdefault(ch, {})\nnode["#"] = True\nprint("f" in root and "l" in root["f"])\n', hint: 'Walk "f" then "l".' },
    relatedLessonIds: ['py-trees-bfs-033'],
  },
];
