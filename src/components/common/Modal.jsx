import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { Button } from './Button';

export function Modal({ isOpen, onClose, title, children, footer }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="pl-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div className="pl-modal">
        <div className="pl-modal-header">
          <h5 className="mb-0" style={{ fontWeight: 600, fontSize: '1rem' }}>
            {title}
          </h5>
          <Button variant="ghost" size="sm" onClick={onClose} ariaLabel="Close dialog">
            <X size={16} />
          </Button>
        </div>
        <div className="pl-modal-body">{children}</div>
        {footer && <div className="pl-modal-footer">{footer}</div>}
      </div>
    </div>
  );
}
