import React from 'react';

export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div
      className="d-flex flex-column align-items-center justify-content-center text-center py-5 px-3"
      style={{ gap: 10 }}
    >
      {Icon && (
        <div
          className="d-flex align-items-center justify-content-center"
          style={{
            width: 48,
            height: 48,
            borderRadius: '12px',
            backgroundColor: 'var(--color-primary-soft)',
            color: 'var(--color-primary)',
          }}
        >
          <Icon size={24} />
        </div>
      )}
      <h6 className="mb-0" style={{ fontWeight: 600 }}>
        {title}
      </h6>
      {description && (
        <p className="mb-0 text-muted-custom" style={{ maxWidth: 400, fontSize: '0.88rem' }}>
          {description}
        </p>
      )}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}
