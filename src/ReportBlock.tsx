import React, { useState } from 'react';
import {
  addDoc,
  arrayRemove,
  arrayUnion,
  collection,
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { db } from './firebase';

/** Report + block controls for member-generated content (UGC).
 *
 *  Reports are written to the `reports` collection, which only the admin
 *  can read (see firestore.rules). The category list includes a child
 *  safety option so members can raise child-safety concerns in-app, as
 *  described on the public /child-safety page.
 *
 *  Blocks are stored on `blocks/{uid}` as a list of blocked author emails;
 *  the feed filters those authors out. Members can unblock from Account. */

export const REPORT_CATEGORIES = [
  'Child safety concern',
  'Harassment or bullying',
  'Sexual content',
  'Spam or scam',
  'Other',
] as const;

export async function fetchBlockedEmails(uid: string): Promise<string[]> {
  const snap = await getDoc(doc(db, 'blocks', uid));
  if (!snap.exists()) return [];
  const emails = snap.data().blockedEmails;
  return Array.isArray(emails) ? emails.filter((e) => typeof e === 'string') : [];
}

export async function unblockEmail(uid: string, email: string): Promise<void> {
  await updateDoc(doc(db, 'blocks', uid), {
    blockedEmails: arrayRemove(email),
    updatedAt: serverTimestamp(),
  });
}

interface ReportBlockProps {
  /** Signed-in member doing the reporting/blocking. */
  reporterUid: string;
  reporterEmail: string;
  /** e.g. 'scrapbook-post' or 'scrapbook-comment' */
  targetType: string;
  targetId: string;
  targetAuthorEmail: string;
  /** Called after a successful block so the parent can hide the author. */
  onBlocked?: (email: string) => void;
  compact?: boolean;
}

const smallButton: React.CSSProperties = {
  background: 'none',
  border: 'none',
  color: '#6b7f92',
  fontSize: 13,
  fontWeight: 400,
  cursor: 'pointer',
  padding: '6px 10px',
  borderRadius: 8,
};

const ReportBlock: React.FC<ReportBlockProps> = ({
  reporterUid,
  reporterEmail,
  targetType,
  targetId,
  targetAuthorEmail,
  onBlocked,
  compact,
}) => {
  const [showForm, setShowForm] = useState(false);
  const [category, setCategory] = useState<string>(REPORT_CATEGORIES[0]);
  const [details, setDetails] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [confirmBlock, setConfirmBlock] = useState(false);
  const [blocking, setBlocking] = useState(false);

  const submitReport = async () => {
    setSubmitting(true);
    setError('');
    setMessage('');
    try {
      await addDoc(collection(db, 'reports'), {
        reporterUid,
        reporterEmail,
        targetType,
        targetId,
        targetAuthorEmail,
        category,
        details: details.trim(),
        status: 'new',
        createdAt: serverTimestamp(),
      });
      setMessage('Report sent. The admin will review it. Thank you.');
      setShowForm(false);
      setDetails('');
    } catch (err: any) {
      setError(`Could not send the report: ${err.message || 'please try again.'}`);
    } finally {
      setSubmitting(false);
    }
  };

  const handleBlock = async () => {
    if (!confirmBlock) {
      setConfirmBlock(true);
      return;
    }
    setBlocking(true);
    setError('');
    setMessage('');
    try {
      await setDoc(
        doc(db, 'blocks', reporterUid),
        { blockedEmails: arrayUnion(targetAuthorEmail), updatedAt: serverTimestamp() },
        { merge: true }
      );
      setConfirmBlock(false);
      setMessage('Blocked. You will no longer see posts from this member. You can unblock them from your Account page.');
      if (onBlocked) onBlocked(targetAuthorEmail);
    } catch (err: any) {
      setError(`Could not block this member: ${err.message || 'please try again.'}`);
    } finally {
      setBlocking(false);
    }
  };

  return (
    <div style={{ marginTop: compact ? 2 : 8 }}>
      <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center' }}>
        <button
          type="button"
          style={smallButton}
          onClick={() => { setShowForm(!showForm); setError(''); }}
        >
          🚩 Report
        </button>
        <button
          type="button"
          disabled={blocking}
          style={{
            ...smallButton,
            color: confirmBlock ? '#c0392b' : '#6b7f92',
            fontWeight: confirmBlock ? 600 : 400,
            cursor: blocking ? 'wait' : 'pointer',
          }}
          onClick={handleBlock}
        >
          {blocking ? 'Blocking…' : confirmBlock ? 'Tap again to block this member' : '🚫 Block'}
        </button>
        {confirmBlock && !blocking && (
          <button type="button" style={smallButton} onClick={() => setConfirmBlock(false)}>
            Cancel
          </button>
        )}
      </div>

      {showForm && (
        <div style={{
          marginTop: 8, padding: 12, background: '#f4f1fa',
          border: '1px solid #d9d2ea', borderRadius: 12, maxWidth: 460,
        }}>
          <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#333a45', marginBottom: 6 }}>
            Why are you reporting this?
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={{
              width: '100%', padding: '8px 10px', borderRadius: 8,
              border: '1px solid #c5bcd6', fontSize: 14, background: '#ffffff',
              boxSizing: 'border-box',
            }}
          >
            {REPORT_CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <textarea
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="Details for the admin (optional)"
            rows={3}
            style={{
              width: '100%', marginTop: 8, padding: '8px 10px', borderRadius: 8,
              border: '1px solid #c5bcd6', fontSize: 14, background: '#ffffff',
              boxSizing: 'border-box', resize: 'vertical', fontFamily: 'inherit',
            }}
          />
          <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
            <button
              type="button"
              disabled={submitting}
              onClick={submitReport}
              style={{
                padding: '8px 18px', borderRadius: 999, border: 'none',
                background: 'linear-gradient(to right, #5b9bd5, #4a86c8)',
                color: '#ffffff', fontWeight: 600, fontSize: 13,
                cursor: submitting ? 'wait' : 'pointer', opacity: submitting ? 0.6 : 1,
              }}
            >
              {submitting ? 'Sending…' : 'Send report'}
            </button>
            <button type="button" style={smallButton} onClick={() => setShowForm(false)}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {message && (
        <p style={{ margin: '6px 0 0', fontSize: 13, color: '#15803d' }}>{message}</p>
      )}
      {error && (
        <p style={{ margin: '6px 0 0', fontSize: 13, color: '#b91c1c' }}>{error}</p>
      )}
    </div>
  );
};

export default ReportBlock;
