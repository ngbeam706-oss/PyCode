import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import {
  Play,
  Square,
  RotateCcw,
  Copy,
  ExternalLink,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  Lightbulb,
  Clock,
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
import { PythonEditor } from '../components/editor/PythonEditor';
import { OutputConsole } from '../components/console/OutputConsole';

export default function LessonDetail() {
  const { lessonId } = useParams();
  const navigate = useNavigate();
  const { addToast } = useToast();
  const exampleRunner = usePythonRunner();
  const exerciseRunner = usePythonRunner();

  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isCompleted, setIsCompleted] = useState(false);
  const [exampleCode, setExampleCode] = useState('');
  const [exerciseCode, setExerciseCode] = useState('');
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setShowHint(false);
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

  if (loading) {
    return (
      <div className="d-flex justify-content-center py-5">
        <Loader label="Loading lesson..." />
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
      addToast('Code copied to clipboard', 'success');
    } catch {
      addToast('Could not copy to clipboard', 'warning');
    }
  };

  const handleComplete = async () => {
    await markLessonCompleted(lesson.id, lesson.title);
    setIsCompleted(true);
    addToast(`Completed "${lesson.title}"`, 'success');
  };

  return (
    <div className="d-flex flex-column gap-4" style={{ maxWidth: 1040 }}>
      {/* Top breadcrumb & status */}
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
        <div className="d-flex align-items-center gap-2">
          <Button variant="ghost" size="sm" onClick={() => navigate('/learn')}>
            <ArrowLeft size={15} />
            <span>Curriculum</span>
          </Button>
          <Badge variant="primary">Level {lesson.levelNumber}</Badge>
          <Badge variant="neutral">{lesson.topic}</Badge>
          <span className="d-inline-flex align-items-center gap-1 text-muted-custom" style={{ fontSize: '0.82rem' }}>
            <Clock size={13} />
            {lesson.estimatedMinutes} min
          </span>
        </div>

        <Button
          variant={isCompleted ? 'success' : 'primary'}
          size="sm"
          onClick={handleComplete}
        >
          <CheckCircle2 size={15} />
          <span>{isCompleted ? 'Completed' : 'Mark as Completed'}</span>
        </Button>
      </div>

      {/* Title & Objectives */}
      <Card>
        <CardBody>
          <h2 className="mb-2" style={{ fontSize: '1.45rem', fontWeight: 700 }}>
            {lesson.title}
          </h2>
          <p className="text-muted-custom mb-3">{lesson.description}</p>
          {lesson.objectives?.length > 0 && (
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.88rem', marginBottom: 6 }}>
                Learning Objectives
              </div>
              <ul className="mb-0" style={{ fontSize: '0.9rem' }}>
                {lesson.objectives.map((obj, i) => (
                  <li key={i}>{obj}</li>
                ))}
              </ul>
            </div>
          )}
        </CardBody>
      </Card>

      {/* Concept Explanation (Full-width for clear reading) */}
      <Card>
        <CardHeader>
          <span style={{ fontWeight: 600 }}>Concept Explanation</span>
        </CardHeader>
        <CardBody className="pl-markdown">
          <ReactMarkdown>{lesson.concept}</ReactMarkdown>
          {lesson.realWorldExample && (
            <>
              <hr style={{ borderColor: 'var(--color-border)' }} />
              <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: 4 }}>
                Real-World Use Case
              </div>
              <p className="mb-0 text-muted-custom" style={{ fontSize: '0.9rem' }}>
                {lesson.realWorldExample}
              </p>
            </>
          )}
        </CardBody>
      </Card>

      {/* Real-Time Examples */}
      {lesson.realTimeExamples?.length > 0 && (
        <div className="row g-3">
          {lesson.realTimeExamples.map((ex, idx) => (
            <div key={idx} className="col-12 col-lg-6">
              <Card className="h-100">
                <CardHeader>
                  <span style={{ fontWeight: 600, fontSize: '0.94rem' }}>{ex.title}</span>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      setExampleCode(ex.code);
                      exampleRunner.clearOutput();
                      addToast(`Loaded "${ex.title}" into editor`, 'info');
                    }}
                  >
                    <Play size={13} />
                    <span>Load in Editor</span>
                  </Button>
                </CardHeader>
                <CardBody className="d-flex flex-column gap-2">
                  <p className="mb-0 text-muted-custom" style={{ fontSize: '0.88rem' }}>
                    {ex.scenario}
                  </p>
                  <pre className="pl-console mb-0" style={{ fontSize: '0.8rem' }}>
                    {ex.code}
                  </pre>
                  {ex.output && (
                    <div style={{ fontSize: '0.8rem' }}>
                      <span className="text-muted-custom fw-semibold">Output: </span>
                      <code style={{ color: 'var(--color-success)' }}>{ex.output}</code>
                    </div>
                  )}
                </CardBody>
              </Card>
            </div>
          ))}
        </div>
      )}

      {/* Syntax & Common Mistakes */}
      <Card>
        <CardHeader>
          <span style={{ fontWeight: 600 }}>Syntax & Common Mistakes</span>
        </CardHeader>
        <CardBody className="pl-markdown">
          <ReactMarkdown>{lesson.syntax}</ReactMarkdown>
          {lesson.commonMistakes?.length > 0 && (
            <div className="mt-3">
              <div style={{ fontWeight: 600, fontSize: '0.88rem', marginBottom: 6 }}>
                Common Mistakes
              </div>
              <ul className="mb-0" style={{ fontSize: '0.86rem' }}>
                {lesson.commonMistakes.map((m, i) => (
                  <li key={i}>{m}</li>
                ))}
              </ul>
            </div>
          )}
        </CardBody>
      </Card>

      {/* Runnable Example */}
      <Card>
        <CardHeader>
          <span style={{ fontWeight: 600 }}>Runnable Example</span>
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
            height="220px"
          />
          {lesson.expectedOutput && (
            <div style={{ fontSize: '0.84rem' }}>
              <span className="text-muted-custom fw-semibold">Expected Output:</span>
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

      {/* Practice Exercise */}
      {lesson.exercise && (
        <Card>
          <CardHeader>
            <span style={{ fontWeight: 600 }}>Practice Exercise</span>
            <div className="d-flex gap-2">
              <Button
                variant="primary"
                size="sm"
                onClick={() => exerciseRunner.runCode(exerciseCode)}
                disabled={exerciseRunner.isRunning}
              >
                <Play size={14} />
                <span>Run Exercise</span>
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
                <span>{showHint ? 'Hide Hint' : 'View Hint'}</span>
              </Button>
            </div>
          </CardHeader>
          <CardBody className="d-flex flex-column gap-3">
            <p className="mb-0" style={{ fontSize: '0.93rem' }}>
              {lesson.exercise.prompt}
            </p>
            {showHint && lesson.exercise.hint && (
              <div
                className="p-2 px-3"
                style={{
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'var(--color-warning-soft)',
                  fontSize: '0.86rem',
                }}
              >
                <strong>Hint:</strong> {lesson.exercise.hint}
              </div>
            )}
            <PythonEditor
              value={exerciseCode}
              onChange={setExerciseCode}
              onRun={() => exerciseRunner.runCode(exerciseCode)}
              height="190px"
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
      )}

      {/* Related & Prev/Next Navigation */}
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
          <Link to={`/learn/${lesson.nextLesson.id}`} className="pl-btn pl-btn-primary">
            <span>Next: {lesson.nextLesson.title}</span>
            <ArrowRight size={15} />
          </Link>
        )}
      </div>
    </div>
  );
}
