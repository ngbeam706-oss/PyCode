import React from 'react';

export function EmptyState({ icon: Icon, imageSrc, imageAlt = '', title, description, action }) {
  return (
    <div
      className="d-flex flex-column align-items-center justify-content-center text-center py-5 px-3"
      style={{ gap: 12 }}
    >
      {imageSrc ? (
        <div
          style={{
            width: 112,
            height: 112,
            borderRadius: '20px',
            overflow: 'hidden',
            border: '1px solid var(--color-border)',
            boxShadow: 'var(--shadow-sm)',
            backgroundColor: 'var(--color-surface)',
          }}
        >
          <img
            src={imageSrc}
            alt={imageAlt}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
      ) : (
        Icon && (
          <div
            className="d-flex align-items-center justify-content-center"
            style={{
              width: 54,
              height: 54,
              borderRadius: '16px',
              backgroundColor: 'var(--color-primary-soft)',
              color: 'var(--color-primary)',
            }}
          >
            <Icon size={26} />
          </div>
        )
      )}
      <h5 className="mb-0" style={{ fontWeight: 700 }}>
        {title}
      </h5>
      {description && (
        <p className="mb-0 text-muted-custom" style={{ maxWidth: 420, fontSize: '0.9rem' }}>
          {description}
        </p>
      )}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}
