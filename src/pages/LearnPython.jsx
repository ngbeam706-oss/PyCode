import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Circle, Clock, ChevronRight, BookOpen, GraduationCap } from 'lucide-react';
import { CURRICULUM_LEVELS, ALL_LESSON_SUMMARIES } from '../data/curriculum';
import { getLessonProgressMap } from '../services/lessonService';
import { PageHero } from '../components/common/PageHero';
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
      <PageHero
        tone="mint"
        eyebrow={`8 Levels · ${ALL_LESSON_SUMMARIES.length} Interactive Lessons`}
        eyebrowIcon={GraduationCap}
        title="Learn Python from Zero to Mastery"
        subtitle="Every lesson pairs a clear mental model, step-by-step execution trace, two real-time production examples, and a live browser Python editor."
        mascotSrc="/assets/illustrations/learn-mascot.jpg"
        mascotAlt="PythonLab mascot reading an interactive Python book"
      />

      {/* Interactive Level Pill Filter */}
      <div className="d-flex flex-wrap align-items-center gap-2">
        <button
          type="button"
          className={`pl-pill-btn ${levelFilter === 'all' ? 'active' : ''}`}
          onClick={() => setLevelFilter('all')}
        >
          All Levels ({ALL_LESSON_SUMMARIES.length})
        </button>
        {CURRICULUM_LEVELS.map((lvl) => (
          <button
            key={lvl.id}
            type="button"
            className={`pl-pill-btn ${levelFilter === lvl.id ? 'active' : ''}`}
            onClick={() => setLevelFilter(lvl.id)}
          >
            L{lvl.number}: {lvl.title.replace('Python ', '')}
          </button>
        ))}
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
                  <div className="d-flex align-items-center gap-2 flex-wrap">
                    <Badge variant="primary">Level {level.number}</Badge>
                    <h3 className="mb-0" style={{ fontSize: '1.08rem', fontWeight: 700 }}>
                      {level.title}
                    </h3>
                  </div>
                  <div className="text-muted-custom mt-1" style={{ fontSize: '0.85rem' }}>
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
                          <CheckCircle2 size={19} style={{ color: 'var(--color-success)', flexShrink: 0 }} />
                        ) : (
                          <Circle size={19} style={{ color: 'var(--color-muted)', flexShrink: 0 }} />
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
