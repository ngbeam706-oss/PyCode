# PythonLab

**Learn. Code. Debug. Master.**

PythonLab is a **100% frontend-only**, browser-based Python learning, coding playground, DSA practice, and debugging platform built with **React + Vite**, **Monaco Editor**, **Pyodide (WebAssembly)**, **Web Workers**, and **IndexedDB**. No backend server, database server, or user account is required.

---

## Key Features

### 1. Dashboard (`/`)
- **Learning Overview:** Real-time metrics computed strictly from local IndexedDB records (lessons completed, problems solved, coding attempts, and consecutive-day streak).
- **Continue Learning:** Resumes directly from your last opened lesson.
- **Daily Coding Challenge:** Deterministic date-seeded challenge from the static DSA collection.
- **Recent Programs & Recommendations:** Quick access to saved workspace files, next incomplete lesson, and suggested DSA problems.

### 2. Learn Python (`/learn`, `/learn/:lessonId`)
- **8 Curriculum Levels & 102 Detailed Lessons:** Covers Python Foundations, Basics, Core Python, Intermediate OOP/Exceptions, Advanced Generators/Decorators/Regex, Professional Testing/Logging/Typing, Developer Skills (JSON, CSV, SQLite, Hashing), and Algorithms & DSA.
- **Structured Concept Explanations:** Every lesson includes:
  1. *Mental Model*
  2. *Step-by-Step Mechanics*
  3. *Execution Trace Walkthrough*
  4. *Best Practices & Pitfalls*
- **2 Real-Time Examples per Lesson:** Production-style scenarios with expected output and a one-click **"Load in Editor"** button.
- **Interactive Practice:** Run, reset, copy, or open any lesson example in the Code Playground, and track explicit lesson completion.

### 3. Code Playground (`/playground`)
- **Monaco Editor:** Python syntax highlighting, line numbers, bracket matching, code folding, find & replace, Light/Dark theme sync, and keyboard shortcuts (`Ctrl+Enter` Run, `Ctrl+S` Save).
- **Multi-Tab & File Explorer:** Open and edit multiple files backed by IndexedDB.
- **Full Execution Controls:** Run, **Stop** (terminates and recreates the Web Worker to halt infinite loops safely), Reset (with confirmation), Save, Download `.py`, and Clear Output.
- **Tabbed Output Console:** Separate `Output`, `Errors` (with rule-based exception explanations), `Input (stdin)` (multi-line pre-supplied input bridge), and `Execution Details` tabs.

### 4. DSA Practice (`/dsa`, `/dsa/:problemId`)
- **100 Static Coding Problems** across **15 Categories** (*Arrays, Strings, Hash Maps, Two Pointers, Sliding Window, Searching, Sorting, Recursion, Backtracking, Linked Lists, Stack, Queue, Trees, Graphs, Dynamic Programming*) and **3 Difficulty Levels** (*Easy, Medium, Hard*).
- **Dual Evaluation Modes:**
  - **Type A (Function-based):** Evaluates return values with type-aware comparison (lists, dicts, sets, floats with tolerance).
  - **Type B (`stdin`/`stdout`):** Supplies input lines and compares normalized standard output.
- **Run Sample vs. Submit:** Running sample tests never marks a problem solved; submitting evaluates all static test cases and persists attempt history in IndexedDB.

### 5. Debugging Lab (`/debugging`)
- **30 Interactive Exercises** spanning **12 Error Categories** (`SyntaxError`, `IndentationError`, `NameError`, `TypeError`, `ValueError`, `IndexError`, `KeyError`, `AttributeError`, `ZeroDivisionError`, `ImportError`, `LogicError`, `Timeout`) and 4 modes (*Find the error*, *Fix the code*, *Predict the output*, *Understand the traceback*).
- Displays real Python tracebacks from Pyodide paired with rule-based explanations (*What happened / Why / How to fix*).

### 6. My Workspace (`/workspace`)
- Browser-local virtual file manager stored in IndexedDB (`savedFiles`).
- Create, open in Playground, rename, duplicate, delete, search, sort, import local `.py` files, and download `.py` scripts.

