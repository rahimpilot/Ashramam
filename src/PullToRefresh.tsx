import React, { useEffect, useRef, useState } from 'react';

/** App-mode only pull-to-refresh: pull down at top of any tab to reload. */
const PullToRefresh: React.FC = () => {
  const [pull, setPull] = useState(0);
  const startY = useRef<number | null>(null);
  const inApp = typeof document !== 'undefined' && document.documentElement.classList.contains('app-mode');

  useEffect(() => {
    if (!inApp) return;
    const onStart = (e: TouchEvent) => { startY.current = window.scrollY <= 0 ? e.touches[0].clientY : null; };
    const onMove = (e: TouchEvent) => {
      if (startY.current === null) return;
      const d = e.touches[0].clientY - startY.current;
      setPull(d > 0 ? Math.min(d * 0.5, 90) : 0);
    };
    const onEnd = () => {
      if (pull > 64) { setPull(64); window.location.reload(); }
      else setPull(0);
      startY.current = null;
    };
    window.addEventListener('touchstart', onStart, { passive: true });
    window.addEventListener('touchmove', onMove, { passive: true });
    window.addEventListener('touchend', onEnd);
    return () => {
      window.removeEventListener('touchstart', onStart);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('touchend', onEnd);
    };
  }, [inApp, pull]);

  if (!inApp || pull === 0) return null;
  return (
    <div style={{
      position: 'fixed', top: `calc(env(safe-area-inset-top) + ${pull - 44}px)`, left: '50%',
      transform: `translateX(-50%) rotate(${pull * 3}deg)`, zIndex: 2000,
      width: 40, height: 40, borderRadius: '50%', background: '#ffffff',
      boxShadow: '0 6px 20px rgba(35,42,104,0.25)', display: 'flex',
      alignItems: 'center', justifyContent: 'center', pointerEvents: 'none',
    }}>
      <img src="/logo192.png" alt="" style={{ width: 26, height: 26, borderRadius: '50%' }} />
    </div>
  );
};
export default PullToRefresh;
