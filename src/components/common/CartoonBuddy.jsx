import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

const PYTHON_JOKES = [
  'Why did the Python programmer wear glasses? Because they could not C#!',
  'I tried to catch a KeyError... turns out I did not have the right keys!',
  'Why do Python devs love nature? No semicolons, just clean indentation!',
  'What is a snake’s favorite data structure? A linked list—no legs needed!',
  'Why was the list comprehension so fast? It skipped all the extra loops!',
  'I put a mutable default argument in my function... now all my bugs have friends!',
];

const ROUTE_QUIPS = [
  { prefix: '/debugging', text: 'Bug Detective mode! Click me anytime for a cheer or Python joke!' },
  { prefix: '/dsa', text: 'DSA time! Keep an eye on time complexity—you have got this!' },
  { prefix: '/learn', text: 'Every lesson levels up your Python superpowers!' },
  { prefix: '/playground', text: 'Experiment freely in the Playground—mistakes are how pros learn!' },
  { prefix: '/progress', text: 'Look at that progress! Keep the streak alive!' },
];

const SPARKLE_EMOJIS = ['✨', '🎉', '⭐', '🐍', '💡', '🎵'];

export function CartoonBuddy() {
  const location = useLocation();
  const [minimized, setMinimized] = useState(false);
  const [bubbleOpen, setBubbleOpen] = useState(true);
  const [mood, setMood] = useState('idle');
  const [message, setMessage] = useState(
    'Hey coder! I am PyBuddy. Click me to dance, laugh, or celebrate!'
  );
  const [particles, setParticles] = useState([]);
  const jokeIdxRef = useRef(0);
  const timerRef = useRef(null);

  useEffect(() => {
    const match = ROUTE_QUIPS.find((r) => location.pathname.startsWith(r.prefix));
    if (match) {
      setMessage(match.text);
    } else {
      setMessage('Hey coder! I am PyBuddy. Click me for a dance or Python joke!');
    }
  }, [location.pathname]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const spawnSparkles = () => {
    const now = Date.now();
    const burst = Array.from({ length: 6 }).map((_, idx) => ({
      id: `${now}-${idx}`,
      emoji: SPARKLE_EMOJIS[idx % SPARKLE_EMOJIS.length],
      tx: `${Math.round((Math.random() - 0.5) * 90)}px`,
      ty: `${Math.round(-30 - Math.random() * 48)}px`,
    }));
    setParticles(burst);
    setTimeout(() => setParticles([]), 950);
  };

  const triggerMood = (nextMood, nextMsg) => {
    setMood(nextMood);
    if (nextMsg) setMessage(nextMsg);
    setBubbleOpen(true);
    spawnSparkles();
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setMood('idle'), 1700);
  };

  const handleTellJoke = () => {
    const joke = PYTHON_JOKES[jokeIdxRef.current % PYTHON_JOKES.length];
    jokeIdxRef.current += 1;
    triggerMood('jump', joke);
  };

  const handleDance = () => {
    triggerMood('dance', 'Wiggle wiggle! Clean code makes me dance! 🎵');
  };

  const handleCheer = () => {
    triggerMood('cheer', 'You are crushing it! Keep debugging and building awesome things! 🚀');
  };

  const handleAvatarClick = () => {
    if (!bubbleOpen) {
      setBubbleOpen(true);
      triggerMood('jump');
      return;
    }
    const moods = ['jump', 'dance', 'spin', 'cheer'];
    const pick = moods[Math.floor(Math.random() * moods.length)];
    triggerMood(pick);
  };

  if (minimized) {
    return (
      <div className="pl-cartoon-dock">
        <button
          type="button"
          className="pl-cartoon-pill"
          onClick={() => {
            setMinimized(false);
            triggerMood('jump', 'Yay, I am back! Ready to code together?');
          }}
          aria-label="Show PyBuddy cartoon companion"
        >
          <span role="img" aria-hidden="true">🐍</span>
          <span>PyBuddy</span>
        </button>
      </div>
    );
  }

  return (
    <div className="pl-cartoon-dock" aria-live="polite">
      {bubbleOpen && (
        <div className="pl-cartoon-bubble">
          <div className="d-flex justify-content-between align-items-start gap-2">
            <span>{message}</span>
            <button
              type="button"
              onClick={() => setBubbleOpen(false)}
              aria-label="Close speech bubble"
              style={{
                border: 'none',
                background: 'transparent',
                color: 'var(--color-muted)',
                fontWeight: 700,
                cursor: 'pointer',
                lineHeight: 1,
                padding: '0 2px',
              }}
            >
              ×
            </button>
          </div>
          <div className="pl-cartoon-actions">
            <button type="button" className="pl-cartoon-chip" onClick={handleDance}>
              🎵 Dance
            </button>
            <button type="button" className="pl-cartoon-chip" onClick={handleTellJoke}>
              😄 Joke
            </button>
            <button type="button" className="pl-cartoon-chip" onClick={handleCheer}>
              🎉 Cheer
            </button>
            <button
              type="button"
              className="pl-cartoon-chip"
              onClick={() => setMinimized(true)}
            >
              Hide
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        className="pl-cartoon-avatar-btn"
        onClick={handleAvatarClick}
        title="Click PyBuddy for animations!"
        aria-label="PyBuddy interactive cartoon mascot"
      >
        {particles.map((p) => (
          <span
            key={p.id}
            className="pl-sparkle-particle"
            style={{ '--tx': p.tx, '--ty': p.ty }}
            aria-hidden="true"
          >
            {p.emoji}
          </span>
        ))}

        <svg
          viewBox="0 0 100 100"
          width="76"
          height="76"
          className={`pl-cartoon-svg mood-${mood}`}
          aria-hidden="true"
        >
          {/* Wiggling Tail */}
          <path
            className="pl-cartoon-tail"
            d="M68 72 C84 74, 92 60, 86 50 C82 44, 76 52, 80 58 C82 62, 76 66, 68 64 Z"
            fill="#10b981"
            stroke="#065f46"
            strokeWidth="2.5"
          />

          {/* Coiled Chubby Body */}
          <ellipse cx="50" cy="68" rx="28" ry="18" fill="#10b981" stroke="#065f46" strokeWidth="2.5" />
          <ellipse cx="50" cy="70" rx="18" ry="10" fill="#fde68a" />

          {/* Cute Head */}
          <circle cx="48" cy="42" r="24" fill="#34d399" stroke="#065f46" strokeWidth="2.5" />

          {/* Tiny Gold Coding Crown / Cap */}
          <path
            d="M35 20 L41 11 L48 18 L55 11 L61 20 Z"
            fill="#fbbf24"
            stroke="#92400e"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* Expressive Blinking Eyes */}
          <g className="pl-cartoon-eye">
            <circle cx="38" cy="39" r="5.2" fill="#ffffff" stroke="#065f46" strokeWidth="1.5" />
            <circle cx="39" cy="39" r="2.6" fill="#0f172a" />
            <circle cx="40" cy="37.8" r="0.9" fill="#ffffff" />

            <circle cx="58" cy="39" r="5.2" fill="#ffffff" stroke="#065f46" strokeWidth="1.5" />
            <circle cx="59" cy="39" r="2.6" fill="#0f172a" />
            <circle cx="60" cy="37.8" r="0.9" fill="#ffffff" />
          </g>

          {/* Cute Coding Glasses Bridge */}
          <circle cx="38" cy="39" r="7" fill="none" stroke="#1e293b" strokeWidth="1.8" />
          <circle cx="58" cy="39" r="7" fill="none" stroke="#1e293b" strokeWidth="1.8" />
          <line x1="45" y1="39" x2="51" y2="39" stroke="#1e293b" strokeWidth="1.8" />

          {/* Rosy Cheeks */}
          <ellipse cx="29" cy="46" rx="4" ry="2.4" fill="#fda4af" opacity="0.85" />
          <ellipse cx="67" cy="46" rx="4" ry="2.4" fill="#fda4af" opacity="0.85" />

          {/* Joyful Smile */}
          <path
            d="M41 49 Q48 56 55 49"
            fill="none"
            stroke="#065f46"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path d="M47 52 L48 57 L50 52" fill="#fb7185" />
        </svg>
      </button>
    </div>
  );
}
