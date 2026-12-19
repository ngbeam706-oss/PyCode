import React, { useState } from 'react';
import { Terminal, AlertTriangle, Keyboard, Info, Trash2 } from 'lucide-react';
import { EXECUTION_STATUS } from '../../engine/pyodideLoader';
import { Tabs } from '../common/Tabs';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';

export function getStatusBadgeVariant(status) {
  switch (status) {
    case EXECUTION_STATUS.COMPLETED:
      return 'success';
    case EXECUTION_STATUS.ERROR:
    case EXECUTION_STATUS.TIMED_OUT:
      return 'error';
    case EXECUTION_STATUS.RUNNING:
    case EXECUTION_STATUS.INITIALISING:
      return 'info';
    case EXECUTION_STATUS.STOPPED:
      return 'warning';
    default:
      return 'neutral';
  }
}

export function OutputConsole({
  status = EXECUTION_STATUS.READY,
  stdout = '',
  stderr = '',
  error = null,
  durationMs = null,
  inputText = '',
  onInputChange,
  onClear,
  showInputTab = true,
  minHeight = 180,
}) {
  const [activeTab, setActiveTab] = useState('output');

  const tabs = [
    { id: 'output', label: 'Output', icon: Terminal },
    {
      id: 'errors',
      label: 'Errors',
      icon: AlertTriangle,
      badge: stderr || error ? '1' : null,
    },
    ...(showInputTab ? [{ id: 'input', label: 'Input (stdin)', icon: Keyboard }] : []),
    { id: 'details', label: 'Execution Details', icon: Info },
  ];

  const effectiveTab =
    activeTab === 'output' && !stdout && (stderr || error) ? 'errors' : activeTab;

  return (
    <div className="pl-card d-flex flex-column">
      <div className="d-flex flex-wrap align-items-center justify-content-between px-3 pt-2 gap-2">
        <Tabs tabs={tabs} activeTab={effectiveTab} onChange={setActiveTab} />
        <div className="d-flex align-items-center gap-2 pb-1">
          <Badge variant={getStatusBadgeVariant(status)}>{status}</Badge>
          {durationMs !== null && (
            <span className="text-muted-custom" style={{ fontSize: '0.78rem' }}>
              {durationMs} ms
            </span>
          )}
          {onClear && (
            <Button variant="ghost" size="sm" onClick={onClear} title="Clear output" ariaLabel="Clear output">
              <Trash2 size={14} />
            </Button>
          )}
        </div>
      </div>

      <div className="p-3" style={{ minHeight }}>
        {effectiveTab === 'output' && (
          <div className="pl-console" style={{ minHeight: minHeight - 24 }}>
            {stdout ? stdout : <span style={{ color: '#94A3B8' }}>Program output will appear here.</span>}
          </div>
        )}

        {effectiveTab === 'errors' && (
          <div className="d-flex flex-column gap-3">
            {stderr || error ? (
              <>
                <div
                  className="pl-console"
                  style={{
                    minHeight: 90,
                    borderLeft: '3px solid var(--color-error)',
                    color: '#FCA5A5',
                  }}
                >
                  {stderr || error?.traceback || error?.message}
                </div>
                {error?.explanation && (
                  <div
                    className="p-3"
                    style={{
                      borderRadius: 'var(--radius-sm)',
                      backgroundColor: 'var(--color-error-soft)',
                      border: '1px solid var(--color-border)',
                      fontSize: '0.86rem',
                    }}
                  >
                    <div style={{ fontWeight: 600, marginBottom: 4 }}>
                      {error.errorType}
                      {error.line ? ` (Line ${error.line})` : ''}: {error.message}
                    </div>
                    <div>
                      <strong>What happened:</strong> {error.explanation.what}
                    </div>
                    <div>
                      <strong>Why:</strong> {error.explanation.why}
                    </div>
                    <div>
                      <strong>How to fix:</strong> {error.explanation.fix}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="text-muted-custom" style={{ fontSize: '0.88rem' }}>
                No errors recorded for the latest run.
              </div>
            )}
          </div>
        )}

        {effectiveTab === 'input' && showInputTab && (
          <div>
            <label htmlFor="pl-stdin-input" className="form-label" style={{ fontSize: '0.82rem', fontWeight: 500 }}>
              Pre-supplied stdin lines (one line per <code>input()</code> call)
            </label>
            <textarea
              id="pl-stdin-input"
              className="pl-textarea font-mono"
              rows={4}
              placeholder={'Vinay\n23'}
              value={inputText}
              onChange={(e) => onInputChange?.(e.target.value)}
            />
          </div>
        )}

        {effectiveTab === 'details' && (
          <div className="row g-2" style={{ fontSize: '0.86rem' }}>
            <div className="col-sm-4">
              <div className="text-muted-custom">Status</div>
              <div style={{ fontWeight: 600 }}>{status}</div>
            </div>
            <div className="col-sm-4">
              <div className="text-muted-custom">Duration</div>
              <div style={{ fontWeight: 600 }}>{durationMs !== null ? `${durationMs} ms` : '—'}</div>
            </div>
            <div className="col-sm-4">
              <div className="text-muted-custom">Runtime</div>
              <div style={{ fontWeight: 600 }}>Pyodide WebAssembly (Web Worker)</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
