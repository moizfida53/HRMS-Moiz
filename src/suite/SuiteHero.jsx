import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { suiteApps } from './apps';
import AppWindow from './AppWindow';
import './suite-hero.css';

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
const sectionId = (app) => (app.id === 'hrms' ? 'hrms' : `app-${app.id}`);

export default function SuiteHero({ onOpenTour }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [replayCount, setReplayCount] = useState(0);
  const heroRef = useRef(null);
  const tabRefs = useRef([]);
  const rafRef = useRef(0);

  const app = suiteApps[index];
  const ActiveIcon = app.icon;
  const effectivePaused = paused || hovered;
  const bullets = app.features
    ? app.features
    : app.parts.slice(0, 4).map((part) => [part, 'Built directly into the core employee record.']);

  const selectApp = useCallback((nextIndex) => {
    setIndex(nextIndex);
    setReplayCount((count) => count + 1);
  }, []);

  const stepApp = useCallback((delta) => {
    setIndex((current) => (current + delta + suiteApps.length) % suiteApps.length);
    setReplayCount((count) => count + 1);
  }, []);

  // Keep active tab softly scrolled into view on smaller screens
  useEffect(() => {
    const el = tabRefs.current[index];
    if (el && typeof el.scrollIntoView === 'function') {
      el.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
    }
  }, [index]);

  useEffect(() => () => {
    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
  }, []);

  const handlePointerMove = (event) => {
    if (event.pointerType === 'touch') return;
    const node = heroRef.current;
    if (!node || rafRef.current) return;
    const { clientX, clientY } = event;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = 0;
      const rect = node.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
      const y = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
      node.style.setProperty('--mx', `${(x * 100).toFixed(2)}%`);
      node.style.setProperty('--my', `${(y * 100).toFixed(2)}%`);
      node.style.setProperty('--px', `${((x - 0.5) * 18).toFixed(2)}px`);
      node.style.setProperty('--py', `${((y - 0.5) * 14).toFixed(2)}px`);
    });
  };

  const handlePointerLeave = () => {
    const node = heroRef.current;
    if (!node) return;
    node.style.setProperty('--mx', '50%');
    node.style.setProperty('--my', '28%');
    node.style.setProperty('--px', '0px');
    node.style.setProperty('--py', '0px');
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      stepApp(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      stepApp(-1);
    }
  };

  return (
    <section
      ref={heroRef}
      className={`nh-hero ${effectivePaused ? 'is-paused' : ''}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onKeyDown={handleKeyDown}
      aria-label="TMM Business Suite hero"
    >
      {/* Whisper-soft luminous architectural background */}
      <div className="nh-bg" aria-hidden="true">
        <div className="nh-wash" />
        <div className="nh-people-photo">
          <img
            src="https://images.unsplash.com/photo-1758518731706-be5d5230e5a5?auto=format&fit=crop&fm=jpg&q=82&w=1600"
            alt=""
            loading="eager"
            decoding="async"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="nh-grid" />
        <svg className="nh-ribbon nh-ribbon-left" viewBox="0 0 280 280" fill="none">
          <path
            d="M64 0H76C88 0 98 10 98 22V172C98 184 108 194 120 194H198C210 194 220 204 220 216V280H64C28.65 280 0 251.35 0 216V64C0 28.65 28.65 0 64 0Z"
            fill="rgba(14, 138, 128, 0.06)"
          />
        </svg>
        <svg className="nh-ribbon nh-ribbon-right" viewBox="0 0 280 280" fill="none">
          <path
            d="M116 0H216C251.35 0 280 28.65 280 64V168H220C208 168 198 158 198 146V98C198 86 188 76 176 76H138C126 76 116 66 116 54V0Z"
            fill="rgba(33, 35, 34, 0.035)"
          />
        </svg>
      </div>

      <div className="container nh-inner">
        {/* Centered monumental editorial header */}
        <header className="nh-header">
          <p className="nh-kicker">
            <span className="nh-kicker-mark" aria-hidden="true" />
            <span>TMM Business Suite</span>
            <span aria-hidden="true">·</span>
            <span>Kuwait &amp; MENA</span>
          </p>

          <h1 className="nh-title">
            Run every part of your business <span>as one.</span>
          </h1>

          <p className="nh-lead">
            HRMS, payroll, point of sale, accounting, inventory, and site safety —
            nine connected applications built on one calm operating core.
          </p>

          <div className="nh-actions">
            <button type="button" className="nh-btn-primary" onClick={() => scrollTo('hrms')}>
              <span>Explore HRMS</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </button>
            <button type="button" className="nh-btn-ghost" onClick={onOpenTour}>
              <Play size={13} fill="currentColor" aria-hidden="true" />
              <span>Open product tour</span>
            </button>
          </div>
        </header>

        {/* Sleek single-row underline tab rail */}
        <nav className="nh-tabs" aria-label="Switch TMM application preview">
          {suiteApps.map((item, i) => {
            const Icon = item.icon;
            const active = i === index;
            return (
              <button
                key={item.id}
                ref={(el) => { tabRefs.current[i] = el; }}
                type="button"
                className={`nh-tab ${active ? 'is-active' : ''}`}
                aria-pressed={active}
                onClick={() => selectApp(i)}
              >
                <Icon size={14} aria-hidden="true" />
                <span>{item.short || item.name}</span>
                {active && (
                  <i
                    className="nh-tab-bar"
                    style={{ '--time': i === 0 ? '8s' : '5.5s' }}
                    onAnimationEnd={() => selectApp((i + 1) % suiteApps.length)}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Panoramic obsidian plinth showcase */}
        <div
          className="nh-showcase"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <div className="nh-showcase-aura" aria-hidden="true" />

          <div className="nh-showcase-left" key={`copy-${app.id}`}>
            <div className="nh-meta-row">
              <span className="nh-app-num">
                {String(index + 1).padStart(2, '0')} / {String(suiteApps.length).padStart(2, '0')}
              </span>
              <span aria-hidden="true">·</span>
              <span className="nh-app-alert">{app.alert}</span>
            </div>

            <div className="nh-app-heading">
              <span className="nh-app-icon" aria-hidden="true">
                <ActiveIcon size={19} />
              </span>
              <h2>{app.name}</h2>
            </div>

            <p className="nh-app-desc">
              {app.intro || 'Manage employee records, attendance, leave, indemnity, payroll, and employee self-service in one unified record.'}
            </p>

            <ul className="nh-bullets">
              {bullets.map(([title, detail]) => (
                <li key={title}>
                  <Check size={14} aria-hidden="true" />
                  <div>
                    <strong>{title}</strong>
                    <span>{detail}</span>
                  </div>
                </li>
              ))}
            </ul>

            <div className="nh-showcase-controls">
              <button
                type="button"
                className="nh-explore-link"
                onClick={() => scrollTo(sectionId(app))}
              >
                <span>View section</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>

              <div className="nh-ctrl-group">
                <button
                  type="button"
                  className="nh-ctrl-btn"
                  onClick={() => stepApp(-1)}
                  aria-label="Previous application"
                >
                  <ArrowLeft size={14} />
                </button>
                <button
                  type="button"
                  className="nh-ctrl-btn"
                  onClick={() => stepApp(1)}
                  aria-label="Next application"
                >
                  <ArrowRight size={14} />
                </button>
                <button
                  type="button"
                  className="nh-ctrl-btn"
                  onClick={() => setPaused((v) => !v)}
                  aria-pressed={paused}
                  aria-label={paused ? 'Resume auto-advance' : 'Pause auto-advance'}
                >
                  {paused ? <Play size={13} /> : <Pause size={13} />}
                </button>
              </div>
            </div>
          </div>

          <div className="nh-showcase-right">
            <div className="nh-window-toolbar">
              <span>Live sample preview</span>
              <button
                type="button"
                className="nh-replay"
                onClick={() => setReplayCount((c) => c + 1)}
              >
                <RotateCcw size={12} aria-hidden="true" />
                <span>Replay</span>
              </button>
            </div>
            <div className="nh-window-wrap" key={`${app.id}-${replayCount}`}>
              <AppWindow app={app} sceneKey={`${app.id}-${replayCount}`} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
