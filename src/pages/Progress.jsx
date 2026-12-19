import React, { useEffect, useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { Trash2, CheckCircle2, Clock } from 'lucide-react';
import { getProgressSummary } from '../services/progressService';
import { resetAllProgress } from '../services/database';
import { useToast } from '../hooks/useToast';
import { Card, CardHeader, CardBody } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { ProgressBar } from '../components/common/ProgressBar';
import { Modal } from '../components/common/Modal';
import { Loader } from '../components/common/Loader';

export default function Progress() {
  const { addToast } = useToast();
  const [summary, setSummary] = useState(null);
  const [showResetModal, setShowResetModal] = useState(false);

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
        <Loader label="Calculating progress..." />
      </div>
    );
  }

  const handleResetProgress = async () => {
    await resetAllProgress();
    await load();
    setShowResetModal(false);
    addToast('All local learning progress has been reset.', 'info');
  };

  return (
    <div className="d-flex flex-column gap-4">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
        <div>
          <h2 className="mb-1" style={{ fontSize: '1.35rem', fontWeight: 700 }}>
            My Progress
          </h2>
          <p className="mb-0 text-muted-custom" style={{ fontSize: '0.9rem' }}>
            Real learning analytics recorded locally in your browser.
          </p>
        </div>
        <Button variant="danger" size="sm" onClick={() => setShowResetModal(true)}>
          <Trash2 size={14} />
          <span>Reset Progress</span>
        </Button>
      </div>

      {/* Top Metrics */}
      <div className="row g-3">
        {[
          { label: 'Lessons Completed', value: `${summary.lessonsCompleted} / ${summary.totalLessons}` },
          { label: 'Challenges Solved', value: `${summary.problemsSolved} / ${summary.totalProblems}` },
          { label: 'Test Accuracy', value: `${summary.accuracyPct}%` },
          { label: 'Est. Time Spent', value: `${summary.estimatedMinutes} min` },
        ].map((m) => (
          <div key={m.label} className="col-6 col-lg-3">
            <Card>
              <CardBody>
                <div className="text-muted-custom" style={{ fontSize: '0.8rem' }}>
                  {m.label}
                </div>
                <div style={{ fontSize: '1.35rem', fontWeight: 700 }}>{m.value}</div>
              </CardBody>
            </Card>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="row g-3">
        <div className="col-12 col-lg-7">
          <Card className="h-100">
            <CardHeader>
              <span style={{ fontWeight: 600 }}>Weekly Activity (Last 7 Days)</span>
            </CardHeader>
            <CardBody style={{ height: 260 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={summary.weeklyActivity}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis dataKey="day" stroke="var(--color-muted)" fontSize={12} />
                  <YAxis allowDecimals={false} stroke="var(--color-muted)" fontSize={12} />
                  <Tooltip />
                  <Bar dataKey="activities" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardBody>
          </Card>
        </div>

        <div className="col-12 col-lg-5">
          <Card className="h-100">
            <CardHeader>
              <span style={{ fontWeight: 600 }}>Difficulty Performance</span>
            </CardHeader>
            <CardBody className="d-flex flex-column gap-3">
              {summary.difficultyBreakdown.map((d) => (
                <ProgressBar
                  key={d.difficulty}
                  value={d.solved}
                  max={d.total}
                  variant={d.difficulty === 'Easy' ? 'success' : 'primary'}
                  label={`${d.difficulty}: ${d.solved} / ${d.total} solved`}
                />
              ))}
            </CardBody>
          </Card>
        </div>
      </div>

      {/* Topic-wise Completion */}
      <Card>
        <CardHeader>
          <span style={{ fontWeight: 600 }}>Curriculum Level Completion</span>
        </CardHeader>
        <CardBody>
          <div className="row g-3">
            {summary.levelBreakdown.map((lvl) => (
              <div key={lvl.name} className="col-12 col-md-6">
                <ProgressBar
                  value={lvl.completed}
                  max={lvl.total}
                  label={`${lvl.name}: ${lvl.title} (${lvl.completed}/${lvl.total})`}
                />
              </div>
            ))}
          </div>
        </CardBody>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <span style={{ fontWeight: 600 }}>Recent Activity</span>
        </CardHeader>
        <CardBody>
          {summary.recentActivities.length === 0 ? (
            <p className="mb-0 text-muted-custom" style={{ fontSize: '0.88rem' }}>
              No recorded activity yet. Complete a lesson or solve a problem to see your timeline.
            </p>
          ) : (
            <div className="d-flex flex-column gap-2">
              {summary.recentActivities.map((act) => (
                <div
                  key={act.id}
                  className="d-flex align-items-center justify-content-between px-2 py-2"
                  style={{ borderBottom: '1px solid var(--color-border)', fontSize: '0.86rem' }}
                >
                  <div className="d-flex align-items-center gap-2">
                    <CheckCircle2 size={15} style={{ color: 'var(--color-primary)' }} />
                    <span>{act.label}</span>
                  </div>
                  <span className="d-inline-flex align-items-center gap-1 text-muted-custom" style={{ fontSize: '0.78rem' }}>
                    <Clock size={12} />
                    {new Date(act.timestamp).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </CardBody>
      </Card>

      {/* Reset Confirmation */}
      <Modal
        isOpen={showResetModal}
        onClose={() => setShowResetModal(false)}
        title="Reset All Learning Progress?"
        footer={
          <>
            <Button variant="secondary" onClick={() => setShowResetModal(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleResetProgress}>
              Yes, Reset Progress
            </Button>
          </>
        }
      >
        <p className="mb-0">
          This will permanently erase your completed lessons, DSA submissions, streaks, and activity logs from this browser. Saved workspace files will be kept.
        </p>
      </Modal>
    </div>
  );
}
