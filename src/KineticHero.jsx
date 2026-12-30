import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Pause, Play, Sparkles } from 'lucide-react';
import { heroFeatures } from './heroFeatures';
import { hexCorners, pointOnPolygon } from './polygonPath';
import './kinetic-hero.css';

const ORBIT_SECONDS = 54;
const INTENT_DELAY = 180;
const RETURN_MS = 900;
const logoWord = <span className="kh-logo-word">TMM<em>HR &amp; Payroll</em></span>;

function FeatureWindow({ feature, paused }) {
  const bodyRef = useRef(null);
  const primaryRef = useRef(null);
  const rowRefs = useRef([]);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;
  const [cursor, setCursor] = useState({ x: 0, y: 0, visible: false, click: false });
  const [state, setState] = useState({ primary: 'idle', row: -1, toast: '' });
  const index = heroFeatures.findIndex((item) => item.id === feature.id);

  // The scripted "perfect user": move, click the primary action, then click a row action.
  useEffect(() => {
    let cancelled = false;
    const timers = [];
    const wait = (ms) => new Promise((resolve) => { timers.push(window.setTimeout(resolve, ms)); });
    const hold = async () => { while (pausedRef.current && !cancelled) await wait(160); };
    const measure = (el) => {
      const body = bodyRef.current;
      if (!el || !body) return null;
      const box = body.getBoundingClientRect();
      const rect = el.getBoundingClientRect();
      return { x: rect.left - box.left + rect.width / 2, y: rect.top - box.top + rect.height / 2 };
    };
    const moveTo = async (el) => {
      const point = measure(el);
      if (point && !cancelled) setCursor((current) => ({ ...current, x: point.x, y: point.y, visible: true }));
      await wait(900);
      await hold();
    };
    const click = async () => {
      if (cancelled) return;
      setCursor((current) => ({ ...current, click: true }));
      await wait(230);
      if (!cancelled) setCursor((current) => ({ ...current, click: false }));
    };
    const run = async () => {
      setState({ primary: 'idle', row: -1, toast: '' });
      setCursor({ x: 0, y: 0, visible: false, click: false });
      await wait(700);
      await hold();
      if (cancelled) return;
      await moveTo(primaryRef.current);
      await click();
      if (cancelled) return;
      setState({ primary: 'running', row: -1, toast: feature.running });
      await wait(780);
      await hold();
      if (cancelled) return;
      setState({ primary: 'done', row: -1, toast: feature.progress });
      await wait(1350);
      await hold();
      if (cancelled) return;
      await moveTo(rowRefs.current[feature.clickRow] || rowRefs.current[0]);
      await click();
      if (cancelled) return;
      setState({ primary: 'done', row: feature.clickRow, toast: feature.rowDone });
      await wait(3200);
      await hold();
      if (cancelled) return;
      run();
    };
    run();
    return () => { cancelled = true; timers.forEach((timer) => window.clearTimeout(timer)); };
  }, [feature]);

  return <div className="kh-window" role="group" aria-label={`${feature.full} — automated demo`}>
    <div className="kh-window-bar">
      <span className="kh-window-dots"><i /><i /><i /></span>
      <span className="kh-window-url">app.tmm-menu.com{feature.path}</span>
      <span className="kh-window-live"><i /> automated demo</span>
    </div>
    <div className="kh-window-body" ref={bodyRef}>
      <div className="kh-window-head">
        <div className="kh-window-title">
          <span>{feature.kicker} · {String(index + 1).padStart(2, '0')}</span>
          <b>{feature.title}</b>
        </div>
        <button ref={primaryRef} type="button" tabIndex={-1} aria-hidden="true" className={`kh-primary is-${state.primary}`}>
          {state.primary === 'done' ? <Check size={13} /> : state.primary === 'running' ? <span className="kh-spinner" /> : null}
          {feature.primary}
        </button>
      </div>
      <div className="kh-kpis">
        {feature.kpis.map(([label, value]) => <div key={label}><span>{label}</span><b>{value}</b></div>)}
      </div>
      <div className="kh-rows">
        {feature.rows.map((row, rowIndex) => <div key={row.name} className={`kh-row ${state.row === rowIndex ? 'is-done' : ''}`}>
          <span className="kh-row-dot">{state.row === rowIndex ? <Check size={10} /> : null}</span>
          <span className="kh-row-name">{row.name}</span>
          <span className="kh-row-meta">{row.meta}</span>
          <button ref={(el) => { rowRefs.current[rowIndex] = el; }} type="button" tabIndex={-1} aria-hidden="true" className="kh-row-action">{state.row === rowIndex ? 'Done' : row.action}</button>
        </div>)}
      </div>
      <div className="kh-toast" data-visible={state.toast ? 'true' : 'false'}>{state.toast && <><Check size={12} /> {state.toast}</>}</div>
      <span className={`kh-cursor ${cursor.visible ? 'is-visible' : ''} ${cursor.click ? 'is-clicking' : ''}`} style={{ transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0)` }} aria-hidden="true">
        <svg width="18" height="22" viewBox="0 0 18 22"><path d="M1.5 1.5 L1.5 17.5 L6 13.4 L8.7 19.6 L11.2 18.4 L8.5 12.4 L14.4 12 Z" fill="#212322" stroke="#FFFFFF" strokeWidth="1.5" strokeLinejoin="round" /></svg>
        <span className="kh-cursor-ring" />
      </span>
    </div>
  </div>;
}

export default function KineticHero({ onOpenTour }) {
  const [focused, setFocused] = useState(null);
  const [paused, setPaused] = useState(false);
  const [compact, setCompact] = useState(false);
  const stageRef = useRef(null);
  const ringRef = useRef(null);
  const itemRefs = useRef([]);
  const angleRef = useRef(0);
  const rafRef = useRef(0);
  const lastRef = useRef(0);
  const modeRef = useRef('idle');
  const returnTimer = useRef(0);
  const intentTimer = useRef(0);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;
  const focusedRef = useRef(focused);
  focusedRef.current = focused;

  const activeId = focused || (compact ? heroFeatures[0].id : null);
  const activeFeature = activeId ? heroFeatures.find((item) => item.id === activeId) : null;

  const writeOrbit = useCallback((angle) => {
    const stage = stageRef.current;
    if (!stage) return;
    const box = stage.getBoundingClientRect();
    const total = heroFeatures.length;
    const cx = box.width / 2;
    const cy = box.height / 2;
    const corners = hexCorners(cx, cy, Math.min(box.width * 0.39, 450), box.height * 0.37);
    ringRef.current?.setAttribute('points', corners.map((corner) => corner.join(',')).join(' '));
    itemRefs.current.forEach((el, itemIndex) => {
      if (!el) return;
      const [x, y] = pointOnPolygon(corners, angle / (Math.PI * 2) + itemIndex / total);
      const depth = Math.min(1, Math.max(0, (y - cy) / (box.height * 0.74) + 0.5));
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${(0.92 + depth * 0.08).toFixed(3)})`;
      el.style.opacity = String(0.62 + depth * 0.38);
      el.style.zIndex = String(Math.round(depth * 10));
      el.style.filter = 'none';
    });
  }, []);

  const writeFocus = useCallback((focusIndex) => {
    const stage = stageRef.current;
    if (!stage) return;
    const box = stage.getBoundingClientRect();
    const others = heroFeatures.map((_, itemIndex) => itemIndex).filter((itemIndex) => itemIndex !== focusIndex);
    const left = others.slice(0, 4);
    const right = others.slice(4);
    itemRefs.current.forEach((el, itemIndex) => {
      if (!el) return;
      el.style.zIndex = '6';
      el.style.filter = 'none';
      el.style.opacity = itemIndex === focusIndex ? '1' : '0.75';
      if (itemIndex === focusIndex) {
        el.style.transform = `translate3d(${box.width / 2}px, ${box.height * 0.045}px, 0) translate(-50%, 0) scale(1.12)`;
        return;
      }
      const side = left.includes(itemIndex) ? left : right;
      const row = side.indexOf(itemIndex);
      const y = box.height * (0.26 + row * 0.175);
      el.style.transform = left.includes(itemIndex)
        ? `translate3d(${box.width * 0.015}px, ${y}px, 0) translate(0, -50%) scale(0.96)`
        : `translate3d(${box.width * 0.985}px, ${y}px, 0) translate(-100%, -50%) scale(0.96)`;
    });
  }, []);

  const tick = useCallback((time) => {
    if (modeRef.current !== 'idle') { rafRef.current = 0; return; }
    const previous = lastRef.current || time;
    lastRef.current = time;
    const delta = Math.min(time - previous, 64);
    if (!pausedRef.current) angleRef.current = (angleRef.current + (delta / 1000) * ((Math.PI * 2) / ORBIT_SECONDS)) % (Math.PI * 2);
    writeOrbit(angleRef.current);
    rafRef.current = window.requestAnimationFrame(tick);
  }, [writeOrbit]);

  const startLoop = useCallback(() => {
    if (rafRef.current || modeRef.current !== 'idle') return;
    lastRef.current = 0;
    rafRef.current = window.requestAnimationFrame(tick);
  }, [tick]);

  useEffect(() => {
    const compactQuery = window.matchMedia('(max-width: 900px)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const applyCompact = () => setCompact(compactQuery.matches);
    applyCompact();
    if (motionQuery.matches) setPaused(true);
    compactQuery.addEventListener('change', applyCompact);
    return () => compactQuery.removeEventListener('change', applyCompact);
  }, []);

  useEffect(() => {
    if (compact) return undefined;
    writeOrbit(angleRef.current);
    startLoop();
    return () => { window.cancelAnimationFrame(rafRef.current); rafRef.current = 0; };
  }, [compact, writeOrbit, startLoop]);

  useEffect(() => {
    if (compact) return undefined;
    const stage = stageRef.current;
    if (!stage) return undefined;
    window.clearTimeout(returnTimer.current);
    if (focused) {
      modeRef.current = 'focus';
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
      stage.classList.add('is-focus');
      writeFocus(heroFeatures.findIndex((item) => item.id === focused));
      return undefined;
    }
    if (modeRef.current !== 'focus') return undefined;
    modeRef.current = 'returning';
    writeOrbit(angleRef.current);
    returnTimer.current = window.setTimeout(() => {
      modeRef.current = 'idle';
      stage.classList.remove('is-focus');
      startLoop();
    }, RETURN_MS);
    return () => window.clearTimeout(returnTimer.current);
  }, [focused, compact, writeFocus, writeOrbit, startLoop]);

  useEffect(() => {
    if (compact) return undefined;
    const onResize = () => {
      if (focusedRef.current) writeFocus(heroFeatures.findIndex((item) => item.id === focusedRef.current));
      else writeOrbit(angleRef.current);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [compact, writeFocus, writeOrbit]);

  const requestFocus = (id) => {
    if (compact) return;
    window.clearTimeout(intentTimer.current);
    if (focusedRef.current) { setFocused(id); return; }
    intentTimer.current = window.setTimeout(() => setFocused(id), INTENT_DELAY);
  };

  const clearFocus = () => {
    window.clearTimeout(intentTimer.current);
    setFocused(null);
  };

  const handleStageBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) clearFocus();
  };

  return <section id="hrms" className={`kh-hero ${paused ? 'is-paused' : ''} ${focused ? 'is-focused' : ''}`}>
    <div className="kh-atmosphere" aria-hidden="true"><span className="kh-glow kh-glow-a" /><span className="kh-glow kh-glow-b" /><span className="kh-dust" /></div>
    <div className="container kh-inner">
      <p className="kh-sr" aria-live="polite">{activeFeature ? `Showing how ${activeFeature.full} works` : ''}</p>
      <div className="kh-copy">
        <span className="kh-eyebrow"><Sparkles size={13} /> 125k+ teams · Kuwait &amp; MENA</span>
        <h2>Best HR software built for <span>modern businesses</span></h2>
        <p>Nine connected capabilities orbiting one source of truth. Hover any one to watch it work.</p>
      </div>
      {compact ? <div className="kh-mobile">
        <div className="kh-mobile-nucleus"><img src="/tmm-logo-dark.svg" alt="" />{logoWord}</div>
        <div className="kh-mobile-chips" role="tablist" aria-label="TMM capabilities">
          {heroFeatures.map((feature) => {
            const Icon = feature.icon;
            return <button key={feature.id} type="button" role="tab" aria-selected={activeId === feature.id} className={activeId === feature.id ? 'is-active' : ''} onClick={() => setFocused(feature.id)}><Icon size={14} /><span>{feature.label}</span></button>;
          })}
        </div>
        {activeFeature && <FeatureWindow feature={activeFeature} paused={paused} />}
      </div> : <div
        className="kh-stage"
        ref={stageRef}
        onMouseLeave={clearFocus}
        onBlur={handleStageBlur}
        onClick={(event) => { if (!event.target.closest('.kh-node') && !event.target.closest('.kh-window')) clearFocus(); }}
        onKeyDown={(event) => { if (event.key === 'Escape') clearFocus(); }}
      >
        <svg className="kh-orbit-ring" aria-hidden="true"><defs><marker id="kh-corner" markerWidth="10" markerHeight="10" refX="5" refY="5" markerUnits="userSpaceOnUse"><rect x="1.5" y="1.5" width="7" height="7" /></marker></defs><polygon ref={ringRef} markerStart="url(#kh-corner)" markerMid="url(#kh-corner)" markerEnd="url(#kh-corner)" /></svg>
        <div className="kh-nucleus" aria-hidden={activeFeature ? 'true' : 'false'}>
          <div className="kh-logo-wrap"><img src="/tmm-logo-dark.svg" alt="" /></div>
          {logoWord}
        </div>
        {heroFeatures.map((feature, itemIndex) => {
          const Icon = feature.icon;
          return <button
            key={feature.id}
            ref={(el) => { itemRefs.current[itemIndex] = el; }}
            type="button"
            className={`kh-node ${activeId === feature.id ? 'is-active' : ''}`}
            aria-pressed={activeId === feature.id}
            onMouseEnter={() => requestFocus(feature.id)}
            onFocus={() => setFocused(feature.id)}
            onClick={() => setFocused(feature.id)}
          >
            <Icon size={14} aria-hidden="true" /> <span>{feature.label}</span>
          </button>;
        })}
        <div className="kh-focus-slot">
          {activeFeature && <FeatureWindow feature={activeFeature} paused={paused} />}
        </div>
      </div>}
      <div className="kh-foot">
        <span className="kh-hint"><span className="kh-hint-dot" /> {activeFeature ? activeFeature.result : 'Hover or tab to a capability'}</span>
        <div className="kh-foot-actions">
          <button type="button" className="kh-pause" aria-pressed={paused} onClick={() => setPaused((value) => !value)}>{paused ? <Play size={13} /> : <Pause size={13} />} {paused ? 'Resume motion' : 'Pause motion'}</button>
          <button type="button" className="kh-cta" onClick={onOpenTour}>Open full product tour <ArrowUpRight size={15} /></button>
        </div>
      </div>
    </div>
  </section>;
}
