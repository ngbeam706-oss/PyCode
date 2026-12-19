import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  Code2,
  Flame,
  Target,
  ArrowRight,
  TerminalSquare,
  FileCode2,
  Trash2,
  Sparkles,
} from 'lucide-react';
import { getProgressSummary } from '../services/progressService';
import { deleteFile } from '../services/workspaceService';
import { useToast } from '../hooks/useToast';
import { Card, CardHeader, CardBody } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { ProgressBar } from '../components/common/ProgressBar';
import { Loader } from '../components/common/Loader';

export default function Dashboard() {
  const navigate = useNavigate();
  const { addToast } = useToast();
  const [summary, setSummary] = useState(null);

  const load = async () => {
    const data = await getProgressSummary();
    setSummary(data);
  };

  useEffect(() => {
    load();
  }, []);

  if (!summary) {
    return (
      <div className="d-flex justify-content-center py-5">
        <Loader label="Loading dashboard..." />
      </div>
    );
  }

  const handleDeleteRecent = async (file) => {
    await deleteFile(file.id);
    await load();
    addToast(`Deleted ${file.name}`, 'info');
  };

  return (
    <div className="d-flex flex-column gap-4">
      {/* A. Welcome Section */}
      <Card>
        <CardBody className="d-flex flex-wrap align-items-center justify-content-between gap-3">
          <div>
            <div className="d-flex align-items-center gap-2 mb-1">
              <Badge variant="primary">{summary.learningLevel}</Badge>
              <span className="text-muted-custom" style={{ fontSize: '0.82rem' }}>
                Learn. Code. Debug. Master.
              </span>
            </div>
            <h2 className="mb-1" style={{ fontSize: '1.45rem', fontWeight: 700 }}>
              Welcome to PythonLab
            </h2>
            <p className="mb-0 text-muted-custom" style={{ fontSize: '0.92rem' }}>
              Practice real Python in your browser with interactive lessons, DSA challenges, and debugging labs.
            </p>
          </div>
          <div className="d-flex gap-2">
            <Button
              variant="primary"
              onClick={() =>
                navigate(
                  summary.lastOpenedLesson?.id
                    ? `/learn/${summary.lastOpenedLesson.id}`
                    : '/learn'
                )
              }
            >
              <span>{summary.lastOpenedLesson ? 'Continue Learning' : 'Start Learning'}</span>
              <ArrowRight size={15} />
            </Button>
            <Button variant="secondary" onClick={() => navigate('/playground')}>
              <TerminalSquare size={15} />
              <span>Playground</span>
            </Button>
          </div>
        </CardBody>
      </Card>

      {/* B. Learning Overview */}
      <div className="row g-3">
        {[
          {
            label: 'Lessons Completed',
            value: `${summary.lessonsCompleted} / ${summary.totalLessons}`,
            icon: BookOpen,
            color: 'var(--color-primary)',
          },
          {
            label: 'Problems Solved',
            value: `${summary.problemsSolved} / ${summary.totalProblems}`,
            icon: Code2,
            color: 'var(--color-success)',
          },
          {
            label: 'Coding Attempts',
            value: summary.totalSubmissions,
            icon: Target,
            color: 'var(--color-info)',
          },
          {
            label: 'Learning Streak',
            value: `${summary.streakDays} day${summary.streakDays === 1 ? '' : 's'}`,
            icon: Flame,
            color: 'var(--color-warning)',
          },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="col-6 col-lg-3">
              <Card className="h-100">
                <CardBody className="d-flex align-items-center gap-3">
                  <div
                    className="d-flex align-items-center justify-content-center"
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: '10px',
                      backgroundColor: 'var(--color-surface-subtle)',
                      color: stat.color,
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={20} />
                  </div>
                  <div>
                    <div className="text-muted-custom" style={{ fontSize: '0.8rem' }}>
                      {stat.label}
                    </div>
                    <div style={{ fontSize: '1.2rem', fontWeight: 700 }}>{stat.value}</div>
                  </div>
                </CardBody>
              </Card>
            </div>
          );
        })}
      </div>

      <Card>
        <CardBody>
          <ProgressBar
            value={summary.lessonsCompleted}
            max={summary.totalLessons}
            variant="success"
            label={`Curriculum Completion (${summary.completionPct}%)`}
          />
        </CardBody>
      </Card>

      {/* C. Continue Learning & D. Daily Challenge */}
      <div className="row g-3">
        <div className="col-12 col-lg-6">
          <Card className="h-100">
            <CardHeader>
              <span style={{ fontWeight: 600 }}>Continue Learning</span>
            </CardHeader>
            <CardBody className="d-flex flex-column justify-content-between gap-3">
              {summary.lastOpenedLesson ? (
                <>
                  <div>
                    <div className="d-flex align-items-center gap-2 mb-1">
                      <Badge variant="neutral">{summary.lastOpenedLesson.topic}</Badge>
                      <Badge
                        variant={
                          summary.lastOpenedLesson.status === 'completed'
                            ? 'success'
                            : 'info'
                        }
                      >
                        {summary.lastOpenedLesson.status === 'completed'
                          ? 'Completed'
                          : 'In Progress'}
                      </Badge>
                    </div>
                    <h5 className="mb-1" style={{ fontWeight: 600 }}>
                      {summary.lastOpenedLesson.title}
                    </h5>
                  </div>
                  <div>
                    <Link
                      to={`/learn/${summary.lastOpenedLesson.id}`}
                      className="pl-btn pl-btn-primary pl-btn-sm"
                    >
                      <span>Continue Lesson</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </>
              ) : (
                <>
                  <p className="mb-0 text-muted-custom" style={{ fontSize: '0.9rem' }}>
                    You have not opened a lesson yet. Start with Python Foundations!
                  </p>
                  <div>
                    <Link to="/learn" className="pl-btn pl-btn-primary pl-btn-sm">
                      <span>Start Learning</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </>
              )}
            </CardBody>
          </Card>
        </div>

        <div className="col-12 col-lg-6">
          <Card className="h-100">
            <CardHeader>
              <span style={{ fontWeight: 600 }}>Daily Coding Challenge</span>
              {summary.dailyChallenge && (
                <Badge variant="warning">{summary.dailyChallenge.difficulty}</Badge>
              )}
            </CardHeader>
            <CardBody className="d-flex flex-column justify-content-between gap-3">
              {summary.dailyChallenge && (
                <>
                  <div>
                    <Badge variant="neutral" className="mb-1">
                      {summary.dailyChallenge.category}
                    </Badge>
                    <h5 className="mb-1" style={{ fontWeight: 600 }}>
                      {summary.dailyChallenge.title}
                    </h5>
                    <p className="mb-0 text-muted-custom" style={{ fontSize: '0.86rem' }}>
                      {summary.dailyChallenge.description}
                    </p>
                  </div>
                  <div>
                    <Link
                      to={`/dsa/${summary.dailyChallenge.id}`}
                      className="pl-btn pl-btn-secondary pl-btn-sm"
                    >
                      <span>Solve Challenge</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </>
              )}
            </CardBody>
          </Card>
        </div>
      </div>

      {/* E. Recent Programs & F. Recommended Topics */}
      <div className="row g-3">
        <div className="col-12 col-lg-6">
          <Card className="h-100">
            <CardHeader>
              <span style={{ fontWeight: 600 }}>Recent Programs</span>
              <Link to="/workspace" style={{ fontSize: '0.84rem' }}>
                View all
              </Link>
            </CardHeader>
            <CardBody>
              {summary.recentFiles.length === 0 ? (
                <p className="mb-0 text-muted-custom" style={{ fontSize: '0.88rem' }}>
                  No saved programs yet. Save a script from the Code Playground or My Workspace.
                </p>
              ) : (
                <div className="d-flex flex-column gap-2">
                  {summary.recentFiles.map((file) => (
                    <div
                      key={file.id}
                      className="d-flex align-items-center justify-content-between px-2 py-2"
                      style={{ borderBottom: '1px solid var(--color-border)' }}
                    >
                      <div className="d-flex align-items-center gap-2 min-w-0">
                        <FileCode2 size={16} style={{ color: 'var(--color-primary)' }} />
                        <div className="min-w-0">
                          <div className="fw-semibold text-truncate" style={{ fontSize: '0.88rem' }}>
                            {file.name}
                          </div>
                          <div className="text-muted-custom" style={{ fontSize: '0.75rem' }}>
                            {new Date(file.updatedAt).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                      <div className="d-flex gap-1">
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => navigate('/playground', { state: { file } })}
                        >
                          Open
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          ariaLabel={`Delete ${file.name}`}
                          onClick={() => handleDeleteRecent(file)}
                        >
                          <Trash2 size={14} style={{ color: 'var(--color-error)' }} />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardBody>
          </Card>
        </div>

        <div className="col-12 col-lg-6">
          <Card className="h-100">
            <CardHeader>
              <span style={{ fontWeight: 600 }}>Recommended Next Steps</span>
              <Sparkles size={16} style={{ color: 'var(--color-primary)' }} />
            </CardHeader>
            <CardBody className="d-flex flex-column gap-3">
              {summary.nextIncompleteLesson && (
                <div
                  className="p-3 d-flex align-items-center justify-content-between gap-2"
                  style={{
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--color-border)',
                  }}
                >
                  <div>
                    <div className="text-muted-custom" style={{ fontSize: '0.76rem' }}>
                      Next Incomplete Lesson
                    </div>
                    <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>
                      {summary.nextIncompleteLesson.title}
                    </div>
                  </div>
                  <Link
                    to={`/learn/${summary.nextIncompleteLesson.id}`}
                    className="pl-btn pl-btn-secondary pl-btn-sm"
                  >
                    Open
                  </Link>
                </div>
              )}

              {summary.unattemptedProblem && (
                <div
                  className="p-3 d-flex align-items-center justify-content-between gap-2"
                  style={{
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--color-border)',
                  }}
                >
                  <div>
                    <div className="text-muted-custom" style={{ fontSize: '0.76rem' }}>
                      Suggested DSA Problem ({summary.unattemptedProblem.category})
                    </div>
                    <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>
                      {summary.unattemptedProblem.title}
                    </div>
                  </div>
                  <Link
                    to={`/dsa/${summary.unattemptedProblem.id}`}
                    className="pl-btn pl-btn-secondary pl-btn-sm"
                  >
                    Solve
                  </Link>
                </div>
              )}
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}
