import React from 'react';

export function Badge({ children, variant = 'neutral', className = '' }) {
  return <span className={`pl-badge pl-badge-${variant} ${className}`.trim()}>{children}</span>;
}
