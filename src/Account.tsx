import React, { useEffect, useState } from 'react';
import { auth, db } from './firebase';
import {
  onAuthStateChanged, User, EmailAuthProvider,
  reauthenticateWithCredential, deleteUser,
} from 'firebase/auth';
import {
  doc, getDoc, deleteDoc, collection, query, where, getDocs, writeBatch,
} from 'firebase/firestore';
import { fetchBlockedEmails, unblockEmail } from './ReportBlock';
import { useNavigate } from 'react-router-dom';
import BottomNavigation from './BottomNavigation';
import { getProfilePhoto } from './profilePhotos';

export interface ProfileData {
  name: string;
  location: string;
  bio: string;
}

/** Pure presentational profile card — also used by the visual-verification
 *  preview route with mock data (the route itself is removed before commit). */
export const ProfileCard: React.FC<{
  profile: ProfileData | null;
  email: string | null;
  displayName: string;
  photoUrl: string | null;
  onEdit: () => void;
  onSignOut: () => void;
}> = ({ profile, email, displayName, photoUrl, onEdit, onSignOut }) => {
  const initial = (displayName || '?').charAt(0).toUpperCase();
  const hasProfile = !!(profile && (profile.name || profile.location || profile.bio));
  const [imgFailed, setImgFailed] = useState(false);
  const showPhoto = !!photoUrl && !imgFailed;

  return (
    <div style={{ maxWidth: 480, margin: '0 auto', width: '100%' }}>
      <div className="iv-card acct-hero" style={{ padding: '28px 24px', textAlign: 'center' }}>
        {showPhoto ? (
          <img
            src={photoUrl as string}
            alt={displayName}
            onError={() => setImgFailed(true)}
            style={{
              width: 88, height: 88, borderRadius: '50%', objectFit: 'cover',
              margin: '0 auto 12px auto', display: 'block'
            }}
          />
        ) : (
          <div style={{
            width: 88, height: 88, borderRadius: '50%',
            background: 'linear-gradient(135deg, #5b9bd5, #4a86c8)',
            color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 38, fontWeight: 700, margin: '0 auto 12px auto',
            fontFamily: "'Marcellus', Georgia, serif"
          }}>
            {initial}
          </div>
        )}
        <h2 style={{
          fontSize: 24, fontWeight: 400, color: '#1c2733', margin: '0 0 4px 0',
          fontFamily: "'Marcellus', Georgia, serif", letterSpacing: '0.3px'
        }}>
          {displayName || 'Member'}
        </h2>
        {profile?.location ? (
          <p style={{ margin: '0 0 12px 0', color: '#7a8ba0', fontSize: 14 }}>
            📍 {profile.location}
          </p>
        ) : null}
        {profile?.bio ? (
          <p style={{ margin: '0 0 4px 0', color: '#3d4b5c', fontSize: 15, lineHeight: 1.65 }}>
            {profile.bio}
          </p>
        ) : null}
        {!hasProfile ? (
          <p style={{ margin: '0 0 4px 0', color: '#7a8ba0', fontSize: 14 }}>
            Your profile is empty — tell the group a little about yourself.
          </p>
        ) : null}
        {email ? (
          <>
            <div style={{ borderTop: '1px solid #e6e9f0', margin: '16px 0 12px 0' }} />
            <p style={{ margin: 0, color: '#7a8ba0', fontSize: 14 }}>
              ✉️ {email}
            </p>
          </>
        ) : null}
        <button
          onClick={onEdit}
          style={{
            marginTop: 20, width: '100%', padding: '12px', borderRadius: 10,
            background: 'linear-gradient(to right, #5b9bd5, #4a86c8)', color: '#ffffff',
            fontWeight: 600, border: 'none', cursor: 'pointer', fontSize: '1rem',
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
            fontFamily: "'Marcellus', Georgia, serif", letterSpacing: '0.3px'
          }}
        >
          Edit Profile
        </button>
      </div>
      <button
        onClick={onSignOut}
        style={{
          marginTop: 16, width: '100%', padding: '12px', borderRadius: 10,
          background: '#ffffff', color: '#c0392b', fontWeight: 600,
          border: '1px solid #eec9c9', cursor: 'pointer', fontSize: '1rem',
          fontFamily: "'Marcellus', Georgia, serif", letterSpacing: '0.3px'
        }}
      >
        Sign Out
      </button>
    </div>
  );
};

