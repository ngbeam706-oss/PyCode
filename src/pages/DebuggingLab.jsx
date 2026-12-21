import React, { useState, useEffect, useMemo } from 'react';
import {
  Play,
  Square,
  RotateCcw,
  Lightbulb,
  Eye,
  CheckCircle2,
  Bug,
  Search,
  BookOpen,
  Wrench,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import {
  DEBUGGING_CATEGORIES,
  DEBUGGING_DIFFICULTIES,
  DEBUGGING_EXERCISES,
} from '../data/debugging/exercises';
import { getExerciseLearningGuide } from '../data/debugging/debugGuide';
import { usePythonRunner } from '../hooks/usePythonRunner';
import { useToast } from '../hooks/useToast';
import { recordActivity } from '../services/database';
import { PageHero } from '../components/common/PageHero';
import { Card, CardHeader, CardBody } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { PythonEditor } from '../components/editor/PythonEditor';
import { OutputConsole } from '../components/console/OutputConsole';
import { CodeBreakdown } from '../components/challenges/CodeBreakdown';
import { emitBuddyEvent } from '../utils/buddyEvents';

export default function DebuggingLab() {
  const { addToast } = useToast();
  const {
    status,
    isRunning,
    stdout,
    stderr,
    error,
    durationMs,
    runCode,
    stopExecution,
    clearOutput,
  } = usePythonRunner();

  const [category, setCategory] = useState('All');
  const [difficulty, setDifficulty] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState(DEBUGGING_EXERCISES[0].id);
  const [code, setCode] = useState(DEBUGGING_EXERCISES[0].buggyCode);
  const [prediction, setPrediction] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [showLearnGuide, setShowLearnGuide] = useState(false);
  const [solvedIds, setSolvedIds] = useState({});

  const difficultyCounts = useMemo(() => {
    const counts = { All: DEBUGGING_EXERCISES.length, Low: 0, Medium: 0, Hard: 0 };
    for (const ex of DEBUGGING_EXERCISES) {
      if (counts[ex.difficulty] !== undefined) counts[ex.difficulty] += 1;
    }
    return counts;
  }, []);

  const visibleExercises = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DEBUGGING_EXERCISES.filter((e) => {
      if (category !== 'All' && e.category !== category) return false;
      if (difficulty !== 'All' && e.difficulty !== difficulty) return false;
      if (q && !e.title.toLowerCase().includes(q) && !e.category.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [category, difficulty, searchQuery]);

  const exercise =
    DEBUGGING_EXERCISES.find((e) => e.id === selectedId) || DEBUGGING_EXERCISES[0];

  const learningGuide = useMemo(() => getExerciseLearningGuide(exercise), [exercise]);
  const isSolved = Boolean(solvedIds[exercise.id]);

  const difficultyBadgeVariant = (diff) => {
    if (diff === 'Low') return 'success';
    if (diff === 'Medium') return 'warning';
    return 'error';
  };

  useEffect(() => {
    setCode(exercise.buggyCode);
    setPrediction('');
    setShowHint(false);
    setShowSolution(false);
    setShowLearnGuide(false);
    clearOutput();
  }, [selectedId]);

  const handleRunAndCheck = async () => {
    const res = await runCode(code);
    const actualOut = (res.stdout || '').trim();
    const expectedOut = (exercise.expectedOutput || '').trim();
    if (res.success && actualOut === expectedOut) {
      setSolvedIds((prev) => ({ ...prev, [exercise.id]: true }));
      setShowLearnGuide(true);
      addToast('Fixed! Output matches expected behavior.', 'success');
      emitBuddyEvent({
        mood: 'trophy',
        animation: 'cheer',
        message: `Bug squashed! You nailed "${exercise.title}"! 🎉`,
        xp: 15,
        sound: 'win',
      });
      recordActivity({
        type: 'debug_solved',
        targetId: exercise.id,
        label: `Fixed ${exercise.title}`,
        durationSeconds: 120,
      }).catch(() => {});
    } else if (!res.success) {
      emitBuddyEvent({
        mood: 'detective',
        animation: 'jump',
        message: `Aha, a wild ${exercise.category}! Check the Hint or Learning Guide! 🔍`,
        xp: 1,
        sound: 'hint',
      });
    }
  };

  return (
    <div className="d-flex flex-column gap-4">
      <PageHero
        tone="coral"
        eyebrow={`${DEBUGGING_EXERCISES.length} Bug Hunts · Low / Medium / Hard`}
        eyebrowIcon={Bug}
        title="Debugging Detective Lab"
        subtitle="Inspect real Python tracebacks, predict tricky outputs, and squash classic bugs across Low, Medium, and Hard difficulty tiers."
        mascotSrc="/assets/illustrations/debug-mascot.jpg"
        mascotAlt="PythonLab mascot inspecting a friendly mechanical ladybug with a magnifying glass"
        actions={
          <div style={{ minWidth: 230 }}>
            <select
              className="pl-select"
              aria-label="Filter by error category"
              value={category}
              onChange={(e) => {
                const nextCat = e.target.value;
                setCategory(nextCat);
                const first = DEBUGGING_EXERCISES.find(
                  (ex) =>
                    (nextCat === 'All' || ex.category === nextCat) &&
                    (difficulty === 'All' || ex.difficulty === difficulty)
                );
                if (first) setSelectedId(first.id);
              }}
            >
              {DEBUGGING_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === 'All' ? 'All 12 Error Categories' : cat}
                </option>
              ))}
            </select>
          </div>
        }
      />

      {/* Difficulty Quick-Filter Pills + Search */}
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
        <div className="d-flex flex-wrap gap-2" role="group" aria-label="Filter by difficulty">
          {DEBUGGING_DIFFICULTIES.map((diff) => {
            const active = difficulty === diff;
            return (
              <button
                key={diff}
                type="button"
                onClick={() => {
                  setDifficulty(diff);
                  const first = DEBUGGING_EXERCISES.find(
                    (ex) =>
                      (category === 'All' || ex.category === category) &&
                      (diff === 'All' || ex.difficulty === diff)
                  );
                  if (first) setSelectedId(first.id);
                }}
                className="btn btn-sm d-inline-flex align-items-center gap-2 px-3 py-2"
                style={{
                  borderRadius: 'var(--radius-full)',
                  fontWeight: 700,
                  fontSize: '0.84rem',
                  border: active
                    ? '1.5px solid var(--color-primary)'
                    : '1px solid var(--color-border)',
                  backgroundColor: active ? 'var(--color-primary)' : 'var(--color-surface)',
                  color: active ? '#fff' : 'var(--color-text)',
                }}
              >
                <span>{diff}</span>
                <span
                  style={{
                    fontSize: '0.75rem',
                    opacity: active ? 0.92 : 0.7,
                  }}
                >
                  {difficultyCounts[diff]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="position-relative" style={{ minWidth: 230, flex: '0 1 280px' }}>
          <Search
            size={15}
            style={{
              position: 'absolute',
              left: 12,
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--color-text-muted)',
              pointerEvents: 'none',
            }}
          />
          <input
            type="search"
            className="pl-input"
            style={{ paddingLeft: 34 }}
            placeholder="Search bug hunts..."
            aria-label="Search debugging exercises"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="row g-3">
        {/* Left Exercise List */}
        <div className="col-12 col-lg-4">
          <Card>
            <CardHeader>
              <span style={{ fontWeight: 700 }}>Exercises ({visibleExercises.length})</span>
            </CardHeader>
            <div className="list-group list-group-flush" style={{ maxHeight: 560, overflowY: 'auto' }}>
              {visibleExercises.length === 0 ? (
                <div className="p-4 text-center" style={{ color: 'var(--color-text-muted)' }}>
                  No exercises match your filters.
                </div>
              ) : (
                visibleExercises.map((ex) => {
                  const active = ex.id === exercise.id;
                  const isSolved = Boolean(solvedIds[ex.id]);
                  return (
                    <button
                      key={ex.id}
                      type="button"
                      onClick={() => setSelectedId(ex.id)}
                      className="list-group-item list-group-item-action text-start d-flex align-items-center justify-content-between gap-2 px-3 py-3"
                      style={{
                        backgroundColor: active ? 'var(--color-primary-soft)' : 'var(--color-surface)',
                        color: 'var(--color-text)',
                        borderColor: 'var(--color-border)',
                      }}
                    >
                      <div className="min-w-0">
                        <div className="fw-semibold text-truncate" style={{ fontSize: '0.9rem' }}>
                          {ex.title}
                        </div>
                        <div className="d-flex gap-1 mt-1 flex-wrap">
                          <Badge variant={difficultyBadgeVariant(ex.difficulty)}>{ex.difficulty}</Badge>
                          <Badge variant="neutral">{ex.category}</Badge>
                          <Badge variant="info">{ex.mode}</Badge>
                        </div>
                      </div>
                      {isSolved && (
                        <CheckCircle2 size={17} style={{ color: 'var(--color-success)', flexShrink: 0 }} />
                      )}
                    </button>
                  );
                })
              )}
            </div>
          </Card>
        </div>

        {/* Right Workspace */}
        <div className="col-12 col-lg-8 d-flex flex-column gap-3">
          <Card>
            <CardHeader>
              <div>
                <div className="d-flex align-items-center gap-2 flex-wrap">
                  <h3 className="mb-0" style={{ fontSize: '1.08rem', fontWeight: 700 }}>
                    {exercise.title}
                  </h3>
                  <Badge variant={difficultyBadgeVariant(exercise.difficulty)}>{exercise.difficulty}</Badge>
                  <Badge variant="primary">{exercise.category}</Badge>
                  <Badge variant="neutral">{exercise.mode}</Badge>
                </div>
              </div>
              <div className="d-flex gap-2">
                {!isRunning ? (
                  <Button variant="primary" size="sm" onClick={handleRunAndCheck}>
                    <Play size={14} />
                    <span>Run & Verify</span>
                  </Button>
                ) : (
                  <Button variant="danger" size="sm" onClick={stopExecution}>
                    <Square size={14} />
                    <span>Stop</span>
                  </Button>
                )}
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setCode(exercise.buggyCode);
                    clearOutput();
                  }}
                >
                  <RotateCcw size={14} />
                  <span>Reset</span>
                </Button>
              </div>
            </CardHeader>
            <CardBody className="d-flex flex-column gap-3">
              <p className="mb-0" style={{ fontSize: '0.92rem' }}>
                {exercise.description}
              </p>

              {exercise.mode === 'Predict the output' && (
                <div>
                  <label className="form-label" style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                    Your Output Prediction (before running)
                  </label>
                  <input
                    type="text"
                    className="pl-input font-mono"
                    placeholder="Enter what you think the buggy code will print..."
                    value={prediction}
                    onChange={(e) => setPrediction(e.target.value)}
                  />
                </div>
              )}

              <div style={{ fontSize: '0.83rem' }}>
                <span className="text-muted-custom fw-semibold">Expected Output after fix:</span>
                <pre className="pl-console mt-1 mb-0" style={{ minHeight: 'auto' }}>
                  {exercise.expectedOutput}
                </pre>
              </div>

              <div className="d-flex flex-wrap gap-2">
                <Button variant="ghost" size="sm" onClick={() => setShowHint((v) => !v)}>
                  <Lightbulb size={14} />
                  <span>{showHint ? 'Hide Hint' : 'Show Hint'}</span>
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setShowSolution((v) => !v)}>
                  <Eye size={14} />
                  <span>{showSolution ? 'Hide Solution' : 'Show Solution'}</span>
                </Button>
                <Button
                  variant={showLearnGuide || isSolved ? 'primary' : 'secondary'}
                  size="sm"
                  onClick={() => setShowLearnGuide((v) => !v)}
                >
                  <BookOpen size={14} />
                  <span>{showLearnGuide ? 'Hide Learning Guide' : 'How & When It Is Used'}</span>
                </Button>
              </div>

              {showHint && (
                <div
                  className="p-2 px-3"
                  style={{
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'var(--color-warning-soft)',
                    fontSize: '0.86rem',
                  }}
                >
                  <strong>Hint:</strong> {exercise.hint}
                </div>
              )}

              {showSolution && (
                <div
                  className="p-3"
                  style={{
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'var(--color-surface-subtle)',
                    border: '1px solid var(--color-border)',
                    fontSize: '0.86rem',
                  }}
                >
                  <div className="mb-2">
                    <strong>Explanation:</strong> {exercise.explanation}
                  </div>
                  <pre className="pl-console mb-0">{exercise.solution}</pre>
                </div>
              )}

              {showLearnGuide && (
                <div
                  className="p-3 d-flex flex-column gap-3"
                  style={{
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'var(--color-surface-subtle)',
                    border: '1px solid var(--color-border)',
                    fontSize: '0.87rem',
                  }}
                >
                  <div className="d-flex align-items-center justify-content-between flex-wrap gap-2">
                    <div className="d-flex align-items-center gap-2 fw-bold" style={{ fontSize: '0.95rem' }}>
                      <BookOpen size={16} style={{ color: 'var(--color-primary)' }} />
                      <span>Complete Learning Guide: {exercise.category}</span>
                    </div>
                    {isSolved && <Badge variant="success">Solved · Mastery Unlocked</Badge>}
                  </div>

                  {learningGuide.modeTip && (
                    <div
                      className="p-2 px-3"
                      style={{
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: 'var(--color-primary-soft)',
                      }}
                    >
                      <strong>Strategy ({exercise.mode}):</strong> {learningGuide.modeTip}
                    </div>
                  )}

                  <div className="row g-2">
                    <div className="col-12 col-md-6">
                      <div
                        className="p-3 h-100"
                        style={{
                          borderRadius: 'var(--radius-sm)',
                          backgroundColor: 'var(--color-surface)',
                          border: '1px solid var(--color-border)',
                        }}
                      >
                        <div className="d-flex align-items-center gap-2 fw-bold mb-1">
                          <Bug size={15} style={{ color: 'var(--color-error)' }} />
                          <span>Why It Happens</span>
                        </div>
                        <p className="mb-1">{learningGuide.whyItHappens}</p>
                        <p className="mb-0 text-muted-custom" style={{ fontSize: '0.82rem' }}>
                          {learningGuide.whatItMeans}
                        </p>
                      </div>
                    </div>

                    <div className="col-12 col-md-6">
                      <div
                        className="p-3 h-100"
                        style={{
                          borderRadius: 'var(--radius-sm)',
                          backgroundColor: 'var(--color-surface)',
                          border: '1px solid var(--color-border)',
                        }}
                      >
                        <div className="d-flex align-items-center gap-2 fw-bold mb-1">
                          <Wrench size={15} style={{ color: 'var(--color-primary)' }} />
                          <span>How It Is Used</span>
                        </div>
                        <p className="mb-0">{learningGuide.howUsed}</p>
                      </div>
                    </div>

                    <div className="col-12 col-md-6">
                      <div
                        className="p-3 h-100"
                        style={{
                          borderRadius: 'var(--radius-sm)',
                          backgroundColor: 'var(--color-surface)',
                          border: '1px solid var(--color-border)',
                        }}
                      >
                        <div className="d-flex align-items-center gap-2 fw-bold mb-1">
                          <Clock size={15} style={{ color: 'var(--color-warning)' }} />
                          <span>When It Is Useful</span>
                        </div>
                        <p className="mb-1">{learningGuide.whenUseful}</p>
                        <ul className="mb-0 ps-3" style={{ fontSize: '0.82rem' }}>
                          {learningGuide.realWorldExamples.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="col-12 col-md-6">
                      <div
                        className="p-3 h-100"
                        style={{
                          borderRadius: 'var(--radius-sm)',
                          backgroundColor: 'var(--color-surface)',
                          border: '1px solid var(--color-border)',
                        }}
                      >
                        <div className="d-flex align-items-center gap-2 fw-bold mb-1">
                          <ShieldCheck size={15} style={{ color: 'var(--color-success)' }} />
                          <span>How to Prevent It</span>
                        </div>
                        <p className="mb-0">{learningGuide.preventionTip}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <PythonEditor
                value={code}
                onChange={setCode}
                onRun={handleRunAndCheck}
                height="220px"
              />
            </CardBody>
          </Card>

          <OutputConsole
            status={status}
            stdout={stdout}
            stderr={stderr}
            error={error}
            durationMs={durationMs}
            onClear={clearOutput}
            showInputTab={false}
            minHeight={140}
          />

          {(isSolved || showSolution || showLearnGuide) && (
            <CodeBreakdown
              problem={{ ...exercise, topic: exercise.category }}
              userCode={code}
              isAccepted={isSolved}
            />
          )}
        </div>
      </div>
    </div>
  );
}
