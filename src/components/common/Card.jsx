import React from 'react';

export function Card({ children, className = '', style }) {
  return (
    <div className={`pl-card ${className}`.trim()} style={style}>
      {children}
    </div>
  );
}

export function CardHeader({ children, className = '' }) {
  return <div className={`pl-card-header ${className}`.trim()}>{children}</div>;
}

export function CardBody({ children, className = '', style }) {
  return (
    <div className={`pl-card-body ${className}`.trim()} style={style}>
      {children}
    </div>
  );
}
