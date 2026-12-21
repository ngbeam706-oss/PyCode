import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import {
  Play,
  Send,
  RotateCcw,
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Lightbulb,
  Eye,
  History,
} from 'lucide-react';
import { getProblemById } from '../data/exercises';
import { evaluateDsaSubmission, stopPythonExecution } from '../engine/executionController';
import { EXECUTION_STATUS } from '../engine/pyodideLoader';
import { getProblemSubmissions, recordSubmission, getChallengeProgressMap } from '../services/challengeService';
import { useToast } from '../hooks/useToast';
import { Card, CardHeader, CardBody } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { Tabs } from '../components/common/Tabs';
import { PythonEditor } from '../components/editor/PythonEditor';
import { CodeBreakdown } from '../components/challenges/CodeBreakdown';
import { emitBuddyEvent } from '../utils/buddyEvents';

export default function ProblemDetail() {
  const { problemId } = useParams();
  const navigate = useNavigate();
  const { addToast } = useToast();
  const problem = getProblemById(problemId);

  const [code, setCode] = useState(problem?.starterCode || '');
  const [leftTab, setLeftTab] = useState('description');
  const [bottomTab, setBottomTab] = useState('results');
  const [execStatus, setExecStatus] = useState(EXECUTION_STATUS.READY);
  const [evalResult, setEvalResult] = useState(null);
  const [runMode, setRunMode] = useState(null); // 'sample' | 'submit'
  const [submissions, setSubmissions] = useState([]);
  const [showSolution, setShowSolution] = useState(false);
  const [isSolved, setIsSolved] = useState(false);

  useEffect(() => {
    if (!problem) return;
    setCode(problem.starterCode);
    setEvalResult(null);
    setShowSolution(false);
    Promise.all([
      getProblemSubmissions(problem.id),
      getChallengeProgressMap(),
    ]).then(([subs, progMap]) => {
      setSubmissions(subs);
      setIsSolved(progMap[problem.id]?.status === 'solved');
    });
  }, [problemId]);

  if (!problem) {
    return (
      <Card>
        <CardBody>
          <h5>Problem not found</h5>
          <Button variant="secondary" onClick={() => navigate('/dsa')}>
            Back to DSA Practice
          </Button>
        </CardBody>
      </Card>
    );
  }

  const isRunning =
    execStatus === EXECUTION_STATUS.INITIALISING || execStatus === EXECUTION_STATUS.RUNNING;

  const handleRunSample = async () => {
    const sampleTests = problem.testCases.filter((tc) => tc.isSample);
    const testsToRun = sampleTests.length > 0 ? sampleTests : problem.testCases.slice(0, 2);
    setRunMode('sample');
    setBottomTab('results');
    const res = await evaluateDsaSubmission({
      code,
      problem,
      testCases: testsToRun,
      onStatus: setExecStatus,
    });
    setEvalResult(res);
  };

  const handleSubmit = async () => {
    setRunMode('submit');
    setBottomTab('results');
    const res = await evaluateDsaSubmission({
      code,
      problem,
      testCases: problem.testCases,
      onStatus: setExecStatus,
    });
    setEvalResult(res);

    const passedCount = res.passedCount ?? 0;
    const totalCount = res.totalCount ?? problem.testCases.length;

    const sub = await recordSubmission({
      problem,
      passedCount,
      totalCount,
      status: res.status,
      durationMs: res.durationMs,
    });
    setSubmissions((prev) => [sub, ...prev]);

    if (sub.status === 'accepted') {
      setIsSolved(true);
      addToast(`Accepted! All ${totalCount}/${totalCount} local practice tests passed. Scroll down for Code Structure & Keyword Breakdown!`, 'success');
      emitBuddyEvent({
        mood: 'trophy',
        animation: 'cheer',
        message: `All ${totalCount}/${totalCount} tests passed on "${problem.title}"! Champion! 🏆`,
        xp: 20,
        sound: 'win',
      });
    } else {
      addToast(`${passedCount}/${totalCount} local practice tests passed.`, 'warning');
      emitBuddyEvent({
        mood: 'detective',
        animation: 'jump',
        message: `${passedCount}/${totalCount} tests passed—so close! Let us inspect the edge cases! 🔍`,
        xp: 2,
        sound: 'hint',
      });
    }
  };

  return (
    <div className="d-flex flex-column gap-3">
      {/* Top Bar */}
      <div className="pl-card px-3 py-2 d-flex flex-wrap align-items-center justify-content-between gap-2">
        <div className="d-flex align-items-center gap-2 flex-wrap">
          <Button variant="ghost" size="sm" onClick={() => navigate('/dsa')}>
            <ArrowLeft size={15} />
            <span>Problems</span>
          </Button>
          <h2 className="mb-0" style={{ fontSize: '1.05rem', fontWeight: 700 }}>
            {problem.title}
          </h2>
          <Badge variant="neutral">{problem.category}</Badge>
          <Badge
            variant={
              problem.difficulty === 'Easy'
                ? 'success'
                : problem.difficulty === 'Medium'
                ? 'warning'
                : 'error'
            }
          >
            {problem.difficulty}
          </Badge>
        </div>

        <div className="d-flex align-items-center gap-2">
          {isRunning ? (
            <Button variant="danger" size="sm" onClick={stopPythonExecution}>
              Stop
            </Button>
          ) : (
            <>
              <Button variant="secondary" size="sm" onClick={handleRunSample}>
                <Play size={14} />
                <span>Run Sample</span>
              </Button>
              <Button variant="primary" size="sm" onClick={handleSubmit}>
                <Send size={14} />
                <span>Submit</span>
              </Button>
            </>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setCode(problem.starterCode);
              setEvalResult(null);
            }}
          >
            <RotateCcw size={14} />
            <span>Reset</span>
          </Button>
        </div>
      </div>

      {/* Split Layout */}
      <div className="row g-3">
        {/* Left Panel */}
        <div className="col-12 col-lg-5">
          <Card className="h-100">
            <div className="px-3 pt-2">
              <Tabs
                activeTab={leftTab}
                onChange={setLeftTab}
                tabs={[
                  { id: 'description', label: 'Description' },
                  { id: 'hints', label: `Hints (${problem.hints?.length || 0})` },
                  { id: 'solution', label: 'Solution' },
                ]}
              />
            </div>
            <CardBody style={{ maxHeight: 560, overflowY: 'auto' }}>
              {leftTab === 'description' && (
                <div className="pl-markdown d-flex flex-column gap-3">
                  <ReactMarkdown>{problem.description}</ReactMarkdown>
                  <div style={{ fontSize: '0.86rem' }}>
                    <div>
                      <strong>Input Format:</strong> <code>{problem.inputFormat}</code>
                    </div>
                    <div>
                      <strong>Output Format:</strong> <code>{problem.outputFormat}</code>
                    </div>
                  </div>
                  {problem.examples?.length > 0 && (
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: 6 }}>
                        Examples
                      </div>
                      {problem.examples.map((ex, i) => (
                        <div
                          key={i}
                          className="p-2 mb-2 font-mono"
                          style={{
                            backgroundColor: 'var(--color-code-bg)',
                            borderRadius: 'var(--radius-sm)',
                            fontSize: '0.82rem',
                          }}
                        >
                          <div>
                            <strong>Input:</strong> {ex.input}
                          </div>
                          <div>
                            <strong>Output:</strong> {ex.output}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  {problem.constraints?.length > 0 && (
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: 4 }}>
                        Constraints
                      </div>
                      <ul className="mb-0" style={{ fontSize: '0.85rem' }}>
                        {problem.constraints.map((c, i) => (
                          <li key={i}>
                            <code>{c}</code>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <div className="text-muted-custom" style={{ fontSize: '0.78rem' }}>
                    Note: Evaluated using local practice tests in your browser.
                  </div>
                </div>
              )}

              {leftTab === 'hints' && (
                <div className="d-flex flex-column gap-2">
                  {(problem.hints || []).map((hint, idx) => (
                    <div
                      key={idx}
                      className="p-3 d-flex gap-2"
                      style={{
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: 'var(--color-warning-soft)',
                        fontSize: '0.88rem',
                      }}
                    >
                      <Lightbulb size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                      <div>
                        <strong>Hint {idx + 1}:</strong> {hint}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {leftTab === 'solution' && (
                <div className="d-flex flex-column gap-3">
                  {!showSolution ? (
                    <div className="text-center py-4">
                      <p className="text-muted-custom" style={{ fontSize: '0.88rem' }}>
                        Try solving the problem first before revealing the reference solution.
                      </p>
                      <Button variant="secondary" onClick={() => setShowSolution(true)}>
                        <Eye size={15} />
                        <span>Reveal Solution</span>
                      </Button>
                    </div>
                  ) : (
                    <>
                      <div className="d-flex gap-2">
                        <Badge variant="info">Time: {problem.timeComplexity}</Badge>
                        <Badge variant="info">Space: {problem.spaceComplexity}</Badge>
                      </div>
                      <p className="mb-0" style={{ fontSize: '0.88rem' }}>
                        {problem.explanation}
                      </p>
                      <pre className="pl-console mb-0">{problem.solution}</pre>
                    </>
                  )}
                </div>
              )}
            </CardBody>
          </Card>
        </div>

        {/* Right Panel: Editor & Test Results */}
        <div className="col-12 col-lg-7 d-flex flex-column gap-3">
          <PythonEditor
            value={code}
            onChange={setCode}
            onRun={handleRunSample}
            height="340px"
          />

          <Card>
            <div className="d-flex align-items-center justify-content-between px-3 pt-2">
              <Tabs
                activeTab={bottomTab}
                onChange={setBottomTab}
                tabs={[
                  { id: 'results', label: 'Test Results' },
                  { id: 'history', label: `Submissions (${submissions.length})`, icon: History },
                ]}
              />
              <Badge variant={isRunning ? 'info' : 'neutral'}>{execStatus}</Badge>
            </div>
            <CardBody style={{ maxHeight: 260, overflowY: 'auto' }}>
              {bottomTab === 'results' && (
                <>
                  {!evalResult ? (
                    <div className="text-muted-custom" style={{ fontSize: '0.88rem' }}>
                      Click <strong>Run Sample</strong> to test sample cases, or{' '}
                      <strong>Submit</strong> to evaluate all {problem.testCases.length} local practice tests.
                    </div>
                  ) : (
                    <div className="d-flex flex-column gap-2">
                      <div className="d-flex align-items-center justify-content-between">
                        <div className="d-flex align-items-center gap-2">
                          <Badge variant={evalResult.success ? 'success' : 'error'}>
                            {evalResult.success
                              ? runMode === 'submit'
                                ? 'Accepted'
                                : 'Sample Passed'
                              : 'Failed'}
                          </Badge>
                          <span style={{ fontWeight: 600, fontSize: '0.92rem' }}>
                            {evalResult.passedCount ?? 0} / {evalResult.totalCount ?? 0} tests passed
                          </span>
                        </div>
                        {evalResult.durationMs !== undefined && (
                          <span className="text-muted-custom" style={{ fontSize: '0.78rem' }}>
                            {evalResult.durationMs} ms
                          </span>
                        )}
                      </div>

                      {evalResult.stderr && (
                        <pre className="pl-console mb-1" style={{ color: '#FCA5A5' }}>
                          {evalResult.stderr}
                        </pre>
                      )}

                      {(evalResult.results || []).map((tc, i) => (
                        <div
                          key={tc.id || i}
                          className="p-2 px-3 d-flex flex-column gap-1"
                          style={{
                            borderRadius: 'var(--radius-sm)',
                            border: '1px solid var(--color-border)',
                            backgroundColor: tc.passed
                              ? 'var(--color-success-soft)'
                              : 'var(--color-error-soft)',
                            fontSize: '0.82rem',
                          }}
                        >
                          <div className="d-flex align-items-center justify-content-between">
                            <span className="d-inline-flex align-items-center gap-1 fw-semibold">
                              {tc.passed ? (
                                <CheckCircle2 size={15} style={{ color: 'var(--color-success)' }} />
                              ) : (
                                <XCircle size={15} style={{ color: 'var(--color-error)' }} />
                              )}
                              Test Case {i + 1}
                            </span>
                            <span>{tc.passed ? 'Passed' : 'Failed'}</span>
                          </div>
                          {!tc.passed && (
                            <div className="font-mono" style={{ fontSize: '0.78rem' }}>
                              <div>Input: {JSON.stringify(tc.input)}</div>
                              <div>Expected: {JSON.stringify(tc.expected)}</div>
                              <div>
                                {tc.error ? `Error: ${tc.error}` : `Actual: ${tc.actual}`}
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}

              {bottomTab === 'history' && (
                <>
                  {submissions.length === 0 ? (
                    <div className="text-muted-custom" style={{ fontSize: '0.88rem' }}>
                      No submissions yet.
                    </div>
                  ) : (
                    <div className="d-flex flex-column gap-2">
                      {submissions.map((s) => (
                        <div
                          key={s.id}
                          className="d-flex align-items-center justify-content-between px-2 py-2"
                          style={{
                            borderBottom: '1px solid var(--color-border)',
                            fontSize: '0.84rem',
                          }}
                        >
                          <Badge variant={s.status === 'accepted' ? 'success' : 'error'}>
                            {s.status === 'accepted' ? 'Accepted' : 'Failed'}
                          </Badge>
                          <span>
                            {s.passedTests}/{s.totalTests} tests
                          </span>
                          <span className="text-muted-custom">
                            {new Date(s.submittedAt).toLocaleString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </CardBody>
          </Card>
        </div>
      </div>

      {/* Interactive Code Structure & Keyword Breakdown (unlocked after completion or solution reveal) */}
      {(isSolved || showSolution || (evalResult?.success && runMode === 'submit')) && (
        <CodeBreakdown
          problem={problem}
          userCode={code}
          isAccepted={isSolved || (evalResult?.success && runMode === 'submit')}
        />
      )}
    </div>
  );
}
