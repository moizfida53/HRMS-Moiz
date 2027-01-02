import { useEffect, useState } from 'react';
import { suiteApps } from '../suite/apps';
import './intro.css';

const SPLIT_AT = 1200;    // words part and the square appears
const CYCLE_AT = 1800;    // the square starts changing application
const STEP = 420;         // time per application
const EXPAND_AT = CYCLE_AT + STEP * suiteApps.length;
const END_AT = EXPAND_AT + 950;

// Opening sequence: "TMM suite" rises, circles a square that runs through the applications,
// then the square opens up into the website.
export default function IntroSplash() {
  const [done, setDone] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [phase, setPhase] = useState('rise');
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (done) return undefined;
    const root = document.documentElement;
    root.style.overflow = 'hidden';
    const timers = [
      setTimeout(() => setPhase('orbit'), SPLIT_AT),
      ...suiteApps.map((_, i) => setTimeout(() => setIndex(i), CYCLE_AT + STEP * i)),
      setTimeout(() => setPhase('expand'), EXPAND_AT),
      setTimeout(() => setDone(true), END_AT),
    ];
    return () => { timers.forEach(clearTimeout); root.style.overflow = ''; };
  }, [done]);

  if (done) return null;

  return <div className={`intro is-${phase}`} style={{ '--orbit': `${EXPAND_AT - SPLIT_AT}ms` }}>
    <div className="intro-window">
      {suiteApps.map((app, i) => {
        const Icon = app.icon;
        return <div key={app.id} className={`intro-tile ${i <= index ? 'is-in' : ''}`} aria-hidden={i !== index}>
          <small>{String(i + 1).padStart(2, '0')}</small>
          <Icon strokeWidth={1.4} />
          <b>{app.short || app.name}</b>
        </div>;
      })}
    </div>
    <span className="intro-word intro-word-a"><span>TMM</span></span>
    <span className="intro-word intro-word-b"><span>suite</span></span>
    <button type="button" className="intro-skip" onClick={() => setDone(true)}>Skip intro</button>
  </div>;
}
