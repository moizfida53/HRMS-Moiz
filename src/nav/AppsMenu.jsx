import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { suiteApps } from '../suite/apps';
import './apps-menu.css';

export default function AppsMenu({ onPick }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const close = (event) => { if (event.key === 'Escape' || (event.type === 'pointerdown' && !ref.current.contains(event.target))) setOpen(false); };
    window.addEventListener('keydown', close);
    window.addEventListener('pointerdown', close);
    return () => { window.removeEventListener('keydown', close); window.removeEventListener('pointerdown', close); };
  }, [open]);

  return <div className="am" ref={ref}>
    <button type="button" className="am-trigger" aria-expanded={open} onClick={() => setOpen((value) => !value)}>Applications <ChevronDown size={14} /></button>
    {open && <div className="am-panel">
      {suiteApps.map((app) => {
        const Icon = app.icon;
        return <button type="button" key={app.id} onClick={() => { setOpen(false); onPick(app.id === 'hrms' ? 'hrms' : `app-${app.id}`); }}><Icon size={16} /> {app.short || app.name}</button>;
      })}
    </div>}
  </div>;
}
