import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

interface BottomNavigationProps {
  className?: string;
}

interface Tab {
  id: string;
  label: string;
  path: string;
  match: (path: string) => boolean;
  icon: (active: boolean) => React.ReactNode;
}

const stroke = (active: boolean) => (active ? '#ffffff' : '#8b93b8');

const TABS: Tab[] = [
  {
    id: 'hangout', label: 'Hangout', path: '/hangout',
    match: (p) => p === '/hangout' || p.startsWith('/hangout/') || p === '/voice-room' || p === '/radio',
    icon: (a) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={stroke(a)} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 11.5 12 4l9 7.5" /><path d="M5.5 10v9h13v-9" /><path d="M10 19v-5h4v5" />
      </svg>
    ),
  },
  {
    id: 'stories', label: 'Stories', path: '/stories',
    match: (p) => p === '/stories' || p.startsWith('/some-moment') || p.startsWith('/articles') || p.startsWith('/ashramam-exclusive'),
    icon: (a) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={stroke(a)} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" /><path d="M4 18V5.5" /><path d="M8 7h8" />
      </svg>
    ),
  },
  {
    id: 'scrapbook', label: 'Scrap Book', path: '/dashboard',
    match: (p) => p === '/dashboard' || p === '/',
    icon: (a) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={stroke(a)} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3.5" y="3.5" width="17" height="17" rx="3" /><circle cx="9" cy="9" r="1.6" /><path d="m5 19 5-5 3 3 3-3 3 3" />
      </svg>
    ),
  },
  {
    id: 'people', label: 'People', path: '/residents',
    match: (p) => p === '/residents' || p === '/power-group',
    icon: (a) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={stroke(a)} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="8.5" r="3.2" /><path d="M3.5 19.5c.6-3 2.8-4.5 5.5-4.5s4.9 1.5 5.5 4.5" /><path d="M16 5.8a3.2 3.2 0 0 1 0 5.9M17.8 15.3c1.5.7 2.4 2 2.7 4.2" />
      </svg>
    ),
  },
  {
    id: 'settings', label: 'Account', path: '/account',
    match: (p) => p === '/account' || p === '/profile' || p === '/admin',
    icon: (a) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={stroke(a)} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="3.6" /><path d="M5 20c.8-3.6 3.6-5.4 7-5.4s6.2 1.8 7 5.4" />
      </svg>
    ),
  },
];

/** Shared bottom tab bar — Floating Dock edition, app-shell icons. */
const BottomNavigation: React.FC<BottomNavigationProps> = ({ className }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const activeTab = TABS.find((t) => t.match(location.pathname))?.id;

  const go = (tab: Tab) => {
    if (navigator.vibrate) navigator.vibrate(8);
    if (location.pathname !== tab.path) navigate(tab.path);
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav
      aria-label="Main"
      className={`iv-bottom-nav${className ? ' ' + className : ''}`}
      style={{
        position: 'fixed',
        left: '14px',
        right: '14px',
        bottom: 'calc(12px + env(safe-area-inset-bottom))',
        background: 'rgba(255, 255, 255, 0.97)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border: '1px solid rgba(255, 255, 255, 0.9)',
        borderRadius: '24px',
        boxShadow: '0 12px 32px rgba(40, 70, 110, 0.22)',
        padding: '6px 8px',
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
        zIndex: 1000
      }}
    >
      {TABS.map((tab) => {
        const active = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            aria-label={tab.label}
            aria-current={active ? 'page' : undefined}
            onClick={() => go(tab)}
            style={{
              background: active ? 'rgba(76, 95, 133, 0.12)' : 'none',
              border: 'none',
              padding: '7px 0 8px',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '3px',
              minWidth: '60px',
              flex: 1,
              borderRadius: '18px',
              fontFamily: 'inherit'
            }}
          >
            <span style={{
              width: '44px',
              height: '32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '16px',
              background: active ? 'linear-gradient(135deg, #4c5f85, #232a68)' : 'transparent',
              boxShadow: active ? '0 4px 10px rgba(35, 42, 104, 0.35)' : 'none',
              transition: 'all 0.2s ease'
            }}>
              {tab.icon(active)}
            </span>
            <span style={{
              fontSize: '10.5px',
              fontWeight: active ? 700 : 500,
              letterSpacing: '0.3px',
              color: active ? '#232a68' : '#8b93b8'
            }}>
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};

export default BottomNavigation;
