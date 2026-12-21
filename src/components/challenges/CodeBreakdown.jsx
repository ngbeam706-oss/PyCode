import React, { useMemo, useState } from 'react';
import {
  Workflow,
  KeyRound,
  ListOrdered,
  Cpu,
  Layers,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { analyzePythonCode } from '../../utils/codeAnalyzer';
import { Card, CardHeader, CardBody } from '../common/Card';
import { Badge } from '../common/Badge';
import { Tabs } from '../common/Tabs';

const ROLE_VARIANT = {
  Function: 'primary',
  Import: 'info',
  Loop: 'warning',
  Condition: 'info',
  Return: 'success',
  Output: 'success',
  Input: 'info',
  'State Update': 'neutral',
  Comment: 'neutral',
  Statement: 'neutral',
};

export function CodeBreakdown({
  problem,
  userCode,
  isAccepted = false,
}) {
  const hasDistinctUserCode =
    isAccepted && userCode && userCode.trim() !== (problem?.solution || '').trim();

  const [sourceMode, setSourceMode] = useState(isAccepted ? 'user' : 'solution');
  const [activeTab, setActiveTab] = useState('structure');
  const [selectedKeyword, setSelectedKeyword] = useState(null);

  const codeToAnalyze =
    sourceMode === 'user' && isAccepted ? userCode : problem?.solution || userCode || '';

  const analysis = useMemo(
    () => analyzePythonCode(codeToAnalyze, problem),
    [codeToAnalyze, problem]
  );

  const activeKw =
    analysis.detectedKeywords.find((k) => k.token === selectedKeyword) ||
    analysis.detectedKeywords[0] ||
    null;

  return (
    <Card className="mt-2">
      <CardHeader>
        <div className="d-flex flex-wrap align-items-center gap-2">
          <Sparkles size={18} style={{ color: 'var(--color-primary)' }} />
          <span style={{ fontWeight: 700, fontSize: '1rem' }}>
            Code Structure & Keyword Breakdown
          </span>
          {isAccepted && (
            <Badge variant="success">
              <CheckCircle2 size={12} />
              <span>Unlocked on Completion</span>
            </Badge>
          )}
        </div>

        {hasDistinctUserCode && (
          <div className="d-flex align-items-center gap-1">
            <button
              type="button"
              className={`pl-pill-btn ${sourceMode === 'user' ? 'active' : ''}`}
              onClick={() => {
                setSourceMode('user');
                setSelectedKeyword(null);
              }}
            >
              Your Code
            </button>
            <button
              type="button"
              className={`pl-pill-btn ${sourceMode === 'solution' ? 'active' : ''}`}
              onClick={() => {
                setSourceMode('solution');
                setSelectedKeyword(null);
              }}
            >
              Reference Solution
            </button>
          </div>
        )}
      </CardHeader>

      <div className="px-3 pt-2">
        <Tabs
          activeTab={activeTab}
          onChange={setActiveTab}
          tabs={[
            { id: 'structure', label: 'Code Structure & Flow', icon: Workflow },
            {
              id: 'keywords',
              label: 'Keywords & Built-ins',
              icon: KeyRound,
              badge: analysis.detectedKeywords.length,
            },
            {
              id: 'lines',
              label: 'Line-by-Line Walkthrough',
              icon: ListOrdered,
              badge: analysis.lineBreakdown.length,
            },
          ]}
        />
      </div>

      <CardBody>
        {/* Tab 1: Structure & Architecture */}
        {activeTab === 'structure' && (
          <div className="d-flex flex-column gap-3">
            <div className="row g-3">
              <div className="col-12 col-md-4">
                <div
                  className="p-3 h-100"
                  style={{
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'var(--color-surface-subtle)',
                    border: '1px solid var(--color-border)',
                  }}
                >
                  <div className="d-flex align-items-center gap-2 text-muted-custom mb-1" style={{ fontSize: '0.78rem', fontWeight: 700 }}>
                    <Cpu size={14} />
                    <span>ALGORITHMIC PATTERN</span>
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>
                    {analysis.pattern}
                  </div>
                </div>
              </div>

              <div className="col-12 col-md-4">
                <div
                  className="p-3 h-100"
                  style={{
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'var(--color-surface-subtle)',
                    border: '1px solid var(--color-border)',
                  }}
                >
                  <div className="d-flex align-items-center gap-2 text-muted-custom mb-1" style={{ fontSize: '0.78rem', fontWeight: 700 }}>
                    <Layers size={14} />
                    <span>COMPLEXITY TARGET</span>
                  </div>
                  <div className="d-flex flex-wrap gap-2 mt-1">
                    <Badge variant="info">Time: {problem?.timeComplexity || '—'}</Badge>
                    <Badge variant="info">Space: {problem?.spaceComplexity || '—'}</Badge>
                  </div>
                </div>
              </div>

              <div className="col-12 col-md-4">
                <div
                  className="p-3 h-100"
                  style={{
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'var(--color-surface-subtle)',
                    border: '1px solid var(--color-border)',
                  }}
                >
                  <div className="text-muted-custom mb-1" style={{ fontSize: '0.78rem', fontWeight: 700 }}>
                    ENTRY POINT & SIZE
                  </div>
                  <div className="font-mono" style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                    {analysis.functions[0] || 'Top-level script'}
                  </div>
                  <div className="text-muted-custom" style={{ fontSize: '0.78rem' }}>
                    {analysis.totalLines} executable lines
                  </div>
                </div>
              </div>
            </div>

            {problem?.explanation && (
              <div
                className="p-3"
                style={{
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'var(--color-primary-soft)',
                  fontSize: '0.9rem',
                }}
              >
                <strong>Core Strategy: </strong>
                {problem.explanation}
              </div>
            )}

            <div>
              <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: 8 }}>
                Data Structures & Building Blocks Used
              </div>
              {analysis.dataStructures.length === 0 ? (
                <div className="text-muted-custom" style={{ fontSize: '0.86rem' }}>
                  Uses scalar variables and direct arithmetic/control flow.
                </div>
              ) : (
                <div className="row g-2">
                  {analysis.dataStructures.map((ds) => (
                    <div key={ds.label} className="col-12 col-md-6">
                      <div
                        className="p-2 px-3 d-flex flex-column"
                        style={{
                          borderRadius: 'var(--radius-sm)',
                          border: '1px solid var(--color-border)',
                          backgroundColor: 'var(--color-surface)',
                        }}
                      >
                        <span style={{ fontWeight: 700, fontSize: '0.88rem' }}>{ds.label}</span>
                        <span className="text-muted-custom" style={{ fontSize: '0.82rem' }}>
                          {ds.purpose}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 2: Interactive Keyword Explorer */}
        {activeTab === 'keywords' && (
          <div className="d-flex flex-column gap-3">
            <div className="d-flex flex-wrap gap-2">
              {analysis.detectedKeywords.map((kw) => {
                const isActive = activeKw?.token === kw.token;
                return (
                  <button
                    key={kw.token}
                    type="button"
                    className={`pl-pill-btn font-mono ${isActive ? 'active' : ''}`}
                    onClick={() => setSelectedKeyword(kw.token)}
                  >
                    {kw.token}
                  </button>
                );
              })}
            </div>

            {activeKw && (
              <div
                className="p-3"
                style={{
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-primary)',
                  backgroundColor: 'var(--color-surface-subtle)',
                }}
              >
                <div className="d-flex align-items-center gap-2 mb-2">
                  <code style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--color-primary)' }}>
                    {activeKw.token}
                  </code>
                  <Badge variant="primary">{activeKw.kind}</Badge>
                  <span style={{ fontWeight: 600, fontSize: '0.92rem' }}>{activeKw.summary}</span>
                </div>
                <div className="d-flex flex-column gap-1" style={{ fontSize: '0.88rem' }}>
                  <div>
                    <strong>How it works:</strong> {activeKw.howItWorks}
                  </div>
                  <div>
                    <strong>How it helps here:</strong> {activeKw.howItHelps}
                  </div>
                </div>
              </div>
            )}

            <div className="row g-2">
              {analysis.detectedKeywords.map((kw) => (
                <div key={kw.token} className="col-12 col-md-6">
                  <div
                    className="p-2 px-3 h-100"
                    style={{
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--color-border)',
                      fontSize: '0.83rem',
                    }}
                  >
                    <div className="d-flex align-items-center justify-content-between mb-1">
                      <code style={{ fontWeight: 700 }}>{kw.token}</code>
                      <Badge variant="neutral">{kw.kind}</Badge>
                    </div>
                    <div className="text-muted-custom">{kw.howItHelps}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Line-by-Line Walkthrough */}
        {activeTab === 'lines' && (
          <div className="d-flex flex-column gap-2">
            {analysis.lineBreakdown.map((item) => (
              <div
                key={item.lineNumber}
                className="p-2 px-3 d-flex flex-column gap-1"
                style={{
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--color-border)',
                  backgroundColor: 'var(--color-surface-subtle)',
                  marginLeft: Math.min(item.indentLevel * 14, 42),
                }}
              >
                <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
                  <div className="d-flex align-items-center gap-2 min-w-0">
                    <span className="text-muted-custom font-mono" style={{ fontSize: '0.75rem' }}>
                      L{item.lineNumber}
                    </span>
                    <code
                      className="text-truncate"
                      style={{
                        fontSize: '0.83rem',
                        color: 'var(--color-primary)',
                        background: 'transparent',
                      }}
                    >
                      {item.trimmed}
                    </code>
                  </div>
                  <Badge variant={ROLE_VARIANT[item.role] || 'neutral'}>{item.role}</Badge>
                </div>
                <div style={{ fontSize: '0.84rem' }}>{item.explanation}</div>
              </div>
            ))}
          </div>
        )}
      </CardBody>
    </Card>
  );
}
