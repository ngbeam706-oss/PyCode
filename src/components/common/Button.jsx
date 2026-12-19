import React from 'react';

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  className = '',
  disabled = false,
  onClick,
  title,
  ariaLabel,
  ...rest
}) {
  const sizeClass = size === 'sm' ? 'pl-btn-sm' : size === 'lg' ? 'pl-btn-lg' : '';
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      title={title}
      aria-label={ariaLabel}
      className={`pl-btn pl-btn-${variant} ${sizeClass} ${className}`.trim()}
      {...rest}
    >
      {children}
    </button>
  );
}