### 7. My Progress (`/progress`) & Settings (`/settings`)
- **Progress Analytics:** Recharts visualizations for 7-day activity, difficulty breakdown, curriculum level completion, test accuracy, and estimated time spent, plus confirmed Progress Reset.
- **Settings:** Light / Dark / System themes, Monaco font size / tab size / word wrap / minimap / line numbers, execution timeout & output size limits, and **Restore Defaults**.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| UI Framework | React 18, React Router v6, Bootstrap 5 + CSS Variables |
| Build Tool | Vite 6 |
| Code Editor | Monaco Editor (`@monaco-editor/react`) |
| Python Runtime | Pyodide `0.27.2` (WebAssembly) inside a dedicated ES Web Worker |
| Local Persistence | IndexedDB (`idb`) + LocalStorage |
| Charts & Markdown | Recharts, `react-markdown`, `lucide-react` |
| Hosting | Netlify Static SPA (`netlify.toml`) |

---

## Project Structure

```text
pythonlab/
├── public/
│   └── favicon.svg
├── scripts/
│   └── validateContent.mjs      # Validates all lessons, DSA tests, and debug exercises
├── src/
│   ├── components/
│   │   ├── common/              # Button, Card, Badge, Modal, Tabs, ProgressBar, EmptyState, Loader
│   │   ├── console/             # OutputConsole
│   │   ├── editor/              # PythonEditor (Monaco wrapper)
│   │   └── navigation/          # AppLayout, Sidebar, Header (with global search)
│   ├── data/
│   │   ├── curriculum.js        # 8-level curriculum index & lazy loaders
│   │   ├── lessons/             # 102 lessons across level1..level8 (+ extra modules)
│   │   ├── exercises/           # 100 DSA problems + 500 static test cases
│   │   └── debugging/           # 30 debugging exercises
│   ├── engine/
│   │   ├── pyodideLoader.js     # Pinned Pyodide config & execution statuses
│   │   ├── python.worker.js     # Dedicated Web Worker for code & DSA evaluation
│   │   ├── workerManager.js     # Timeout enforcement & worker termination/recreation
│   │   ├── executionController.js
│   │   ├── inputManager.js      # Custom stdin bridge for input()
│   │   ├── outputCapture.js     # stdout/stderr capture with 100 KB limit
│   │   └── errorAnalyzer.js     # Traceback parser & rule-based explanations
│   ├── hooks/                   # usePythonRunner, useTheme, useToast
│   ├── pages/                   # Dashboard, LearnPython, LessonDetail, Playground, DSAPractice,
│   │                            # ProblemDetail, DebuggingLab, Workspace, Progress, Settings
│   ├── services/                # database.js (IndexedDB), lessonService, challengeService,
│   │                            # workspaceService, progressService, settingsService
│   ├── styles/                  # variables.css, light-theme.css, dark-theme.css, global.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── netlify.toml
├── package.json
└── vite.config.js
```

---

## Getting Started

### Prerequisites
- **Node.js 22+** and **npm**

### Install & Run Locally
```bash
npm install
npm run dev
```

### Validate Static Content
Checks that all lesson IDs, `relatedLessonIds`, `realTimeExamples`, DSA `functionName` signatures, test cases, and debugging exercises are valid:
```bash
npm run validate:content
```

### Production Build & Preview
```bash
npm run build
npm run preview
```

---

## Deployment (Netlify)

[netlify.toml](netlify.toml) is preconfigured for static SPA deployment:
- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Node version:** `22`
- **SPA fallback:** `/* -> /index.html (200)`

---

## Notes & Limitations
- **Local-Only Persistence:** All saved `.py` files, lesson progress, and DSA submissions are stored locally in your browser's IndexedDB and LocalStorage. Clearing browser site data will erase local progress—use **Download `.py`** in Workspace/Playground to back up your scripts.
- **Local Practice Tests:** Because PythonLab has no backend, all DSA test cases are shipped in the frontend bundle for self-directed practice rather than secure hidden grading.
- **Pyodide Runtime:** Pyodide executes Python via WebAssembly in the browser; an internet connection is required on first execution to fetch the pinned Pyodide runtime assets from jsDelivr CDN, and OS-native C extensions unavailable in Pyodide are not supported.
