import React from 'react';

export function PageHero({
  eyebrow,
  eyebrowIcon: EyebrowIcon,
  title,
  subtitle,
  actions,
  mascotSrc,
  mascotAlt = 'PythonLab mascot',
  tone = 'indigo', // 'indigo' | 'mint' | 'amber' | 'coral'
}) {
  return (
    <section className={`pl-hero pl-hero-${tone}`}>
      <div className="pl-hero-content">
        {eyebrow && (
          <div className="pl-hero-eyebrow">
            {EyebrowIcon && <EyebrowIcon size={14} />}
            <span>{eyebrow}</span>
          </div>
        )}
        <h2 className="pl-hero-title">{title}</h2>
        {subtitle && <p className="pl-hero-subtitle">{subtitle}</p>}
        {actions && (
          <div className="pl-hero-actions d-flex flex-wrap align-items-center gap-2">
            {actions}
          </div>
        )}
      </div>

      {mascotSrc && (
        <div className="pl-hero-mascot-wrap">
          <img
            src={mascotSrc}
            alt={mascotAlt}
            className="pl-hero-mascot-img"
            loading="eager"
          />
        </div>
      )}
    </section>
  );
}