/** Members this user has blocked (from Report/Block on posts), with unblock. */
const BlockedMembers: React.FC<{ user: User }> = ({ user }) => {
  const [blocked, setBlocked] = useState<string[] | null>(null);
  const [error, setError] = useState('');
  const [busyEmail, setBusyEmail] = useState('');

  useEffect(() => {
    fetchBlockedEmails(user.uid)
      .then(setBlocked)
      .catch((err: any) => {
        setBlocked([]);
        setError(`Could not load your blocked list: ${err.message || 'please try again.'}`);
      });
  }, [user.uid]);

  const handleUnblock = async (email: string) => {
    setBusyEmail(email);
    setError('');
    try {
      await unblockEmail(user.uid, email);
      setBlocked((prev) => (prev || []).filter((e) => e !== email));
    } catch (err: any) {
      setError(`Could not unblock ${email}: ${err.message || 'please try again.'}`);
    } finally {
      setBusyEmail('');
    }
  };

  if (blocked === null || (blocked.length === 0 && !error)) return null;

  return (
    <div className="iv-card" style={{ padding: '20px 24px', marginTop: 16, maxWidth: 480, marginLeft: 'auto', marginRight: 'auto', width: '100%', boxSizing: 'border-box' }}>
      <h3 style={{ margin: '0 0 8px', fontSize: 18, fontWeight: 400, color: '#1c2733', fontFamily: "'Marcellus', Georgia, serif" }}>
        Blocked members
      </h3>
      <p style={{ margin: '0 0 12px', fontSize: 14, color: '#7a8ba0' }}>
        Posts from these members are hidden from you in the Scrap Book.
      </p>
      {error && <p style={{ margin: '0 0 12px', fontSize: 14, color: '#b91c1c' }}>{error}</p>}
      {blocked.map((email) => (
        <div key={email} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, padding: '8px 0', borderTop: '1px solid #e6e9f0' }}>
          <span style={{ fontSize: 14, color: '#3d4b5c', wordBreak: 'break-all' }}>{email}</span>
          <button
            onClick={() => handleUnblock(email)}
            disabled={busyEmail === email}
            style={{
              padding: '6px 14px', borderRadius: 999, border: '1px solid #c5bcd6',
              background: '#ffffff', color: '#1a2b52', fontSize: 13, fontWeight: 600,
              cursor: busyEmail === email ? 'wait' : 'pointer', flexShrink: 0,
            }}
          >
            {busyEmail === email ? 'Unblocking…' : 'Unblock'}
          </button>
        </div>
      ))}
    </div>
  );
};

/** In-app account deletion (Google Play requirement). Re-authenticates with
 *  the password, deletes the member's own Scrap Book posts and stories
 *  best-effort, then profile/membership/block docs, then the login itself.
 *  Partial failures are shown and must be acknowledged before continuing. */
