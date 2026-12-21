import React, { useEffect, useState, useMemo, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import {
  Play,
  Square,
  RotateCcw,
  Copy,
  ExternalLink,
  CheckCircle2,
  Circle,
  ArrowLeft,
  ArrowRight,
  Lightbulb,
  Clock,
  Brain,
  Cpu,
  Workflow,
  ShieldCheck,
  Rocket,
  Zap,
  AlertTriangle,
  Code2,
  Sparkles,
  Trophy,
  BookOpen,
  Layers,
  TerminalSquare,
  Check,
} from 'lucide-react';
import { loadLessonById } from '../data/curriculum';
import {
  getLessonProgressMap,
  markLessonOpened,
  markLessonCompleted,
} from '../services/lessonService';
import { usePythonRunner } from '../hooks/usePythonRunner';
import { useToast } from '../hooks/useToast';
import { Card, CardHeader, CardBody } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { Loader } from '../components/common/Loader';
import { emitBuddyEvent } from '../utils/buddyEvents';
import { ProgressBar } from '../components/common/ProgressBar';
import { PythonEditor } from '../components/editor/PythonEditor';
import { OutputConsole } from '../components/console/OutputConsole';

const CONCEPT_ICONS = [Brain, Cpu, Workflow, ShieldCheck];
const CONCEPT_SHORT_LABELS = [
  'Mental Model',
  'How It Works',
  'Step Trace',
  'Best Practices',
];

function parseConceptSections(markdown = '') {
  const parts = String(markdown)
    .split(/^###\s+/m)
    .map((s) => s.trim())
    .filter(Boolean);

  if (parts.length <= 1) {
    return [{ title: 'Concept Overview', shortLabel: 'Overview', body: markdown, icon: Brain }];
  }

  return parts.map((chunk, idx) => {
    const newlineIdx = chunk.indexOf('\n');
    const rawTitle = newlineIdx === -1 ? chunk : chunk.slice(0, newlineIdx).trim();
    const body = newlineIdx === -1 ? '' : chunk.slice(newlineIdx + 1).trim();
    return {
      title: rawTitle,
      shortLabel: CONCEPT_SHORT_LABELS[idx] || rawTitle.replace(/^\d+\.\s*/, '').slice(0, 18),
      body,
      icon: CONCEPT_ICONS[idx % CONCEPT_ICONS.length],
    };
  });
}

export default function LessonDetail() {
  const { lessonId } = useParams();
  const navigate = useNavigate();
  const { addToast } = useToast();
  const exampleRunner = usePythonRunner();
  const exerciseRunner = usePythonRunner();

  const sandboxRef = useRef(null);

  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isCompleted, setIsCompleted] = useState(false);
  const [exampleCode, setExampleCode] = useState('');
  const [exerciseCode, setExerciseCode] = useState('');
  const [showHint, setShowHint] = useState(false);

  // Interactive engagement state
  const [checkedObjectives, setCheckedObjectives] = useState({});
  const [activeConceptIdx, setActiveConceptIdx] = useState(0);
  const [visitedConcepts, setVisitedConcepts] = useState({ 0: true });
  const [viewAllConcepts, setViewAllConcepts] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setShowHint(false);
    setCheckedObjectives({});
    setActiveConceptIdx(0);
    setVisitedConcepts({ 0: true });
    setViewAllConcepts(false);
    exampleRunner.clearOutput();
    exerciseRunner.clearOutput();

    Promise.all([loadLessonById(lessonId), getLessonProgressMap()]).then(
      ([loaded, progressMap]) => {
        if (!active) return;
        setLesson(loaded);
        if (loaded) {
          setExampleCode(loaded.runnableCode || '');
          setExerciseCode(loaded.exercise?.starterCode || '');
          setIsCompleted(progressMap[loaded.id]?.status === 'completed');
          markLessonOpened(loaded.id).catch(() => {});
        }
        setLoading(false);
      }
    );

    return () => {
      active = false;
    };
  }, [lessonId]);

  const conceptSections = useMemo(
    () => parseConceptSections(lesson?.concept || ''),
    [lesson?.concept]
  );

  if (loading) {
    return (
      <div className="d-flex justify-content-center py-5">
        <Loader label="Loading interactive lesson..." />
      </div>
    );
  }

  if (!lesson) {
    return (
      <Card>
        <CardBody>
          <h5>Lesson not found</h5>
          <Button variant="secondary" onClick={() => navigate('/learn')}>
            Back to Curriculum
          </Button>
        </CardBody>
      </Card>
    );
  }

  const handleCopy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      addToast('Copied to clipboard!', 'success');
    } catch {
      addToast('Could not copy to clipboard', 'warning');
    }
  };

  const handleComplete = async () => {
    await markLessonCompleted(lesson.id, lesson.title);
    setIsCompleted(true);
    addToast(`Awesome! Completed "${lesson.title}"`, 'success');
    emitBuddyEvent({
      mood: 'cheer',
      animation: 'dance',
      message: `Woohoo! You finished "${lesson.title}"! Keep shining! 🌟`,
      xp: 15,
      sound: 'win',
    });
  };

  const handleLoadAndRunExample = async (ex) => {
    setExampleCode(ex.code);
    exampleRunner.clearOutput();
    sandboxRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    addToast(`Running "${ex.title}"...`, 'info');
    await exampleRunner.runCode(ex.code);
  };

  const toggleObjective = (idx) => {
    setCheckedObjectives((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const selectConceptStep = (idx) => {
    setActiveConceptIdx(idx);
    setVisitedConcepts((prev) => ({ ...prev, [idx]: true }));
  };

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const totalCheckpoints =
    conceptSections.length + (lesson.objectives?.length || 0);
  const completedCheckpoints =
    Object.values(visitedConcepts).filter(Boolean).length +
    Object.values(checkedObjectives).filter(Boolean).length;

  const activeSection = conceptSections[activeConceptIdx] || conceptSections[0];
  const ActiveSectionIcon = activeSection?.icon || Brain;

  return (
    <div className="d-flex flex-column gap-4" style={{ maxWidth: 1080 }}>
      {/* Top Action Bar */}
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
        <div className="d-flex align-items-center gap-2 flex-wrap">
          <Button variant="ghost" size="sm" onClick={() => navigate('/learn')}>
            <ArrowLeft size={15} />
            <span>All Lessons</span>
          </Button>
          <Badge variant="primary">Level {lesson.levelNumber}</Badge>
          <Badge variant="neutral">{lesson.topic}</Badge>
          <span
            className="d-inline-flex align-items-center gap-1 text-muted-custom"
            style={{ fontSize: '0.82rem', fontWeight: 500 }}
          >
            <Clock size={13} />
            {lesson.estimatedMinutes} min
          </span>
        </div>

        <div className="d-flex align-items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => scrollToSection('sec-sandbox')}
          >
            <TerminalSquare size={14} />
            <span>Jump to Code</span>
          </Button>
          <Button
            variant={isCompleted ? 'success' : 'primary'}
            size="sm"
            onClick={handleComplete}
          >
            <CheckCircle2 size={15} />
            <span>{isCompleted ? 'Completed' : 'Mark Complete'}</span>
          </Button>
        </div>
      </div>

      {/* Playful Lesson Hero with Mascot & Interactive Objectives */}
      <section className="pl-hero pl-hero-indigo">
        <div className="pl-hero-content">
          <div className="pl-hero-eyebrow">
            <BookOpen size={14} />
            <span>
              Level {lesson.levelNumber}: {lesson.levelTitle}
            </span>
          </div>
          <h2 className="pl-hero-title">{lesson.title}</h2>
          <p className="pl-hero-subtitle mb-3">{lesson.description}</p>

          {lesson.objectives?.length > 0 && (
            <div className="d-flex flex-column gap-2" style={{ maxWidth: 660 }}>
              <div
                className="d-flex align-items-center justify-content-between"
                style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-muted)' }}
              >
                <span>INTERACTIVE OBJECTIVES (CLICK TO CHECK OFF)</span>
                <span>
                  {Object.values(checkedObjectives).filter(Boolean).length}/
                  {lesson.objectives.length} checked
                </span>
              </div>
              {lesson.objectives.map((obj, i) => {
                const done = Boolean(checkedObjectives[i]);
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => toggleObjective(i)}
                    className={`pl-objective-item ${done ? 'checked' : ''}`}
                  >
                    {done ? (
                      <CheckCircle2 size={17} style={{ color: 'var(--color-success)', flexShrink: 0 }} />
                    ) : (
                      <Circle size={17} style={{ color: 'var(--color-muted)', flexShrink: 0 }} />
                    )}
                    <span style={{ textDecoration: done ? 'line-through' : 'none', opacity: done ? 0.8 : 1 }}>
                      {obj}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="pl-hero-mascot-wrap d-none d-md-flex">
          <img
            src="/assets/illustrations/learn-mascot.jpg"
            alt="PythonLab learning mascot"
            className="pl-hero-mascot-img"
          />
        </div>
      </section>

      {/* Sticky Interactive Section Jump Bar */}
      <div className="pl-lesson-jumpbar" role="navigation" aria-label="Lesson sections">
        <div className="d-flex align-items-center gap-2">
          <button type="button" className="pl-pill-btn" onClick={() => scrollToSection('sec-concept')}>
            <Brain size={14} />
            <span>Concept</span>
          </button>
          {lesson.realTimeExamples?.length > 0 && (
            <button type="button" className="pl-pill-btn" onClick={() => scrollToSection('sec-examples')}>
              <Rocket size={14} />
              <span>Real-Time Examples</span>
            </button>
          )}
          <button type="button" className="pl-pill-btn" onClick={() => scrollToSection('sec-syntax')}>
            <Code2 size={14} />
            <span>Syntax & Traps</span>
          </button>
          <button type="button" className="pl-pill-btn" onClick={() => scrollToSection('sec-sandbox')}>
            <Play size={14} />
            <span>Live Sandbox</span>
          </button>
          {lesson.exercise && (
            <button type="button" className="pl-pill-btn" onClick={() => scrollToSection('sec-practice')}>
              <Trophy size={14} />
              <span>Practice</span>
            </button>
          )}
        </div>

        <div className="d-none d-lg-flex align-items-center gap-2" style={{ minWidth: 160 }}>
          <div style={{ flex: 1 }}>
            <ProgressBar value={completedCheckpoints} max={totalCheckpoints} variant="success" />
          </div>
          <span className="text-muted-custom" style={{ fontSize: '0.75rem', fontWeight: 700 }}>
            {completedCheckpoints}/{totalCheckpoints}
          </span>
        </div>
      </div>

      {/* Interactive Concept Explorer */}
      <Card>
        <div id="sec-concept" style={{ scrollMarginTop: 130 }} />
        <CardHeader>
          <div className="d-flex align-items-center gap-2">
            <Brain size={18} style={{ color: 'var(--color-primary)' }} />
            <span style={{ fontWeight: 700 }}>Interactive Concept Breakdown</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setViewAllConcepts((v) => !v)}
          >
            <Layers size={14} />
            <span>{viewAllConcepts ? 'Step-by-Step View' : 'View All Sections'}</span>
          </Button>
        </CardHeader>

        <CardBody className="d-flex flex-column gap-3">
          {!viewAllConcepts ? (
            <>
              {/* Interactive Step Cards */}
              <div className="pl-concept-step-grid">
                {conceptSections.map((sec, idx) => {
                  const Icon = sec.icon;
                  const active = idx === activeConceptIdx;
                  const visited = Boolean(visitedConcepts[idx]);
                  return (
                    <button
                      key={idx}
                      type="button"
                      className={`pl-concept-step-btn ${active ? 'active' : ''}`}
                      onClick={() => selectConceptStep(idx)}
                    >
                      <div className="pl-concept-step-icon">
                        <Icon size={17} />
                      </div>
                      <div className="min-w-0 flex-grow-1">
                        <div style={{ fontSize: '0.7rem', opacity: 0.75, fontWeight: 700 }}>
                          STEP {idx + 1}
                        </div>
                        <div className="text-truncate" style={{ fontSize: '0.86rem', fontWeight: 700 }}>
                          {sec.shortLabel}
                        </div>
                      </div>
                      {visited && !active && (
                        <Check size={15} style={{ color: 'var(--color-success)', flexShrink: 0 }} />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Active Step Panel */}
              <div className="pl-concept-panel pl-markdown">
                <div className="d-flex align-items-center gap-2 mb-2">
                  <ActiveSectionIcon size={18} style={{ color: 'var(--color-primary)' }} />
                  <h3 className="mb-0" style={{ fontSize: '1.08rem', marginTop: 0 }}>
                    {activeSection.title}
                  </h3>
                </div>
                <ReactMarkdown>{activeSection.body}</ReactMarkdown>

                <div className="d-flex align-items-center justify-content-between pt-3 mt-3" style={{ borderTop: '1px solid var(--color-border)' }}>
                  <Button
                    variant="secondary"
                    size="sm"
                    disabled={activeConceptIdx === 0}
                    onClick={() => selectConceptStep(activeConceptIdx - 1)}
                  >
                    <ArrowLeft size={14} />
                    <span>Previous Step</span>
                  </Button>
                  <span className="text-muted-custom" style={{ fontSize: '0.8rem', fontWeight: 600 }}>
                    {activeConceptIdx + 1} of {conceptSections.length}
                  </span>
                  {activeConceptIdx < conceptSections.length - 1 ? (
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => selectConceptStep(activeConceptIdx + 1)}
                    >
                      <span>Next: {conceptSections[activeConceptIdx + 1].shortLabel}</span>
                      <ArrowRight size={14} />
                    </Button>
                  ) : (
                    <Button
                      variant="success"
                      size="sm"
                      onClick={() => scrollToSection('sec-examples')}
                    >
                      <span>See Real-Time Examples</span>
                      <Rocket size={14} />
                    </Button>
                  )}
                </div>
              </div>
            </>
          ) : (
            <div className="pl-markdown">
              <ReactMarkdown>{lesson.concept}</ReactMarkdown>
            </div>
          )}

          {lesson.realWorldExample && (
            <div
              className="p-3 d-flex align-items-start gap-2"
              style={{
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'var(--color-primary-soft)',
                fontSize: '0.88rem',
              }}
            >
              <Sparkles size={17} style={{ color: 'var(--color-primary)', flexShrink: 0, marginTop: 2 }} />
              <div>
                <strong>Where You’ll Use This in Production: </strong>
                {lesson.realWorldExample}
              </div>
            </div>
          )}
        </CardBody>
      </Card>

      {/* Interactive Real-Time Examples */}
      {lesson.realTimeExamples?.length > 0 && (
        <div id="sec-examples" style={{ scrollMarginTop: 130 }} className="d-flex flex-column gap-3">
          <div className="d-flex align-items-center justify-content-between">
            <h3 className="mb-0 d-flex align-items-center gap-2" style={{ fontSize: '1.12rem', fontWeight: 700 }}>
              <Rocket size={19} style={{ color: 'var(--color-primary)' }} />
              Real-Time Production Examples
            </h3>
            <Badge variant="info">Click “Run in Sandbox” to test live</Badge>
          </div>

          <div className="row g-3">
            {lesson.realTimeExamples.map((ex, idx) => (
              <div key={idx} className="col-12 col-lg-6">
                <Card className={`h-100 pl-card-interactive pl-example-card ${idx % 2 === 1 ? 'accent-mint' : ''}`}>
                  <CardHeader>
                    <div className="d-flex align-items-center gap-2 min-w-0">
                      {idx % 2 === 0 ? (
                        <Rocket size={16} style={{ color: 'var(--color-primary)', flexShrink: 0 }} />
                      ) : (
                        <Zap size={16} style={{ color: 'var(--color-accent)', flexShrink: 0 }} />
                      )}
                      <span className="text-truncate" style={{ fontWeight: 700, fontSize: '0.94rem' }}>
                        {ex.title}
                      </span>
                    </div>
                    <div className="d-flex gap-1 flex-shrink-0">
                      <Button
                        variant="ghost"
                        size="sm"
                        title="Copy example code"
                        ariaLabel={`Copy ${ex.title}`}
                        onClick={() => handleCopy(ex.code)}
                      >
                        <Copy size={14} />
                      </Button>
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => handleLoadAndRunExample(ex)}
                      >
                        <Play size={13} />
                        <span>Run in Sandbox</span>
                      </Button>
                    </div>
                  </CardHeader>
                  <CardBody className="d-flex flex-column gap-2">
                    <p className="mb-0 text-muted-custom" style={{ fontSize: '0.88rem' }}>
                      {ex.scenario}
                    </p>
                    <pre className="pl-console mb-0" style={{ fontSize: '0.8rem' }}>
                      {ex.code}
                    </pre>
                    {ex.output && (
                      <div
                        className="px-2 py-1 mt-1"
                        style={{
                          borderRadius: 'var(--radius-sm)',
                          backgroundColor: 'var(--color-success-soft)',
                          fontSize: '0.8rem',
                        }}
                      >
                        <strong style={{ color: 'var(--color-success)' }}>Output: </strong>
                        <code style={{ background: 'transparent' }}>{ex.output}</code>
                      </div>
                    )}
                  </CardBody>
                </Card>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Syntax & Common Traps */}
      <div id="sec-syntax" style={{ scrollMarginTop: 130 }} className="row g-3">
        <div className="col-12 col-lg-6">
          <Card className="h-100">
            <CardHeader>
              <span className="d-inline-flex align-items-center gap-2" style={{ fontWeight: 700 }}>
                <Code2 size={17} style={{ color: 'var(--color-primary)' }} />
                Quick Syntax Reference
              </span>
            </CardHeader>
            <CardBody className="pl-markdown">
              <ReactMarkdown>{lesson.syntax}</ReactMarkdown>
            </CardBody>
          </Card>
        </div>

        <div className="col-12 col-lg-6">
          <Card className="h-100">
            <CardHeader>
              <span className="d-inline-flex align-items-center gap-2" style={{ fontWeight: 700 }}>
                <AlertTriangle size={17} style={{ color: 'var(--color-error)' }} />
                Common Pitfalls to Watch Out For
              </span>
            </CardHeader>
            <CardBody className="d-flex flex-column gap-2">
              {lesson.commonMistakes?.length > 0 ? (
                lesson.commonMistakes.map((m, i) => (
                  <div key={i} className="pl-pitfall-item">
                    <AlertTriangle size={16} style={{ color: 'var(--color-error)', flexShrink: 0, marginTop: 2 }} />
                    <span>{m}</span>
                  </div>
                ))
              ) : (
                <div className="text-muted-custom">No common traps listed for this lesson.</div>
              )}
            </CardBody>
          </Card>
        </div>
      </div>

      {/* Live Runnable Sandbox */}
      <div id="sec-sandbox" ref={sandboxRef} style={{ scrollMarginTop: 130 }}>
        <Card>
          <CardHeader>
            <span className="d-inline-flex align-items-center gap-2" style={{ fontWeight: 700 }}>
              <TerminalSquare size={18} style={{ color: 'var(--color-primary)' }} />
              Live Interactive Sandbox
            </span>
            <div className="d-flex flex-wrap gap-2">
              {!exampleRunner.isRunning ? (
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => exampleRunner.runCode(exampleCode)}
                >
                  <Play size={14} />
                  <span>Run Code</span>
                </Button>
              ) : (
                <Button variant="danger" size="sm" onClick={exampleRunner.stopExecution}>
                  <Square size={14} />
                  <span>Stop</span>
                </Button>
              )}
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setExampleCode(lesson.runnableCode);
                  exampleRunner.clearOutput();
                }}
              >
                <RotateCcw size={14} />
                <span>Reset</span>
              </Button>
              <Button variant="ghost" size="sm" onClick={() => handleCopy(exampleCode)}>
                <Copy size={14} />
                <span>Copy</span>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() =>
                  navigate('/playground', { state: { initialCode: exampleCode } })
                }
              >
                <ExternalLink size={14} />
                <span>Open in Playground</span>
              </Button>
            </div>
          </CardHeader>
          <CardBody className="d-flex flex-column gap-3">
            <PythonEditor
              value={exampleCode}
              onChange={setExampleCode}
              onRun={() => exampleRunner.runCode(exampleCode)}
              height="240px"
            />
            {lesson.expectedOutput && (
              <div style={{ fontSize: '0.84rem' }}>
                <span className="text-muted-custom fw-semibold">Expected Output (Default Example):</span>
                <pre className="pl-console mt-1 mb-0" style={{ minHeight: 'auto' }}>
                  {lesson.expectedOutput}
                </pre>
              </div>
            )}
            <OutputConsole
              status={exampleRunner.status}
              stdout={exampleRunner.stdout}
              stderr={exampleRunner.stderr}
              error={exampleRunner.error}
              durationMs={exampleRunner.durationMs}
              onClear={exampleRunner.clearOutput}
              showInputTab={false}
              minHeight={120}
            />
          </CardBody>
        </Card>
      </div>

      {/* Hands-On Practice Challenge */}
      {lesson.exercise && (
        <div id="sec-practice" style={{ scrollMarginTop: 130 }}>
          <Card>
            <CardHeader>
              <span className="d-inline-flex align-items-center gap-2" style={{ fontWeight: 700 }}>
                <Trophy size={18} style={{ color: 'var(--color-warning)' }} />
                Hands-On Practice Challenge
              </span>
              <div className="d-flex flex-wrap gap-2">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => exerciseRunner.runCode(exerciseCode)}
                  disabled={exerciseRunner.isRunning}
                >
                  <Play size={14} />
                  <span>Run Challenge</span>
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setExerciseCode(lesson.exercise.starterCode);
                    exerciseRunner.clearOutput();
                  }}
                >
                  <RotateCcw size={14} />
                  <span>Retry</span>
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowHint((h) => !h)}
                >
                  <Lightbulb size={14} />
                  <span>{showHint ? 'Hide Hint' : 'Reveal Hint'}</span>
                </Button>
              </div>
            </CardHeader>
            <CardBody className="d-flex flex-column gap-3">
              <div
                className="p-3"
                style={{
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'var(--color-surface-subtle)',
                  border: '1px solid var(--color-border)',
                  fontSize: '0.94rem',
                  fontWeight: 500,
                }}
              >
                {lesson.exercise.prompt}
              </div>
              {showHint && lesson.exercise.hint && (
                <div
                  className="p-2 px-3 d-flex align-items-center gap-2"
                  style={{
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'var(--color-warning-soft)',
                    fontSize: '0.86rem',
                  }}
                >
                  <Lightbulb size={15} style={{ flexShrink: 0 }} />
                  <div>
                    <strong>Hint:</strong> {lesson.exercise.hint}
                  </div>
                </div>
              )}
              <PythonEditor
                value={exerciseCode}
                onChange={setExerciseCode}
                onRun={() => exerciseRunner.runCode(exerciseCode)}
                height="200px"
              />
              <OutputConsole
                status={exerciseRunner.status}
                stdout={exerciseRunner.stdout}
                stderr={exerciseRunner.stderr}
                error={exerciseRunner.error}
                durationMs={exerciseRunner.durationMs}
                onClear={exerciseRunner.clearOutput}
                showInputTab={false}
                minHeight={110}
              />
            </CardBody>
          </Card>
        </div>
      )}

      {/* Completion Celebration / CTA Banner */}
      <div className="pl-celebration-banner">
        <div className="d-flex align-items-center gap-3">
          <img
            src="/assets/illustrations/dsa-mascot.jpg"
            alt=""
            width="54"
            height="54"
            style={{ borderRadius: 14, objectFit: 'cover', border: '1px solid var(--color-border)' }}
          />
          <div>
            <div style={{ fontWeight: 800, fontSize: '1.02rem' }}>
              {isCompleted ? 'Lesson Completed!' : 'Finished practicing this lesson?'}
            </div>
            <div className="text-muted-custom" style={{ fontSize: '0.86rem' }}>
              {isCompleted
                ? 'Great job! Ready to level up with the next topic?'
                : 'Mark this lesson complete to update your progress & daily streak.'}
            </div>
          </div>
        </div>
        <div className="d-flex flex-wrap gap-2">
          {!isCompleted && (
            <Button variant="success" onClick={handleComplete}>
              <CheckCircle2 size={16} />
              <span>Mark as Completed</span>
            </Button>
          )}
          {lesson.nextLesson && (
            <Link to={`/learn/${lesson.nextLesson.id}`} className="pl-btn pl-btn-primary">
              <span>Next: {lesson.nextLesson.title}</span>
              <ArrowRight size={15} />
            </Link>
          )}
        </div>
      </div>

      {/* Bottom Prev/Next Navigation */}
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 pb-3">
        {lesson.prevLesson ? (
          <Link to={`/learn/${lesson.prevLesson.id}`} className="pl-btn pl-btn-secondary">
            <ArrowLeft size={15} />
            <span>Previous: {lesson.prevLesson.title}</span>
          </Link>
        ) : (
          <div />
        )}
        {lesson.nextLesson && (
          <Link to={`/learn/${lesson.nextLesson.id}`} className="pl-btn pl-btn-secondary">
            <span>Next: {lesson.nextLesson.title}</span>
            <ArrowRight size={15} />
          </Link>
        )}
      </div>
    </div>
  );
}
