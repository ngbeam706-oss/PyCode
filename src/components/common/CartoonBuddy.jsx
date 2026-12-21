import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Volume2, VolumeX, Sparkles, Music, Smile, Brain, Trophy, EyeOff } from 'lucide-react';
import { subscribeBuddyEvents, playBuddyChime } from '../../utils/buddyEvents';

const BUDDY_IMAGES = {
  idle: '/assets/illustrations/buddy-idle.jpg',
  cheer: '/assets/illustrations/buddy-cheer.jpg',
  dance: '/assets/illustrations/buddy-dance.jpg',
  detective: '/assets/illustrations/buddy-detective.jpg',
  trophy: '/assets/illustrations/buddy-trophy.jpg',
};

const PYTHON_JOKES = [
  'Why did the Python programmer wear glasses? Because they could not C#!',
  'I tried to catch a KeyError... turns out I did not have the right keys!',
  'Why do Python devs love nature? No semicolons, just clean indentation!',
  'What is a snake’s favorite data structure? A linked list—no legs needed!',
  'Why was the list comprehension so fast? It skipped all the extra loops!',
  'I put a mutable default argument in my function... now all my bugs have friends!',
  'Why did the developer break up with their loop? It had no exit condition!',
  'How does Python greet a dictionary? With key-note enthusiasm!',
  'Why are tuples so trustworthy? Because they never change behind your back!',
  'What did the generator say after one loop? "Sorry, I am completely exhausted!"',
  'Why did `0.1 + 0.2` fail the math test? Floating-point drama!',
  'What is a Python detective’s favorite tool? `traceback` and a good magnifying glass!',
];

const MINI_QUIZZES = [
  {
    q: 'What does `bool([])` evaluate to in Python?',
    options: ['True', 'False', 'Error'],
    answer: 1,
    fact: 'Empty collections ([], {}, "", set()) are always falsy in Python!',
  },
  {
    q: 'What does `[1, 2, 3].append(4)` return?',
    options: ['[1, 2, 3, 4]', '4', 'None'],
    answer: 2,
    fact: 'list.append() mutates in-place and returns None!',
  },
  {
    q: 'Which lookup is O(1) average time?',
    options: ['x in my_list', 'x in my_set', 'my_list.sort()'],
    answer: 1,
    fact: 'Sets and dicts use hash tables for O(1) average membership checks!',
  },
  {
    q: 'What is `7 // 2` in Python 3?',
    options: ['3.5', '3', '4'],
    answer: 1,
    fact: '// is floor division, which returns 3 for 7 // 2.',
  },
  {
    q: 'Safe way to read optional key `"port"` from `cfg`?',
    options: ['cfg["port"]', 'cfg.get("port", 80)', 'cfg.pop("port")'],
    answer: 1,
    fact: 'dict.get(key, default) prevents KeyError when keys are missing!',
  },
  {
    q: 'Which default argument avoids shared-list bugs?',
    options: ['def f(a=[]):', 'def f(a=None):', 'def f(a=list()):'],
    answer: 1,
    fact: 'Use a=None and create a fresh list inside the function body!',
  },
];

const ROUTE_QUIPS = [
  {
    prefix: '/debugging',
    mood: 'detective',
    text: 'Bug Detective mode! Spot the bug and I will cheer with confetti!',
  },
  {
    prefix: '/dsa',
    mood: 'idle',
    text: 'DSA Arena! Crack the algorithm and unlock my golden trophy pose!',
  },
  {
    prefix: '/learn',
    mood: 'idle',
    text: 'Ready to level up? Finish a lesson and let us celebrate together!',
  },
  {
    prefix: '/playground',
    mood: 'dance',
    text: 'Playground time! Experiment boldly—every error is a clue!',
  },
  {
    prefix: '/progress',
    mood: 'trophy',
    text: 'Look at your streak and progress! You are becoming a Python pro!',
  },
];

const SPARKLE_EMOJIS = ['✨', '🎉', '⭐', '💚', '💡', '🎵'];

function getBuddyRank(xp) {
  if (xp >= 120) return { level: 4, title: 'Python Legend' };
  if (xp >= 60) return { level: 3, title: 'Bug Buster' };
  if (xp >= 20) return { level: 2, title: 'Code Buddy' };
  return { level: 1, title: 'New Pal' };
}

