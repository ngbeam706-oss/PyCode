import React, { Suspense, lazy, useMemo } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AppLayout } from './components/navigation/AppLayout';
import { Loader } from './components/common/Loader';
import { ALL_LESSON_SUMMARIES } from './data/curriculum';
import { ALL_PROBLEMS } from './data/exercises';
import { DEBUGGING_EXERCISES } from './data/debugging/exercises';

const Dashboard = lazy(() => import('./pages/Dashboard'));
const LearnPython = lazy(() => import('./pages/LearnPython'));
const LessonDetail = lazy(() => import('./pages/LessonDetail'));
const Playground = lazy(() => import('./pages/Playground'));
const DSAPractice = lazy(() => import('./pages/DSAPractice'));
const ProblemDetail = lazy(() => import('./pages/ProblemDetail'));
const DebuggingLab = lazy(() => import('./pages/DebuggingLab'));
const Workspace = lazy(() => import('./pages/Workspace'));
const Progress = lazy(() => import('./pages/Progress'));
const Settings = lazy(() => import('./pages/Settings'));

function PageFallback() {
  return (
    <div className="d-flex justify-content-center align-items-center py-5">
      <Loader label="Loading module..." />
    </div>
  );
}

export default function App() {
  const searchItems = useMemo(() => {
    const lessons = ALL_LESSON_SUMMARIES.map((l) => ({
      id: l.id,
      type: 'lesson',
      title: l.title,
      subtitle: `Lesson · Level ${l.levelNumber} (${l.topic})`,
      category: l.topic,
      path: `/learn/${l.id}`,
    }));
    const problems = ALL_PROBLEMS.map((p) => ({
      id: p.id,
      type: 'problem',
      title: p.title,
      subtitle: `DSA · ${p.category} · ${p.difficulty}`,
      category: p.category,
      path: `/dsa/${p.id}`,
    }));
    const debugs = DEBUGGING_EXERCISES.map((d) => ({
      id: d.id,
      type: 'debug',
      title: d.title,
      subtitle: `Debug · ${d.category}`,
      category: d.category,
      path: '/debugging',
    }));
    return [...lessons, ...problems, ...debugs];
  }, []);

  return (
    <Suspense fallback={<PageFallback />}>
      <Routes>
        <Route element={<AppLayout searchItems={searchItems} />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/learn" element={<LearnPython />} />
          <Route path="/learn/:lessonId" element={<LessonDetail />} />
          <Route path="/playground" element={<Playground />} />
          <Route path="/dsa" element={<DSAPractice />} />
          <Route path="/dsa/:problemId" element={<ProblemDetail />} />
          <Route path="/debugging" element={<DebuggingLab />} />
          <Route path="/workspace" element={<Workspace />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
