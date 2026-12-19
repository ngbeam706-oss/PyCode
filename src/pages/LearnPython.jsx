import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Circle, Clock, ChevronRight, BookOpen } from 'lucide-react';
import { CURRICULUM_LEVELS, ALL_LESSON_SUMMARIES } from '../data/curriculum';
import { getLessonProgressMap } from '../services/lessonService';
import { Card, CardHeader, CardBody } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { ProgressBar } from '../components/common/ProgressBar';

export default function LearnPython() {
  const [progressMap, setProgressMap] = useState({});
  const [levelFilter, setLevelFilter] = useState('all');

  useEffect(() => {
    getLessonProgressMap().then(setProgressMap);
  }, []);

  const completedCount = ALL_LESSON_SUMMARIES.filter(
    (l) => progressMap[l.id]?.status === 'completed'
  ).length;

  const visibleLevels =
    levelFilter === 'all'
      ? CURRICULUM_LEVELS
      : CURRICULUM_LEVELS.filter((lvl) => lvl.id === levelFilter);

  return (
    <div className="d-flex flex-column gap-4">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
        <div>
          <h2 className="mb-1" style={{ fontSize: '1.35rem', fontWeight: 700 }}>
            Learn Python
          </h2>
          <p className="mb-0 text-muted-custom" style={{ fontSize: '0.9rem' }}>
            Structured 8-level curriculum with runnable examples and hands-on exercises.
          </p>
        </div>

        <div style={{ minWidth: 220 }}>
          <select
            className="pl-select"
            aria-label="Filter curriculum by level"
            value={levelFilter}
            onChange={(e) => setLevelFilter(e.target.value)}
          >
            <option value="all">All 8 Levels ({ALL_LESSON_SUMMARIES.length} lessons)</option>
            {CURRICULUM_LEVELS.map((lvl) => (
              <option key={lvl.id} value={lvl.id}>
                Level {lvl.number}: {lvl.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <Card>
        <CardBody>
          <ProgressBar
            value={completedCount}
            max={ALL_LESSON_SUMMARIES.length}
            variant="success"
            label={`Overall Curriculum Progress (${completedCount} / ${ALL_LESSON_SUMMARIES.length} lessons completed)`}
          />
        </CardBody>
      </Card>

      <div className="d-flex flex-column gap-3">
        {visibleLevels.map((level) => {
          const levelDone = level.lessons.filter(
            (l) => progressMap[l.id]?.status === 'completed'
          ).length;

          return (
            <Card key={level.id}>
              <CardHeader>
                <div>
                  <div className="d-flex align-items-center gap-2">
                    <Badge variant="primary">Level {level.number}</Badge>
                    <h3 className="mb-0" style={{ fontSize: '1.05rem', fontWeight: 600 }}>
                      {level.title}
                    </h3>
                  </div>
                  <div className="text-muted-custom mt-1" style={{ fontSize: '0.84rem' }}>
                    {level.description}
                  </div>
                </div>
                <Badge variant={levelDone === level.lessons.length ? 'success' : 'neutral'}>
                  {levelDone}/{level.lessons.length} done
                </Badge>
              </CardHeader>

              <div className="list-group list-group-flush">
                {level.lessons.map((lesson) => {
                  const status = progressMap[lesson.id]?.status;
                  const isDone = status === 'completed';
                  return (
                    <Link
                      key={lesson.id}
                      to={`/learn/${lesson.id}`}
                      className="list-group-item list-group-item-action d-flex align-items-center justify-content-between gap-3 px-3 py-3"
                      style={{
                        backgroundColor: 'var(--color-surface)',
                        color: 'var(--color-text)',
                        borderColor: 'var(--color-border)',
                        textDecoration: 'none',
                      }}
                    >
                      <div className="d-flex align-items-center gap-3 min-w-0">
                        {isDone ? (
                          <CheckCircle2 size={18} style={{ color: 'var(--color-success)', flexShrink: 0 }} />
                        ) : (
                          <Circle size={18} style={{ color: 'var(--color-muted)', flexShrink: 0 }} />
                        )}
                        <div className="min-w-0">
                          <div className="fw-semibold text-truncate" style={{ fontSize: '0.94rem' }}>
                            {lesson.title}
                          </div>
                          <div className="d-flex align-items-center gap-2 text-muted-custom" style={{ fontSize: '0.78rem' }}>
                            <BookOpen size={12} />
                            <span>{lesson.topic}</span>
                            <span>·</span>
                            <Clock size={12} />
                            <span>{lesson.estimatedMinutes} min</span>
                          </div>
                        </div>
                      </div>
                      <ChevronRight size={16} style={{ color: 'var(--color-muted)', flexShrink: 0 }} />
                    </Link>
                  );
                })}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