export function CartoonBuddy() {
  const location = useLocation();
  const [minimized, setMinimized] = useState(false);
  const [bubbleOpen, setBubbleOpen] = useState(true);
  const [pose, setPose] = useState('idle');
  const [anim, setAnim] = useState('idle');
  const [message, setMessage] = useState(
    'Hey coder! I am PyBuddy. Pet me, dance, or try a quick Python quiz!'
  );
  const [particles, setParticles] = useState([]);
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [quizFeedback, setQuizFeedback] = useState(null);
  const [joyXp, setJoyXp] = useState(() => {
    try {
      return Number(localStorage.getItem('pybuddy_xp') || 0);
    } catch {
      return 0;
    }
  });
  const [soundOn, setSoundOn] = useState(() => {
    try {
      return localStorage.getItem('pybuddy_sound') !== 'off';
    } catch {
      return true;
    }
  });

  const jokeIdxRef = useRef(0);
  const quizIdxRef = useRef(0);
  const timerRef = useRef(null);
  const soundRef = useRef(soundOn);
  soundRef.current = soundOn;

  const addJoyXp = (amount = 5) => {
    setJoyXp((prev) => {
      const next = prev + amount;
      try {
        localStorage.setItem('pybuddy_xp', String(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const spawnSparkles = (count = 7) => {
    const now = Date.now();
    const burst = Array.from({ length: count }).map((_, idx) => ({
      id: `${now}-${idx}`,
      emoji: SPARKLE_EMOJIS[idx % SPARKLE_EMOJIS.length],
      tx: `${Math.round((Math.random() - 0.5) * 110)}px`,
      ty: `${Math.round(-36 - Math.random() * 58)}px`,
    }));
    setParticles(burst);
    setTimeout(() => setParticles([]), 950);
  };

  const triggerReaction = ({
    nextPose = 'cheer',
    nextAnim = 'jump',
    nextMsg,
    xp = 0,
    sound = 'pop',
    keepPose = false,
  }) => {
    setActiveQuiz(null);
    setQuizFeedback(null);
    setPose(nextPose);
    setAnim(nextAnim);
    if (nextMsg) setMessage(nextMsg);
    setBubbleOpen(true);
    setMinimized(false);
    spawnSparkles(nextPose === 'trophy' || nextPose === 'cheer' ? 9 : 6);
    if (xp > 0) addJoyXp(xp);
    if (soundRef.current && sound) playBuddyChime(sound);

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setAnim('idle');
      if (!keepPose) {
        const routeMatch = ROUTE_QUIPS.find((r) => location.pathname.startsWith(r.prefix));
        setPose(routeMatch ? routeMatch.mood : 'idle');
      }
    }, 2400);
  };

  // Route-aware pose & greeting
  useEffect(() => {
    const match = ROUTE_QUIPS.find((r) => location.pathname.startsWith(r.prefix));
    setActiveQuiz(null);
    setQuizFeedback(null);
    if (match) {
      setPose(match.mood);
      setMessage(match.text);
    } else {
      setPose('idle');
      setMessage('Hey coder! I am PyBuddy. Pet me, dance, or try a quick Python quiz!');
    }
  }, [location.pathname]);

  // Subscribe to live coding milestones from DebuggingLab, ProblemDetail, LessonDetail
  useEffect(() => {
    const unsub = subscribeBuddyEvents((detail) => {
      triggerReaction({
        nextPose: detail.mood || 'trophy',
        nextAnim: detail.animation || 'cheer',
        nextMsg: detail.message || 'Woohoo! Awesome coding!',
        xp: detail.xp || 10,
        sound: detail.sound || 'win',
      });
    });
    return () => {
      unsub();
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [location.pathname]);

  const toggleSound = () => {
    setSoundOn((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('pybuddy_sound', next ? 'on' : 'off');
      } catch {
        // ignore
      }
      if (next) playBuddyChime('pop');
      return next;
    });
  };

  const handleTellJoke = () => {
    const joke = PYTHON_JOKES[jokeIdxRef.current % PYTHON_JOKES.length];
    jokeIdxRef.current += 1;
    triggerReaction({ nextPose: 'cheer', nextAnim: 'jump', nextMsg: joke, xp: 2, sound: 'pop' });
  };

  const handleDance = () => {
    triggerReaction({
      nextPose: 'dance',
      nextAnim: 'dance',
      nextMsg: 'Headphones on! Grooving to clean Pythonic code! 🎵',
      xp: 3,
      sound: 'pop',
    });
  };

  const handleCheer = () => {
    triggerReaction({
      nextPose: 'cheer',
      nextAnim: 'cheer',
      nextMsg: 'You are crushing it! Every line of code makes you stronger! 🚀',
      xp: 3,
      sound: 'win',
    });
  };

  const handleStartQuiz = () => {
    const q = MINI_QUIZZES[quizIdxRef.current % MINI_QUIZZES.length];
    quizIdxRef.current += 1;
    setPose('detective');
    setAnim('jump');
    setBubbleOpen(true);
    setQuizFeedback(null);
    setActiveQuiz(q);
    if (soundRef.current) playBuddyChime('hint');
    setTimeout(() => setAnim('idle'), 700);
  };

  const handleAnswerQuiz = (idx) => {
    if (!activeQuiz) return;
    if (idx === activeQuiz.answer) {
      setPose('trophy');
      setAnim('cheer');
      spawnSparkles(9);
      addJoyXp(10);
      if (soundRef.current) playBuddyChime('win');
      setQuizFeedback({ ok: true, text: `Spot on! +10 Joy XP · ${activeQuiz.fact}` });
    } else {
      setPose('detective');
      setAnim('jump');
      if (soundRef.current) playBuddyChime('hint');
      setQuizFeedback({ ok: false, text: `Almost! ${activeQuiz.fact}` });
    }
    setTimeout(() => setAnim('idle'), 1400);
  };

  const handleAvatarClick = () => {
    if (!bubbleOpen) {
      setBubbleOpen(true);
      triggerReaction({
        nextPose: 'cheer',
        nextAnim: 'jump',
        nextMsg: 'Hi again! Ready for a joke, dance, or mini quiz?',
        xp: 2,
      });
      return;
    }
    const combos = [
      { nextPose: 'cheer', nextAnim: 'jump', nextMsg: 'Hehe, thanks for the pet! +5 Joy XP 💚' },
      { nextPose: 'dance', nextAnim: 'dance', nextMsg: 'Wiggle dance activated! +5 Joy XP 🎵' },
      { nextPose: 'trophy', nextAnim: 'spin', nextMsg: 'Spinning with Python pride! +5 Joy XP ⭐' },
      { nextPose: 'detective', nextAnim: 'cheer', nextMsg: 'Zooming in on bugs! +5 Joy XP 🔍' },
    ];
    const pick = combos[Math.floor(Math.random() * combos.length)];
    triggerReaction({ ...pick, xp: 5, sound: 'pop' });
  };

  const rank = getBuddyRank(joyXp);

  if (minimized) {
    return (
      <div className="pl-cartoon-dock">
        <button
          type="button"
          className="pl-cartoon-pill"
          onClick={() => {
            setMinimized(false);
            triggerReaction({
              nextPose: 'idle',
              nextAnim: 'jump',
              nextMsg: 'Yay, I am back! Let us write awesome Python!',
              sound: 'pop',
            });
          }}
          aria-label="Show PyBuddy cartoon companion"
        >
          <img
            src={BUDDY_IMAGES.idle}
            alt="PyBuddy"
            style={{ width: 24, height: 24, borderRadius: '50%', objectFit: 'cover' }}
          />
          <span>PyBuddy</span>
          <span style={{ fontSize: '0.72rem', opacity: 0.75 }}>Lv.{rank.level}</span>
        </button>
      </div>
    );
  }

  return (
    <div className="pl-cartoon-dock" aria-live="polite">
      {bubbleOpen && (
        <div className="pl-cartoon-bubble">
          <div className="d-flex justify-content-between align-items-center gap-2 mb-1">
            <span className="pl-buddy-rank-tag">
              <Trophy size={11} />
              <span>
                Lv.{rank.level} {rank.title} · {joyXp} XP
              </span>
            </span>
            <div className="d-flex align-items-center gap-1">
              <button
                type="button"
                onClick={toggleSound}
                aria-label={soundOn ? 'Mute PyBuddy chimes' : 'Unmute PyBuddy chimes'}
                title={soundOn ? 'Sound ON' : 'Sound OFF'}
                className="pl-buddy-icon-btn"
              >
                {soundOn ? <Volume2 size={13} /> : <VolumeX size={13} />}
              </button>
              <button
                type="button"
                onClick={() => setBubbleOpen(false)}
                aria-label="Close speech bubble"
                className="pl-buddy-icon-btn"
              >
                ×
              </button>
            </div>
          </div>

          {!activeQuiz ? (
            <div style={{ fontSize: '0.83rem' }}>{message}</div>
          ) : (
            <div className="d-flex flex-column gap-2">
              <div style={{ fontWeight: 700, fontSize: '0.82rem' }}>{activeQuiz.q}</div>
              <div className="d-flex flex-wrap gap-1">
                {activeQuiz.options.map((opt, idx) => (
                  <button
                    key={opt}
                    type="button"
                    className="pl-cartoon-chip"
                    onClick={() => handleAnswerQuiz(idx)}
                  >
                    {opt}
                  </button>
                ))}
              </div>
              {quizFeedback && (
                <div
                  style={{
                    fontSize: '0.77rem',
                    fontWeight: 600,
                    color: quizFeedback.ok ? 'var(--color-success)' : 'var(--color-warning)',
                  }}
                >
                  {quizFeedback.text}
                </div>
              )}
            </div>
          )}

          <div className="pl-cartoon-actions">
            <button type="button" className="pl-cartoon-chip" onClick={handleDance}>
              <Music size={11} /> Dance
            </button>
            <button type="button" className="pl-cartoon-chip" onClick={handleTellJoke}>
              <Smile size={11} /> Joke
            </button>
            <button type="button" className="pl-cartoon-chip" onClick={handleStartQuiz}>
              <Brain size={11} /> Quiz
            </button>
            <button type="button" className="pl-cartoon-chip" onClick={handleCheer}>
              <Sparkles size={11} /> Cheer
            </button>
            <button
              type="button"
              className="pl-cartoon-chip"
              onClick={() => setMinimized(true)}
              title="Minimize PyBuddy"
            >
              <EyeOff size={11} /> Hide
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        className={`pl-cartoon-avatar-btn pose-${pose}`}
        onClick={handleAvatarClick}
        title="Click to pet PyBuddy!"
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

        <div className={`pl-cartoon-portrait mood-${anim}`}>
          <img
            src={BUDDY_IMAGES[pose] || BUDDY_IMAGES.idle}
            alt={`PyBuddy feeling ${pose}`}
            className="pl-cartoon-portrait-img"
            draggable={false}
          />
        </div>
      </button>
    </div>
  );
}
