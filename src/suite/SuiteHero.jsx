import { useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from 'lucide-react';
import { suiteApps } from './apps';
import AppWindow from './AppWindow';
import heroBackdrop from '../assets/images/tmm_hero_backdrop_1798637311651.jpg';
import './suite-hero.css';

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
const sectionId = (app) => (app.id === 'hrms' ? 'hrms' : `app-${app.id}`);

export default function SuiteHero({ onOpenTour }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [backdropFailed, setBackdropFailed] = useState(false);
  const heroRef = useRef(null);
  const rafRef = useRef(0);
  const app = suiteApps[index];
  const nextApp = suiteApps[(index + 1) % suiteApps.length];
  const prevIndex = (index - 1 + suiteApps.length) % suiteApps.length;

  const stepApp = (delta) => {
    setIndex((current) => (current + delta + suiteApps.length) % suiteApps.length);
  };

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
      node.style.setProperty('--mx', `${(x * 100).toFixed(2)}%`);
      node.style.setProperty('--my', `${(y * 100).toFixed(2)}%`);
      node.style.setProperty('--tx', `${((x - 0.5) * 6).toFixed(2)}deg`);
      node.style.setProperty('--ty', `${((0.5 - y) * 5).toFixed(2)}deg`);
      node.style.setProperty('--px', `${((x - 0.5) * 18).toFixed(2)}px`);
      node.style.setProperty('--py', `${((y - 0.5) * 14).toFixed(2)}px`);
    });
  };

  const handlePointerLeave = () => {
    const node = heroRef.current;
    if (!node) return;
    node.style.setProperty('--mx', '68%');
    node.style.setProperty('--my', '40%');
    node.style.setProperty('--tx', '0deg');
    node.style.setProperty('--ty', '0deg');
    node.style.setProperty('--px', '0px');
    node.style.setProperty('--py', '0px');
  };

  return (
    <section
      ref={heroRef}
      className={`su-hero ${paused ? 'is-paused' : ''}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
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
        <div className="su-team-float" aria-hidden="true">
          <img
            className="su-team-image"
            src="https://images.unsplash.com/photo-1758518731706-be5d5230e5a5?auto=format&fit=crop&fm=jpg&q=82&w=1600"
            alt=""
            loading="eager"
            decoding="async"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="su-scrim" />
        <div className="su-aurora su-aurora-a" />
        <div className="su-aurora su-aurora-b" />
        <div className="su-grid-lines" />
        <div className="su-spotlight" />
        <svg className="su-bracket-art" viewBox="0 0 240 240" fill="none">
          <path
            d="M54 0H66C76 0 84 8 84 18V148C84 158 92 166 102 166H168C178 166 186 174 186 184V240H54C24.2 240 0 215.8 0 186V54C0 24.2 24.2 0 54 0Z"
            stroke="rgba(168,228,220,0.16)"
            strokeWidth="1.5"
          />
          <path
            d="M100 0H186C215.8 0 240 24.2 240 54V146H188C178 146 170 138 170 128V84C170 74 162 66 152 66H118C108 66 100 58 100 48V0Z"
            stroke="rgba(14,138,128,0.28)"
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

          <div className="su-stage-wrap">
            <div className="su-stage-deck" aria-hidden="true">
              <div className="su-deck-card su-deck-back" />
              <div className="su-deck-card su-deck-mid">
                <span>Next: {nextApp.short || nextApp.name}</span>
              </div>
            </div>

            <div className="su-stage">
              <div className="su-stage-head">
                <div className="su-stage-meta">
                  <span className="su-stage-num">
                    {String(index + 1).padStart(2, '0')} / {String(suiteApps.length).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="su-stage-alert">{app.alert}</span>
                </div>
                <div className="su-stage-nav">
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

              <div className="su-window-frame">
                <AppWindow app={app} />
              </div>

              <div className="su-caption">
                <span aria-live={paused ? 'polite' : 'off'}>{app.tag}</span>
                <div className="su-caption-actions">
                  <button type="button" className="su-caption-link" onClick={() => scrollTo(sectionId(app))}>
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
                onClick={() => setIndex(i)}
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
                {index === i && (
                  <i
                    style={{ '--time': i === 0 ? '8s' : '5s' }}
                    onAnimationEnd={() => setIndex((i + 1) % suiteApps.length)}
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
