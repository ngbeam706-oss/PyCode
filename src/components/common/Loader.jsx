import React from 'react';
import { Loader2 } from 'lucide-react';

export function Loader({ label = 'Loading...', size = 20 }) {
  return (
    <div className="d-inline-flex align-items-center gap-2 text-muted-custom" role="status">
      <Loader2 size={size} className="pl-spin" />
      {label && <span style={{ fontSize: '0.88rem' }}>{label}</span>}
    </div>
  );
}
