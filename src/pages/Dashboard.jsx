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
  Trophy,
  Compass,
} from 'lucide-react';
import { getProgressSummary } from '../services/progressService';
import { deleteFile } from '../services/workspaceService';
import { useToast } from '../hooks/useToast';
import { PageHero } from '../components/common/PageHero';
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
        <Loader label="Loading your learning studio..." />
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
      {/* A. Playful Modern Hero */}
      <PageHero
        tone="indigo"
        eyebrow={`${summary.learningLevel} · Learn. Code. Debug. Master.`}
        eyebrowIcon={Sparkles}
        title="Welcome back to PythonLab"
        subtitle="Master Python step-by-step with 102 interactive lessons, 100 local DSA challenges, and 30 real-traceback debugging labs—right in your browser."
        mascotSrc="/assets/illustrations/hero-mascot.jpg"
        mascotAlt="PythonLab friendly coding mascot waving next to a code editor"
        actions={
          <>
            <Button
              variant="primary"
              size="lg"
              onClick={() =>
                navigate(
                  summary.lastOpenedLesson?.id
                    ? `/learn/${summary.lastOpenedLesson.id}`
                    : '/learn'
                )
              }
            >
              <span>{summary.lastOpenedLesson ? 'Continue Learning' : 'Start Learning'}</span>
              <ArrowRight size={16} />
            </Button>
            <Button variant="secondary" size="lg" onClick={() => navigate('/playground')}>
              <TerminalSquare size={16} />
              <span>Open Playground</span>
            </Button>
          </>
        }
      />

      {/* B. Modern Stat Tiles */}
      <div className="row g-3">
        {[
          {
            label: 'Lessons Completed',
            value: `${summary.lessonsCompleted} / ${summary.totalLessons}`,
            icon: BookOpen,
            color: 'var(--color-primary)',
            bg: 'var(--color-primary-soft)',
          },
          {
            label: 'Problems Solved',
            value: `${summary.problemsSolved} / ${summary.totalProblems}`,
            icon: Code2,
            color: 'var(--color-success)',
            bg: 'var(--color-success-soft)',
          },
          {
            label: 'Coding Attempts',
            value: summary.totalSubmissions,
            icon: Target,
            color: 'var(--color-info)',
            bg: 'var(--color-info-soft)',
          },
          {
            label: 'Learning Streak',
            value: `${summary.streakDays} day${summary.streakDays === 1 ? '' : 's'}`,
            icon: Flame,
            color: 'var(--color-warning)',
            bg: 'var(--color-warning-soft)',
          },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="col-6 col-xl-3">
              <div className="pl-stat-card h-100">
                <div
                  className="pl-stat-icon"
                  style={{ backgroundColor: stat.bg, color: stat.color }}
                >
                  <Icon size={22} />
                </div>
                <div className="min-w-0">
                  <div className="text-muted-custom text-truncate" style={{ fontSize: '0.8rem', fontWeight: 500 }}>
                    {stat.label}
                  </div>
                  <div className="font-display" style={{ fontSize: '1.3rem', fontWeight: 800 }}>
                    {stat.value}
                  </div>
                </div>
              </div>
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
            label={`Curriculum Journey (${summary.completionPct}% complete)`}
          />
        </CardBody>
      </Card>

      {/* C. Continue Learning & D. Daily Challenge */}
      <div className="row g-3">
        <div className="col-12 col-lg-6">
          <Card className="h-100 pl-card-interactive">
            <CardHeader>
              <span className="d-inline-flex align-items-center gap-2" style={{ fontWeight: 700 }}>
                <Compass size={17} style={{ color: 'var(--color-primary)' }} />
                Continue Learning
              </span>
            </CardHeader>
            <CardBody className="d-flex flex-column justify-content-between gap-3">
              {summary.lastOpenedLesson ? (
                <>
                  <div>
                    <div className="d-flex align-items-center gap-2 mb-2">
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
                    <h5 className="mb-1" style={{ fontWeight: 700 }}>
                      {summary.lastOpenedLesson.title}
                    </h5>
                    <p className="mb-0 text-muted-custom" style={{ fontSize: '0.88rem' }}>
                      Pick up right where you left off with interactive examples.
                    </p>
                  </div>
                  <div>
                    <Link
                      to={`/learn/${summary.lastOpenedLesson.id}`}
                      className="pl-btn pl-btn-primary pl-btn-sm"
                    >
                      <span>Resume Lesson</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <h5 className="mb-1" style={{ fontWeight: 700 }}>
                      Ready for Lesson 1?
                    </h5>
                    <p className="mb-0 text-muted-custom" style={{ fontSize: '0.9rem' }}>
                      Start with Python Foundations and run your first live Python script in seconds.
                    </p>
                  </div>
                  <div>
                    <Link to="/learn" className="pl-btn pl-btn-primary pl-btn-sm">
                      <span>Explore Curriculum</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </>
              )}
            </CardBody>
          </Card>
        </div>

        <div className="col-12 col-lg-6">
          <Card className="h-100 pl-card-interactive">
            <CardHeader>
              <span className="d-inline-flex align-items-center gap-2" style={{ fontWeight: 700 }}>
                <Trophy size={17} style={{ color: 'var(--color-warning)' }} />
                Daily Coding Challenge
              </span>
              {summary.dailyChallenge && (
                <Badge
                  variant={
                    summary.dailyChallenge.difficulty === 'Easy'
                      ? 'success'
                      : summary.dailyChallenge.difficulty === 'Medium'
                      ? 'warning'
                      : 'error'
                  }
                >
                  {summary.dailyChallenge.difficulty}
                </Badge>
              )}
            </CardHeader>
            <CardBody className="d-flex flex-column justify-content-between gap-3">
              {summary.dailyChallenge && (
                <>
                  <div>
                    <Badge variant="neutral" className="mb-2">
                      {summary.dailyChallenge.category}
                    </Badge>
                    <h5 className="mb-1" style={{ fontWeight: 700 }}>
                      {summary.dailyChallenge.title}
                    </h5>
                    <p className="mb-0 text-muted-custom" style={{ fontSize: '0.88rem' }}>
                      {summary.dailyChallenge.description}
                    </p>
                  </div>
                  <div>
                    <Link
                      to={`/dsa/${summary.dailyChallenge.id}`}
                      className="pl-btn pl-btn-secondary pl-btn-sm"
                    >
                      <span>Solve Today’s Challenge</span>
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
              <span style={{ fontWeight: 700 }}>Recent Programs</span>
              <Link to="/workspace" style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                View all
              </Link>
            </CardHeader>
            <CardBody>
              {summary.recentFiles.length === 0 ? (
                <div className="d-flex align-items-center gap-3 py-2">
                  <img
                    src="/assets/illustrations/hero-mascot.jpg"
                    alt=""
                    width="58"
                    height="58"
                    style={{ borderRadius: 14, objectFit: 'cover', border: '1px solid var(--color-border)' }}
                  />
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>No saved programs yet</div>
                    <div className="text-muted-custom" style={{ fontSize: '0.84rem' }}>
                      Write a script in the Playground and click Save to keep it here.
                    </div>
                  </div>
                </div>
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
              <span style={{ fontWeight: 700 }}>Recommended Next Steps</span>
              <Sparkles size={16} style={{ color: 'var(--color-primary)' }} />
            </CardHeader>
            <CardBody className="d-flex flex-column gap-3">
              {summary.nextIncompleteLesson && (
                <div
                  className="p-3 d-flex align-items-center justify-content-between gap-2"
                  style={{
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--color-border)',
                    backgroundColor: 'var(--color-surface-subtle)',
                  }}
                >
                  <div>
                    <div className="text-muted-custom" style={{ fontSize: '0.76rem', fontWeight: 600 }}>
                      Next Incomplete Lesson
                    </div>
                    <div style={{ fontWeight: 700, fontSize: '0.93rem' }}>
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
                    backgroundColor: 'var(--color-surface-subtle)',
                  }}
                >
                  <div>
                    <div className="text-muted-custom" style={{ fontSize: '0.76rem', fontWeight: 600 }}>
                      Suggested DSA Problem ({summary.unattemptedProblem.category})
                    </div>
                    <div style={{ fontWeight: 700, fontSize: '0.93rem' }}>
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
