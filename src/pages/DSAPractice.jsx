import React, { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Circle, Clock, Search, ChevronRight } from 'lucide-react';
import { ALL_PROBLEMS, DSA_CATEGORIES } from '../data/exercises';
import { getChallengeProgressMap } from '../services/challengeService';
import { Card, CardBody } from '../components/common/Card';
import { Badge } from '../components/common/Badge';

const DIFF_VARIANT = {
  Easy: 'success',
  Medium: 'warning',
  Hard: 'error',
};

export default function DSAPractice() {
  const [progressMap, setProgressMap] = useState({});
  const [category, setCategory] = useState('All');
  const [difficulty, setDifficulty] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    getChallengeProgressMap().then(setProgressMap);
  }, []);

  const filtered = useMemo(() => {
    return ALL_PROBLEMS.filter((p) => {
      if (category !== 'All' && p.category !== category) return false;
      if (difficulty !== 'All' && p.difficulty !== difficulty) return false;
      const st = progressMap[p.id]?.status || 'todo';
      if (statusFilter === 'Solved' && st !== 'solved') return false;
      if (statusFilter === 'Attempted' && st !== 'attempted') return false;
      if (statusFilter === 'Todo' && st !== 'todo') return false;
      if (
        search.trim() &&
        !p.title.toLowerCase().includes(search.trim().toLowerCase()) &&
        !p.category.toLowerCase().includes(search.trim().toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [category, difficulty, statusFilter, search, progressMap]);

  const solvedCount = ALL_PROBLEMS.filter(
    (p) => progressMap[p.id]?.status === 'solved'
  ).length;

  return (
    <div className="d-flex flex-column gap-4">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
        <div>
          <h2 className="mb-1" style={{ fontSize: '1.35rem', fontWeight: 700 }}>
            DSA Practice
          </h2>
          <p className="mb-0 text-muted-custom" style={{ fontSize: '0.9rem' }}>
            Solve static coding challenges evaluated locally in your browser.
          </p>
        </div>
        <Badge variant="primary">
          {solvedCount} / {ALL_PROBLEMS.length} Solved
        </Badge>
      </div>

      {/* Filters */}
      <Card>
        <CardBody>
          <div className="row g-2">
            <div className="col-12 col-md-4">
              <div className="position-relative">
                <Search
                  size={15}
                  style={{
                    position: 'absolute',
                    left: 10,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--color-muted)',
                  }}
                />
                <input
                  type="search"
                  className="pl-input"
                  style={{ paddingLeft: 32 }}
                  placeholder="Search problems..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>
            <div className="col-6 col-md-3">
              <select
                className="pl-select"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                aria-label="Filter by category"
              >
                {DSA_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === 'All' ? 'All Categories' : cat}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-6 col-md-2">
              <select
                className="pl-select"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                aria-label="Filter by difficulty"
              >
                <option value="All">All Levels</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
            <div className="col-12 col-md-3">
              <select
                className="pl-select"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                aria-label="Filter by status"
              >
                <option value="All">All Statuses</option>
                <option value="Solved">Solved</option>
                <option value="Attempted">Attempted</option>
                <option value="Todo">Not Attempted</option>
              </select>
            </div>
          </div>
        </CardBody>
      </Card>

      {/* Problem List */}
      <Card>
        <div className="table-responsive">
          <table className="table table-hover mb-0 align-middle" style={{ color: 'var(--color-text)' }}>
            <thead>
              <tr style={{ borderColor: 'var(--color-border)', fontSize: '0.82rem' }}>
                <th className="px-3 py-3">Status</th>
                <th className="py-3">Problem</th>
                <th className="py-3">Category</th>
                <th className="py-3">Difficulty</th>
                <th className="py-3">Tests</th>
                <th className="px-3 py-3 text-end">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-4 text-muted-custom">
                    No problems match your filters.
                  </td>
                </tr>
              ) : (
                filtered.map((p) => {
                  const prog = progressMap[p.id];
                  const isSolved = prog?.status === 'solved';
                  const isAttempted = prog?.status === 'attempted';
                  return (
                    <tr key={p.id} style={{ borderColor: 'var(--color-border)' }}>
                      <td className="px-3">
                        {isSolved ? (
                          <CheckCircle2 size={18} style={{ color: 'var(--color-success)' }} title="Solved" />
                        ) : isAttempted ? (
                          <Clock size={18} style={{ color: 'var(--color-warning)' }} title="Attempted" />
                        ) : (
                          <Circle size={18} style={{ color: 'var(--color-muted)' }} title="Not attempted" />
                        )}
                      </td>
                      <td>
                        <Link
                          to={`/dsa/${p.id}`}
                          className="fw-semibold"
                          style={{ color: 'var(--color-text)', textDecoration: 'none' }}
                        >
                          {p.title}
                        </Link>
                      </td>
                      <td>
                        <Badge variant="neutral">{p.category}</Badge>
                      </td>
                      <td>
                        <Badge variant={DIFF_VARIANT[p.difficulty] || 'neutral'}>
                          {p.difficulty}
                        </Badge>
                      </td>
                      <td className="text-muted-custom" style={{ fontSize: '0.84rem' }}>
                        {p.testCases.length} local tests
                      </td>
                      <td className="px-3 text-end">
                        <Link to={`/dsa/${p.id}`} className="pl-btn pl-btn-secondary pl-btn-sm">
                          <span>Solve</span>
                          <ChevronRight size={14} />
                        </Link>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