const DeleteAccountSection: React.FC<{ user: User }> = ({ user }) => {
  const [open, setOpen] = useState(false);
  const [password, setPassword] = useState('');
  const [armed, setArmed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [warning, setWarning] = useState('');

  const deleteOwnDocs = async (collectionName: string, email: string): Promise<number> => {
    const snap = await getDocs(query(collection(db, collectionName), where('authorEmail', '==', email)));
    let failed = 0;
    const refs = snap.docs.map((d) => d.ref);
    for (let i = 0; i < refs.length; i += 400) {
      const batch = writeBatch(db);
      refs.slice(i, i + 400).forEach((ref) => batch.delete(ref));
      try {
        await batch.commit();
      } catch {
        failed += refs.slice(i, i + 400).length;
      }
    }
    return failed;
  };

  const handleDelete = async () => {
    if (!armed) {
      setArmed(true);
      return;
    }
    if (!password) {
      setError('Enter your password to confirm deletion.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      const current = auth.currentUser;
      if (!current || !current.email) throw new Error('You are not signed in.');
      const credential = EmailAuthProvider.credential(current.email, password);
      await reauthenticateWithCredential(current, credential);

      // Best-effort content + account docs. Failures are collected, shown,
      // and only proceeded past when the member taps again to continue.
      const failures: string[] = [];
      const failedPosts = await deleteOwnDocs('scrapbook', current.email).catch(() => -1);
      if (failedPosts !== 0) failures.push('some of your Scrap Book posts');
      const failedStories = await deleteOwnDocs('stories', current.email).catch(() => -1);
      if (failedStories !== 0) failures.push('some of your stories');
      for (const [name, id] of [['profiles', current.uid], ['pendingUsers', current.uid], ['blocks', current.uid]] as const) {
        try {
          await deleteDoc(doc(db, name, id));
        } catch {
          failures.push(`your ${name === 'pendingUsers' ? 'membership' : name} record`);
        }
      }

      if (failures.length > 0 && !warning) {
        setWarning(
          `We could not delete ${failures.join(', ')}. ` +
          'Tap “Continue deleting my account anyway” to delete your login regardless, ' +
          'or email admin@ashramamvibes.com and we will remove the rest for you.'
        );
        setArmed(false);
        setBusy(false);
        return;
      }

      await deleteUser(current);
      window.location.href = '/';
    } catch (err: any) {
      const code = err && err.code ? String(err.code) : '';
      setError(
        code.includes('wrong-password') || code.includes('invalid-credential')
          ? 'That password is not correct. Nothing was deleted.'
          : `Could not delete your account: ${err.message || 'please try again.'}`
      );
      setArmed(false);
      setBusy(false);
    }
  };

  return (
    <div className="iv-card acct-delete" style={{ padding: '20px 24px', marginTop: 16, maxWidth: 480, marginLeft: 'auto', marginRight: 'auto', width: '100%', boxSizing: 'border-box', border: '1px solid #eec9c9' }}>
      <h3 style={{ margin: '0 0 8px', fontSize: 18, fontWeight: 400, color: '#c0392b', fontFamily: "'Marcellus', Georgia, serif" }}>
        Delete my account
      </h3>
      {!open ? (
        <>
          <p style={{ margin: '0 0 12px', fontSize: 14, color: '#7a8ba0', lineHeight: 1.6 }}>
            Permanently delete your Ashramam login, profile, and your own
            Scrap Book posts and stories. This cannot be undone.
          </p>
          <button
            onClick={() => setOpen(true)}
            style={{
              padding: '10px 18px', borderRadius: 10, background: '#ffffff',
              color: '#c0392b', fontWeight: 600, border: '1px solid #eec9c9',
              cursor: 'pointer', fontSize: 14,
            }}
          >
            Delete my account…
          </button>
        </>
      ) : (
        <>
          <p style={{ margin: '0 0 12px', fontSize: 14, color: '#3d4b5c', lineHeight: 1.6 }}>
            This deletes your login and profile and, as far as the app can,
            your Scrap Book posts and stories. Comments you left on other
            members' posts, and anything other members posted, may remain —
            email admin@ashramamvibes.com if you want those removed too.
          </p>
          <label htmlFor="delete-password" style={{ display: 'block', fontSize: 14, fontWeight: 600, color: '#333a45', marginBottom: 6 }}>
            Enter your password to confirm
          </label>
          <input
            id="delete-password"
            type="password"
            value={password}
            onChange={(e) => { setPassword(e.target.value); setArmed(false); }}
            autoComplete="current-password"
            style={{
              width: '100%', padding: '10px 12px', borderRadius: 10,
              border: '1px solid #bccfdd', fontSize: 15, boxSizing: 'border-box',
              background: 'rgba(255,255,255,0.7)', outline: 'none',
            }}
          />
          {warning && (
            <p style={{ margin: '12px 0 0', fontSize: 14, color: '#92400e', background: '#fffbeb', border: '1px solid #fde68a', borderRadius: 10, padding: '10px 12px', lineHeight: 1.6 }}>
              {warning}
            </p>
          )}
          {error && <p style={{ margin: '12px 0 0', fontSize: 14, color: '#b91c1c' }}>{error}</p>}
          <div style={{ display: 'flex', gap: 8, marginTop: 16, flexWrap: 'wrap' }}>
            <button
              onClick={handleDelete}
              disabled={busy || !password}
              style={{
                padding: '10px 18px', borderRadius: 10, border: 'none',
                background: armed ? '#c0392b' : '#ffffff',
                color: armed ? '#ffffff' : '#c0392b',
                boxShadow: armed ? 'none' : 'inset 0 0 0 1px #eec9c9',
                fontWeight: 600, fontSize: 14,
                cursor: busy || !password ? 'not-allowed' : 'pointer',
                opacity: busy || !password ? 0.55 : 1,
              }}
            >
              {busy
                ? 'Deleting…'
                : armed
                  ? (warning ? 'Tap again to continue deleting my account anyway' : 'Tap again to permanently delete my account')
                  : (warning ? 'Continue deleting my account anyway' : 'Permanently delete my account')}
            </button>
            <button
              onClick={() => { setOpen(false); setArmed(false); setPassword(''); setError(''); setWarning(''); }}
              disabled={busy}
              style={{
                padding: '10px 18px', borderRadius: 10, border: '1px solid #c5bcd6',
                background: '#ffffff', color: '#1a2b52', fontWeight: 600, fontSize: 14,
                cursor: busy ? 'not-allowed' : 'pointer',
              }}
            >
              Cancel
            </button>
          </div>
        </>
      )}
    </div>
  );
};

const Account: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [profileLoading, setProfileLoading] = useState(true);
  const navigate = useNavigate();

  // Wait for the auth session to resolve before rendering (avoids a
  // "Not logged in" flash on cold start)
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // Load the member's profile info (name, location, bio) from Firestore
  useEffect(() => {
    if (!user) {
      setProfileLoading(false);
      return;
    }
    const fetchProfile = async () => {
      setProfileLoading(true);
      try {
        const snap = await getDoc(doc(db, 'profiles', user.uid));
        if (snap.exists()) {
          const data = snap.data();
          setProfile({
            name: data.name || '',
            location: data.location || '',
            bio: data.bio || ''
          });
        } else {
          setProfile(null);
        }
      } catch {
        setProfile(null);
      }
      setProfileLoading(false);
    };
    fetchProfile();
  }, [user]);

  const handleLogout = async () => {
    await auth.signOut();
    window.location.href = '/';
  };

  const goToProfile = () => {
    navigate('/profile');
  };

  const displayName = profile?.name || user?.email?.split('@')[0] || '';

  return (
    <div className="iv-page iv-page-narrow" style={{ paddingTop: '24px', paddingBottom: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 20 }}>
        <img src="/newlogo.svg" alt="Ashramam" style={{ height: 40, opacity: 0.9 }} />
      </div>
      {authLoading || profileLoading ? (
        <p style={{ textAlign: 'center', color: '#7a8ba0' }}>Loading your profile…</p>
      ) : user ? (
        <>
          <ProfileCard
            profile={profile}
            email={user.email}
            displayName={displayName}
            photoUrl={getProfilePhoto(user.email || '')}
            onEdit={goToProfile}
            onSignOut={handleLogout}
          />
          <BlockedMembers user={user} />
          <DeleteAccountSection user={user} />
        </>
      ) : (
        <p style={{ textAlign: 'center', color: '#7a8ba0' }}>Not logged in.</p>
      )}

      {/* Spacer so content isn't hidden behind the bottom nav */}
      <div className="iv-dock-spacer" />
      <BottomNavigation />
    </div>
  );
};

export default Account;
