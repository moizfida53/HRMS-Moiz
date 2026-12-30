import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  LayoutGrid,
  Monitor,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { suiteApps } from './apps';
import AppWindow from './AppWindow';
import HeroCanvas from './HeroCanvas';
import heroBackdrop from '../assets/images/tmm_hero_backdrop_1798637311651.jpg';
import './suite-hero.css';

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
const sectionId = (app) => (app.id === 'hrms' ? 'hrms' : `app-${app.id}`);

const viewModes = [
  { id: 'preview', label: 'Preview', icon: Monitor },
  { id: 'highlights', label: 'Highlights', icon: Layers },
  { id: 'map', label: 'Suite map', icon: LayoutGrid },
];

// Orbital positions (percentages) for the 8 satellite apps around HRMS core
const MAP_COORDS = [
  [18, 22],
  [50, 12],
  [82, 22],
  [86, 54],
  [76, 84],
  [50, 88],
  [24, 84],
  [14, 54],
];

export default function SuiteHero({ onOpenTour }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [stageHovered, setStageHovered] = useState(false);
  const [viewMode, setViewMode] = useState('preview');
  const [replayCount, setReplayCount] = useState(0);
  const [backdropFailed, setBackdropFailed] = useState(false);

  const heroRef = useRef(null);
  const rafRef = useRef(0);
  const pointerRef = useRef({ x: 0.68, y: 0.44, active: false });

  const app = suiteApps[index];
  const nextApp = suiteApps[(index + 1) % suiteApps.length];
  const prevIndex = (index - 1 + suiteApps.length) % suiteApps.length;
  const effectivePaused = paused || stageHovered || viewMode === 'map';

  const selectApp = useCallback((nextIndex) => {
    setIndex(nextIndex);
    setReplayCount((count) => count + 1);
  }, []);

  const stepApp = useCallback(
    (delta) => {
      setIndex((current) => (current + delta + suiteApps.length) % suiteApps.length);
      setReplayCount((count) => count + 1);
    },
    [],
  );

  // Clean up pending rAF on unmount
  useEffect(() => () => {
    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
  }, []);

  const handlePointerMove = (event) => {
    if (event.pointerType === 'touch') return;
    const node = heroRef.current;
    if (!node) return;
    const { clientX, clientY } = event;
    if (rafRef.current) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = 0;
      const rect = node.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
      const y = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
      const dx = (x - 0.5) * 2; // -1 to 1
      const dy = (y - 0.5) * 2; // -1 to 1
      pointerRef.current = { x, y, active: true };
      node.style.setProperty('--mx', `${(x * 100).toFixed(2)}%`);
      node.style.setProperty('--my', `${(y * 100).toFixed(2)}%`);
      node.style.setProperty('--px', dx.toFixed(3));
      node.style.setProperty('--py', dy.toFixed(3));
      node.style.setProperty('--tx', `${((x - 0.5) * 7).toFixed(2)}deg`);
      node.style.setProperty('--ty', `${((0.5 - y) * 5.5).toFixed(2)}deg`);
    });
  };

  const handlePointerLeave = () => {
    pointerRef.current = { x: 0.68, y: 0.44, active: false };
    const node = heroRef.current;
    if (!node) return;
    node.style.setProperty('--mx', '68%');
    node.style.setProperty('--my', '42%');
    node.style.setProperty('--px', '0');
    node.style.setProperty('--py', '0');
    node.style.setProperty('--tx', '0deg');
    node.style.setProperty('--ty', '0deg');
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

  const ActiveIcon = app.icon;
  const featureItems = app.features
    ? app.features
    : app.parts.map((part) => [part, 'Connected inside the HRMS core record.']);

  return (
    <section
      ref={heroRef}
      className={`su-hero ${effectivePaused ? 'is-paused' : ''}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onKeyDown={handleKeyDown}
      aria-label="TMM Business Suite overview"
    >
      <div className="su-backdrop" aria-hidden="true">
        {!backdropFailed && (
          <img
            src={heroBackdrop}
            alt=""
            className="su-backdrop-img"
            referrerPolicy="no-referrer"
            onError={() => setBackdropFailed(true)}
          />
        )}
        <div className="su-scrim" />
        <div className="su-aurora su-aurora-a" />
        <div className="su-aurora su-aurora-b" />
        <div className="su-grid-lines" />
        <HeroCanvas
          paused={paused}
          pulseKey={`${app.id}-${replayCount}`}
          pointerRef={pointerRef}
        />
        <div className="su-spotlight" />
        <svg className="su-bracket-art" viewBox="0 0 240 240" fill="none">
          <path
            d="M54 0H66C76 0 84 8 84 18V148C84 158 92 166 102 166H168C178 166 186 174 186 184V240H54C24.2 240 0 215.8 0 186V54C0 24.2 24.2 0 54 0Z"
            stroke="rgba(168,228,220,0.22)"
            strokeWidth="1.5"
          />
          <path
            d="M100 0H186C215.8 0 240 24.2 240 54V146H188C178 146 170 138 170 128V84C170 74 162 66 152 66H118C108 66 100 58 100 48V0Z"
            stroke="rgba(14,138,128,0.34)"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      <div className="container su-container">
        <div className="su-top">
          <div className="su-copy">
            <div className="su-kicker">
              <span className="su-kicker-mark" aria-hidden="true" />
              <span>TMM Business Suite</span>
              <span aria-hidden="true">·</span>
              <span>Kuwait &amp; MENA</span>
            </div>

            <h1>
              Technology,<br />
              Management<br />
              <span className="su-title-accent">&amp; Mobility</span>
              <span className="su-title-dot">.</span>
            </h1>

            <p className="su-lead">
              One connected operating platform for people, payroll, point of sale,
              finance, and site safety — engineered to keep multi-company teams in sync.
            </p>

            <div className="su-actions">
              <button type="button" className="su-primary" onClick={() => scrollTo('hrms')}>
                <span>Explore HRMS</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>
              <button type="button" className="su-link" onClick={onOpenTour}>
                <Play size={13} fill="currentColor" aria-hidden="true" />
                <span>Open product tour</span>
              </button>
            </div>

            <div className="su-now-showing" aria-live="polite">
              <span className="su-now-icon" aria-hidden="true">
                <ActiveIcon size={14} />
              </span>
              <div className="su-now-text">
                <strong>{app.short || app.name}</strong>
                <span>{app.tag}</span>
              </div>
              <button
                type="button"
                className="su-now-jump"
                onClick={() => scrollTo(sectionId(app))}
              >
                Jump <ArrowUpRight size={12} aria-hidden="true" />
              </button>
            </div>

            <div className="su-proof" aria-label="Suite highlights">
              <div>
                <strong>09</strong>
                <span>integrated apps</span>
              </div>
              <i aria-hidden="true" />
              <div>
                <strong>HRMS</strong>
                <span>flagship core</span>
              </div>
              <i aria-hidden="true" />
              <div>
                <strong>Multi-co</strong>
                <span>ready out of box</span>
              </div>
            </div>
          </div>

          <div
            className="su-stage-wrap"
            onMouseEnter={() => setStageHovered(true)}
            onMouseLeave={() => setStageHovered(false)}
          >
            <div className="su-stage-deck" aria-hidden="true">
              <div className="su-deck-card su-deck-back" />
              <div className="su-deck-card su-deck-mid">
                <span>Next: {nextApp.short || nextApp.name}</span>
              </div>
            </div>

            <div className="su-stage">
              <div className="su-stage-glare" aria-hidden="true" />

              <div className="su-stage-head">
                <div className="su-mode-switch" role="tablist" aria-label="Stage view">
                  {viewModes.map(({ id, label, icon: Icon }) => (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={viewMode === id}
                      className={viewMode === id ? 'is-active' : ''}
                      onClick={() => setViewMode(id)}
                    >
                      <Icon size={12} aria-hidden="true" />
                      <span>{label}</span>
                    </button>
                  ))}
                </div>

                <div className="su-stage-nav">
                  <span className="su-stage-num">
                    {String(index + 1).padStart(2, '0')}/{String(suiteApps.length).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    className="su-icon-btn"
                    onClick={() => stepApp(-1)}
                    aria-label={`Previous app: ${suiteApps[prevIndex].short || suiteApps[prevIndex].name}`}
                  >
                    <ChevronLeft size={15} />
                  </button>
                  <button
                    type="button"
                    className="su-icon-btn"
                    onClick={() => stepApp(1)}
                    aria-label={`Next app: ${nextApp.short || nextApp.name}`}
                  >
                    <ChevronRight size={15} />
                  </button>
                </div>
              </div>

              <div className="su-window-frame" key={viewMode === 'map' ? 'map' : `${viewMode}-${app.id}`}>
                {viewMode === 'preview' && (
                  <AppWindow app={app} sceneKey={`${app.id}-${replayCount}`} />
                )}

                {viewMode === 'highlights' && (
                  <div className="su-highlights-panel">
                    <div className="su-hl-head">
                      <span className="su-hl-icon" aria-hidden="true">
                        <ActiveIcon size={18} />
                      </span>
                      <div>
                        <small>{app.name}</small>
                        <h3>{app.headline || 'People, payroll, and time connected in one core.'}</h3>
                      </div>
                    </div>
                    <p className="su-hl-intro">
                      {app.intro || 'Manage employee records, attendance, leave, indemnity, payroll, and self-service from a single multi-company platform.'}
                    </p>
                    <div className="su-hl-list">
                      {featureItems.map(([title, desc], idx) => (
                        <div className="su-hl-item" key={title} style={{ '--i': idx }}>
                          <span className="su-hl-idx">{String(idx + 1).padStart(2, '0')}</span>
                          <div>
                            <b>{title}</b>
                            <span>{desc}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {viewMode === 'map' && (
                  <div className="su-map-panel" role="group" aria-label="Interactive TMM suite map">
                    <svg className="su-map-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      {MAP_COORDS.map(([x, y], i) => {
                        const isActive = index === i + 1;
                        return (
                          <line
                            key={suiteApps[i + 1].id}
                            x1="50"
                            y1="50"
                            x2={x}
                            y2={y}
                            className={isActive ? 'is-active' : ''}
                          />
                        );
                      })}
                    </svg>

                    <button
                      type="button"
                      className={`su-map-core ${index === 0 ? 'is-active' : ''}`}
                      onClick={() => selectApp(0)}
                      aria-pressed={index === 0}
                    >
                      <img src="/tmm-logo-dark.svg" alt="" />
                      <b>HRMS</b>
                      <span>Core</span>
                    </button>

                    {suiteApps.slice(1).map((sat, i) => {
                      const SatIcon = sat.icon;
                      const [x, y] = MAP_COORDS[i];
                      const satIndex = i + 1;
                      const isActive = index === satIndex;
                      return (
                        <button
                          key={sat.id}
                          type="button"
                          className={`su-map-node ${isActive ? 'is-active' : ''}`}
                          style={{ left: `${x}%`, top: `${y}%` }}
                          onMouseEnter={() => setIndex(satIndex)}
                          onClick={() => {
                            selectApp(satIndex);
                            setViewMode('preview');
                          }}
                          aria-label={`Preview ${sat.short || sat.name}`}
                        >
                          <SatIcon size={13} aria-hidden="true" />
                          <span>{sat.short || sat.name}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="su-caption">
                <span className="su-caption-alert" aria-live={paused ? 'polite' : 'off'}>
                  {viewMode === 'map'
                    ? 'Hover any node to highlight · click to open live preview'
                    : app.alert}
                </span>
                <div className="su-caption-actions">
                  {viewMode === 'preview' && (
                    <button
                      type="button"
                      className="su-caption-toggle"
                      onClick={() => setReplayCount((count) => count + 1)}
                      aria-label="Replay preview animation"
                    >
                      <RotateCcw size={12} />
                      <span>Replay</span>
                    </button>
                  )}
                  <button
                    type="button"
                    className="su-caption-link"
                    onClick={() => scrollTo(sectionId(app))}
                  >
                    <span>View section</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="su-caption-toggle"
                    aria-pressed={paused}
                    onClick={() => setPaused((value) => !value)}
                  >
                    {paused ? <Play size={12} /> : <Pause size={12} />}
                    <span>{paused ? 'Play' : 'Pause'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <nav className="su-index" aria-label="TMM applications">
          {suiteApps.map((item, i) => {
            const Icon = item.icon;
            return (
              <button
                type="button"
                key={item.id}
                className={`${i === 0 ? 'su-flagship' : ''} ${index === i ? 'is-active' : ''}`}
                aria-pressed={index === i}
                onClick={() => selectApp(i)}
              >
                <div className="su-index-top">
                  <small>{String(i + 1).padStart(2, '0')}</small>
                  <Icon size={i === 0 ? 18 : 14} aria-hidden="true" />
                </div>
                <div className="su-index-copy">
                  <b>{item.short || item.name}</b>
                  {i === 0 && <span>{item.parts.join(' · ')}</span>}
                </div>
                {/* The progress line doubles as the auto-advance timer, so pausing keeps its place. */}
                {index === i && viewMode !== 'map' && (
                  <i
                    style={{ '--time': i === 0 ? '8s' : '5s' }}
                    onAnimationEnd={() => selectApp((i + 1) % suiteApps.length)}
                  />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="su-bottom-seam" aria-hidden="true" />
    </section>
  );
}
