import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { suiteApps } from './apps';
import AppWindow from './AppWindow';
import './suite-hero.css';

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
const sectionId = (app) => (app.id === 'hrms' ? 'hrms' : `app-${app.id}`);

export default function SuiteHero({ onOpenTour }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const app = suiteApps[index];

  return <section className={`su-hero ${paused ? 'is-paused' : ''}`}>
    <div className="container">
      <div className="su-top">
        <div className="su-copy">
          <h1>Technology,<br />Management<br />&amp; Mobility<span>.</span></h1>
          <p>TMM builds the software businesses run on every day, from the HR office to the shop counter and the work site. HRMS is where it starts.</p>
          <div className="su-actions">
            <button type="button" className="su-primary" onClick={() => scrollTo('hrms')}>Explore HRMS</button>
            <button type="button" className="su-link" onClick={onOpenTour}>Open product tour</button>
          </div>
        </div>

        <div className="su-stage">
          <AppWindow app={app} />
          <div className="su-caption">
            <span aria-live={paused ? 'polite' : 'off'}>{app.tag}</span>
            <button type="button" onClick={() => scrollTo(sectionId(app))}>View section</button>
            <button type="button" aria-pressed={paused} onClick={() => setPaused((value) => !value)}>{paused ? <Play size={12} /> : <Pause size={12} />} {paused ? 'Play' : 'Pause'}</button>
          </div>
        </div>
      </div>

      <nav className="su-index" aria-label="TMM applications">
        {suiteApps.map((item, i) => <button type="button" key={item.id} className={`${i === 0 ? 'su-flagship' : ''} ${index === i ? 'is-active' : ''}`} aria-pressed={index === i} onClick={() => setIndex(i)}>
          <small>{String(i + 1).padStart(2, '0')}</small>
          <b>{item.short || item.name}</b>
          {i === 0 && <span>{item.parts.join(', ')} and more</span>}
          {/* The progress line doubles as the auto-advance timer, so pausing keeps its place. */}
          {index === i && <i style={{ '--time': i === 0 ? '8s' : '5s' }} onAnimationEnd={() => setIndex((i + 1) % suiteApps.length)} />}
        </button>)}
      </nav>
    </div>
  </section>;
}
