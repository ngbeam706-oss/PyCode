import React, { useState } from 'react';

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
  const [bouncing, setBouncing] = useState(false);

  const handleMascotClick = () => {
    setBouncing(true);
    setTimeout(() => setBouncing(false), 680);
  };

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
        <div
          className={`pl-hero-mascot-wrap ${bouncing ? 'bouncing' : ''}`}
          onClick={handleMascotClick}
          title="Click mascot to bounce!"
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') handleMascotClick();
          }}
        >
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
