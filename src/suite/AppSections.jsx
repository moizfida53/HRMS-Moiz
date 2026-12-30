import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import { suiteApps } from './apps';
import AppWindow from './AppWindow';
import './app-sections.css';

// Three layouts in rotation so neighbouring sections never look alike.
const layouts = ['is-plain', 'is-flipped', 'is-deep'];

function AppSection({ app, number, layout, onEnquire }) {
  const ref = useRef(null);
  const [run, setRun] = useState(0); // 0 = not yet seen; each increase replays the screen

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setRun(1);
      observer.disconnect();
    }, { threshold: 0.3 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return <section id={`app-${app.id}`} className={`ap-section ${layout} ${run ? 'is-seen' : ''}`} aria-labelledby={`app-${app.id}-title`}>
    <div className="container ap-grid">
      <div className="ap-copy">
        <p className="ap-label"><span>{number}</span> {app.name}</p>
        <h2 id={`app-${app.id}-title`}>{app.headline}</h2>
        <p className="ap-intro">{app.intro}</p>
        <dl>{app.features.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
        <button type="button" className="ap-button" onClick={onEnquire}>Ask about {app.short || app.name} <ArrowUpRight size={15} /></button>
      </div>
      <div className="ap-screen" ref={ref}>
        <AppWindow app={app} sceneKey={run} />
        <button type="button" className="ap-replay" onClick={() => setRun((value) => value + 1)}><RotateCcw size={13} /> Replay</button>
      </div>
    </div>
  </section>;
}

export default function AppSections() {
  const enquire = (app) => { window.location.href = `mailto:hello@tmm-menu.com?subject=${encodeURIComponent(`${app.name} enquiry`)}`; };
  return suiteApps.slice(1).map((app, i) => <AppSection key={app.id} app={app} number={String(i + 2).padStart(2, '0')} layout={layouts[i % layouts.length]} onEnquire={() => enquire(app)} />);
}
