import React, { useEffect, useState } from 'react';
import { auth, db } from './firebase';
import { doc, setDoc } from 'firebase/firestore';

/** App-mode only: ask once for notification permission, save push subscription. */
const NotificationPrompt: React.FC = () => {
  const [show, setShow] = useState(false);
  const inApp = typeof document !== 'undefined' && document.documentElement.classList.contains('app-mode');

  useEffect(() => {
    if (!inApp || !('Notification' in window)) return;
    if (Notification.permission === 'default' && !localStorage.getItem('notif-asked')) {
      const t = setTimeout(() => setShow(true), 4000);
      return () => clearTimeout(t);
    }
  }, [inApp]);

  const enable = async () => {
    localStorage.setItem('notif-asked', '1');
    setShow(false);
    try {
      const perm = await Notification.requestPermission();
      if (perm !== 'granted') return;
      const vapid = process.env.REACT_APP_VAPID_PUBLIC_KEY;
      if (!vapid || !('serviceWorker' in navigator)) return;
      const reg = await navigator.serviceWorker.ready;
      const sub = await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: Uint8Array.from(atob(vapid.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0)),
      });
      const user = auth.currentUser;
      if (user?.email) {
        await setDoc(doc(db, 'pushSubscriptions', user.email), {
          subscription: JSON.parse(JSON.stringify(sub)), updatedAt: Date.now(),
        }, { merge: true });
      }
    } catch (e) { console.warn('push setup failed', e); }
  };

  if (!show) return null;
  return (
    <div style={{ position: 'fixed', left: 14, right: 14, bottom: 'calc(96px + env(safe-area-inset-bottom))', zIndex: 1500, background: '#ffffff', borderRadius: 20, padding: '16px 18px', boxShadow: '0 16px 40px rgba(35,42,104,0.28)', display: 'flex', alignItems: 'center', gap: 12 }}>
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 700, color: '#232a68' }}>Turn on notifications?</div>
        <div style={{ fontSize: 13, color: '#6b7f92' }}>New posts, comments and Voice Room live.</div>
      </div>
      <button onClick={enable} style={{ background: 'linear-gradient(135deg,#4c5f85,#232a68)', color: '#fff', border: 'none', borderRadius: 999, padding: '10px 18px', fontWeight: 700 }}>Enable</button>
      <button onClick={() => { localStorage.setItem('notif-asked', '1'); setShow(false); }} aria-label="Dismiss" style={{ background: 'none', border: 'none', color: '#8b93b8', fontSize: 18 }}>✕</button>
    </div>
  );
};
export default NotificationPrompt;
