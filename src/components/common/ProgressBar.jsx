import React from 'react';

export function ProgressBar({ value = 0, max = 100, variant = 'primary', label }) {
  const pct = max > 0 ? Math.min(100, Math.max(0, Math.round((value / max) * 100))) : 0;
  return (
    <div>
      {label && (
        <div className="d-flex justify-content-between align-items-center mb-1" style={{ fontSize: '0.82rem' }}>
          <span className="text-muted-custom">{label}</span>
          <span style={{ fontWeight: 600 }}>{pct}%</span>
        </div>
      )}
      <div
        className="pl-progress-track"
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className={`pl-progress-fill ${variant === 'success' ? 'success' : ''}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
