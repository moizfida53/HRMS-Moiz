import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Check, Pause, Play } from 'lucide-react';
import { suiteApps } from './apps';
import SuiteScene from './SuiteScene';
import './suite-hero.css';

const pillars = ['Technology', 'Management', 'Mobility'];

function tilt(event) {
  if (event.pointerType !== 'mouse') return;
  const box = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--ry', `${((event.clientX - box.left) / box.width - 0.5) * 7}deg`);
  event.currentTarget.style.setProperty('--rx', `${(0.5 - (event.clientY - box.top) / box.height) * 6}deg`);
}

function resetTilt(event) {
  event.currentTarget.style.setProperty('--rx', '0deg');
  event.currentTarget.style.setProperty('--ry', '0deg');
}

export default function SuiteHero({ onOpenTour }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const app = suiteApps[index];
  const [flagship, ...others] = suiteApps;
  const FlagshipIcon = flagship.icon;
  const AppIcon = app.icon;

  return <section className={`su-hero ${paused ? 'is-paused' : ''}`}>
    <div className="container">
      <header className="su-copy">
        <span className="su-eyebrow">TMM · One company, nine business applications</span>
        <h1>{pillars.map((word, i) => <span className="su-word" style={{ '--i': i }} key={word}><em>{word[0]}</em>{word.slice(1)}{i === 0 ? ',' : ''}{i === 1 ? ' &' : ''}{' '}</span>)}</h1>
        <p>Software that runs your whole operation, with <b>HRMS at its heart</b>.</p>
      </header>

      <div className="su-grid">
        <nav className="su-dock" aria-label="TMM applications">
          <button type="button" className={`su-flagship ${index === 0 ? 'is-active' : ''}`} aria-pressed={index === 0} onClick={() => setIndex(0)}>
            <span className="su-flag-head"><span className="su-icon"><FlagshipIcon size={22} /></span><span><b>{flagship.name}</b><small>{flagship.tag}</small></span><em>Flagship</em></span>
            <span className="su-parts">{flagship.parts.map((part) => <i key={part}>{part}</i>)}<i>and more</i></span>
          </button>
          <div className="su-apps">
            {others.map((item, i) => {
              const Icon = item.icon;
              const active = index === i + 1;
              return <button type="button" key={item.id} className={active ? 'is-active' : ''} aria-pressed={active} aria-label={item.name} onClick={() => setIndex(i + 1)}>
                <Icon size={17} /><span>{item.short || item.name}</span>
              </button>;
            })}
          </div>
        </nav>

        <div className="su-stage" onPointerMove={tilt} onPointerLeave={resetTilt}>
          <div className="su-device">
            <div className="su-window">
              <div className="su-bar"><img src="/tmm-logo-dark.svg" alt="" /><b>{app.name}</b><small>Sample preview</small></div>
              <div className="su-body" key={app.id}>
                <h2><AppIcon size={16} /> {app.screen}</h2>
                <SuiteScene app={app} />
              </div>
              {/* The progress bar doubles as the auto-advance timer, so pausing keeps its place. */}
              <i className="su-progress" key={`progress-${app.id}`} style={{ '--time': app.id === 'hrms' ? '8s' : '5s' }} onAnimationEnd={() => setIndex((index + 1) % suiteApps.length)} />
            </div>
            <div className="su-phone" aria-hidden="true">
              <span className="su-notch" />
              <div key={app.id}>
                <span className="su-phone-icon"><AppIcon size={22} /></span>
                <b>{app.short || app.name}</b>
                <span className="su-alert"><Check size={11} /> {app.alert}</span>
              </div>
            </div>
          </div>
          <div className="su-caption">
            <span aria-live={paused ? 'polite' : 'off'}>{app.tag}</span>
            <button type="button" aria-pressed={paused} onClick={() => setPaused((value) => !value)}>{paused ? <Play size={13} /> : <Pause size={13} />} {paused ? 'Play' : 'Pause'}</button>
          </div>
        </div>
      </div>

      <div className="su-actions">
        <button type="button" className="su-cta" onClick={() => document.getElementById('hrms')?.scrollIntoView({ behavior: 'smooth' })}>Explore HRMS <ArrowDown size={15} /></button>
        <button type="button" className="su-ghost" onClick={onOpenTour}>Open product tour <ArrowUpRight size={15} /></button>
      </div>
    </div>
  </section>;
}
