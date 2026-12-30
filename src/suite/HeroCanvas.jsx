import { useEffect, useRef } from 'react';

const NODE_COUNT_DESKTOP = 42;
const NODE_COUNT_MOBILE = 20;
const LINK_DISTANCE = 155;
const POINTER_RADIUS = 210;

export default function HeroCanvas({ paused, pulseKey, pointerRef }) {
  const canvasRef = useRef(null);
  const pausedRef = useRef(paused);
  const ripplesRef = useRef([]);
  pausedRef.current = paused;

  // Trigger a subtle teal ripple whenever the active app changes.
  useEffect(() => {
    if (!pulseKey) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const width = canvas.clientWidth || 1200;
    const height = canvas.clientHeight || 720;
    ripplesRef.current.push({
      x: width * 0.68,
      y: height * 0.44,
      r: 24,
      alpha: 0.42,
    });
    if (ripplesRef.current.length > 3) ripplesRef.current.shift();
  }, [pulseKey]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId = 0;
    let width = 0;
    let height = 0;
    let nodes = [];

    const seedNodes = () => {
      const count = width < 760 ? NODE_COUNT_MOBILE : NODE_COUNT_DESKTOP;
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.34,
        vy: (Math.random() - 0.5) * 0.34,
        size: i % 5 === 0 ? 2.4 : 1.5,
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || 700;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedNodes();
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const pointer = pointerRef?.current;
      const hasPointer = pointer && pointer.active;
      const px = hasPointer ? pointer.x * width : width * 0.68;
      const py = hasPointer ? pointer.y * height : height * 0.44;
      const animate = !pausedRef.current && !motionQuery.matches;

      // Update nodes gently
      if (animate) {
        for (const n of nodes) {
          n.x += n.vx;
          n.y += n.vy;

          if (hasPointer) {
            const dx = px - n.x;
            const dy = py - n.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 36 && dist < POINTER_RADIUS) {
              const pull = (1 - dist / POINTER_RADIUS) * 0.018;
              n.x += dx * pull;
              n.y += dy * pull;
            }
          }

          if (n.x < -20) n.x = width + 20;
          if (n.x > width + 20) n.x = -20;
          if (n.y < -20) n.y = height + 20;
          if (n.y > height + 20) n.y = -20;
        }
      }

      // Draw connecting lines between nearby nodes
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < LINK_DISTANCE) {
            const alpha = (1 - dist / LINK_DISTANCE) * 0.17;
            ctx.strokeStyle = `rgba(137, 229, 218, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // Crisp teal filament toward active pointer
        if (hasPointer) {
          const pDist = Math.hypot(a.x - px, a.y - py);
          if (pDist < POINTER_RADIUS) {
            const alpha = (1 - pDist / POINTER_RADIUS) * 0.34;
            ctx.strokeStyle = `rgba(214, 250, 245, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(px, py);
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      for (const n of nodes) {
        const pDist = hasPointer ? Math.hypot(n.x - px, n.y - py) : POINTER_RADIUS;
        const boost = pDist < POINTER_RADIUS ? (1 - pDist / POINTER_RADIUS) * 0.55 : 0;
        ctx.fillStyle = `rgba(137, 229, 218, ${(0.24 + boost).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.size + boost * 1.4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Expanding signal ripples on app switch
      if (!motionQuery.matches) {
        const nextRipples = [];
        for (const r of ripplesRef.current) {
          ctx.strokeStyle = `rgba(137, 229, 218, ${r.alpha.toFixed(3)})`;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2);
          ctx.stroke();
          r.r += 5.5;
          r.alpha *= 0.94;
          if (r.alpha > 0.015) nextRipples.push(r);
        }
        ripplesRef.current = nextRipples;
      }

      if (!motionQuery.matches) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    resize();
    drawFrame();

    const onResize = () => {
      resize();
      if (motionQuery.matches) drawFrame();
    };
    window.addEventListener('resize', onResize);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, [pointerRef]);

  return <canvas ref={canvasRef} className="su-canvas" aria-hidden="true" />;
}
