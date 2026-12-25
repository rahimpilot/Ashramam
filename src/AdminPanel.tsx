import React, { useEffect, useState } from 'react';
import { collection, getDocs, updateDoc, deleteDoc, doc } from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import { db, auth } from './firebase';
import { ADMIN_EMAIL } from './adminConfig';

interface PendingUser {
  uid: string;
  email: string;
  approved: boolean;
}

interface MemberReport {
  id: string;
  reporterEmail: string;
  targetType: string;
  targetId: string;
  targetAuthorEmail: string;
  category: string;
  details: string;
  status: string;
  createdAtLabel: string;
  createdAtMs: number;
}

const AdminPanel: React.FC = () => {
  const [pendingUsers, setPendingUsers] = useState<PendingUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [authorized, setAuthorized] = useState(false);
  const [reports, setReports] = useState<MemberReport[]>([]);
  const [reportsError, setReportsError] = useState('');
  const [confirmDeleteReportId, setConfirmDeleteReportId] = useState('');
  const navigate = useNavigate();

  // Only the admin may use this panel (rules enforce it server-side too)
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser && currentUser.email === ADMIN_EMAIL) {
        setAuthorized(true);
      } else {
        navigate('/');
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  useEffect(() => {
    if (!authorized) return;
    const fetchPending = async () => {
      setLoading(true);
      setError('');
      try {
        const snapshot = await getDocs(collection(db, 'pendingUsers'));
        const users: PendingUser[] = [];
        snapshot.forEach(docSnap => {
          const data = docSnap.data();
          if (!data.approved) {
            users.push({
              uid: docSnap.id,
              email: data.email || '',
              approved: false
            });
          }
        });
        setPendingUsers(users);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchPending();

    const fetchReports = async () => {
      try {
        const snapshot = await getDocs(collection(db, 'reports'));
        const list: MemberReport[] = [];
        snapshot.forEach(docSnap => {
          const data = docSnap.data();
          const created = data.createdAt && typeof data.createdAt.toDate === 'function'
            ? data.createdAt.toDate() : null;
          list.push({
            id: docSnap.id,
            reporterEmail: data.reporterEmail || '',
            targetType: data.targetType || '',
            targetId: data.targetId || '',
            targetAuthorEmail: data.targetAuthorEmail || '',
            category: data.category || '',
            details: data.details || '',
            status: data.status || 'new',
            createdAtLabel: created ? created.toLocaleString() : '',
            createdAtMs: created ? created.getTime() : 0,
          });
        });
        list.sort((a, b) => b.createdAtMs - a.createdAtMs);
        setReports(list);
      } catch (err: any) {
        setReportsError(err.message);
      }
    };
    fetchReports();
  }, [authorized]);

  const resolveReport = async (id: string) => {
    setReportsError('');
    try {
      await updateDoc(doc(db, 'reports', id), { status: 'resolved' });
      setReports(reports.map(r => (r.id === id ? { ...r, status: 'resolved' } : r)));
    } catch (err: any) {
      setReportsError(err.message);
    }
  };

  const deleteReport = async (id: string) => {
    if (confirmDeleteReportId !== id) {
      setConfirmDeleteReportId(id);
      return;
    }
    setReportsError('');
    try {
      await deleteDoc(doc(db, 'reports', id));
      setReports(reports.filter(r => r.id !== id));
      setConfirmDeleteReportId('');
    } catch (err: any) {
      setReportsError(err.message);
    }
  };

  const approveUser = async (uid: string) => {
    setError('');
    try {
      await updateDoc(doc(db, 'pendingUsers', uid), { approved: true });
      setPendingUsers(pendingUsers.filter(u => u.uid !== uid));
    } catch (err: any) {
      setError(err.message);
    }
  };

  const [armedReject, setArmedReject] = React.useState<string | null>(null);
  const rejectUser = async (uid: string, email: string) => {
    if (armedReject !== uid) { setArmedReject(uid); return; }
    setArmedReject(null);
    setError('');
    try {
      await deleteDoc(doc(db, 'pendingUsers', uid));
      setPendingUsers(pendingUsers.filter(u => u.uid !== uid));
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div style={{ maxWidth: 640, margin: '2rem auto', padding: '2rem', background: 'rgba(255, 255, 255, 0.72)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)', border: '1px solid rgba(255, 255, 255, 0.9)', borderRadius: 20, boxShadow: '0 6px 20px rgba(91, 155, 213, 0.18)' }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 400, marginBottom: '1rem' }}>Admin Panel</h2>
      {loading ? <p>Loading...</p> : (
        <>
          {error && <div style={{ color: 'red', marginBottom: 12 }}>{error}</div>}
          {pendingUsers.length === 0 ? <p>No pending users.</p> : (
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {pendingUsers.map(user => (
                <li key={user.uid} style={{ marginBottom: 16, padding: 12, border: '1px solid #eee', borderRadius: 8 }}>
                  <span style={{ fontWeight: 500 }}>{user.email}</span>
                  <button onClick={() => approveUser(user.uid)} style={{ marginLeft: 16, padding: '6px 16px', borderRadius: 6, background: '#5b9bd5', color: '#ffffff', border: 'none', cursor: 'pointer' }}>Approve</button>
                  <button onClick={() => rejectUser(user.uid, user.email)} style={{ marginLeft: 8, padding: '6px 16px', borderRadius: 6, background: '#ffffff', color: '#c0392b', border: '1px solid #c0392b', cursor: 'pointer' }}>{armedReject === user.uid ? 'Tap again to reject' : 'Reject'}</button>
                </li>
              ))}
            </ul>
          )}

          <h3 style={{ fontSize: '1.15rem', fontWeight: 400, margin: '2rem 0 0.75rem' }}>
            Member reports{reports.some(r => r.status === 'new') ? ` (${reports.filter(r => r.status === 'new').length} new)` : ''}
          </h3>
          {reportsError && <div style={{ color: 'red', marginBottom: 12 }}>{reportsError}</div>}
          {reports.length === 0 ? <p>No reports.</p> : (
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {reports.map(report => (
                <li key={report.id} style={{ marginBottom: 16, padding: 12, border: '1px solid #eee', borderRadius: 8, opacity: report.status === 'resolved' ? 0.65 : 1 }}>
                  <div style={{ fontWeight: 600, color: report.category === 'Child safety concern' ? '#c0392b' : undefined }}>
                    {report.category || 'Report'} · {report.status}
                  </div>
                  <div style={{ fontSize: 13, color: '#555', marginTop: 4, lineHeight: 1.6, wordBreak: 'break-word' }}>
                    {report.targetType} <code>{report.targetId}</code> by {report.targetAuthorEmail}<br />
                    Reported by {report.reporterEmail}{report.createdAtLabel ? ` · ${report.createdAtLabel}` : ''}
                    {report.details ? <><br />“{report.details}”</> : null}
                  </div>
                  {report.status !== 'resolved' && (
                    <button onClick={() => resolveReport(report.id)} style={{ marginTop: 8, padding: '6px 16px', borderRadius: 6, background: '#5b9bd5', color: '#ffffff', border: 'none', cursor: 'pointer' }}>Mark resolved</button>
                  )}
                  <button onClick={() => deleteReport(report.id)} style={{ marginTop: 8, marginLeft: 8, padding: '6px 16px', borderRadius: 6, background: confirmDeleteReportId === report.id ? '#fde8e8' : '#ffffff', color: '#c0392b', border: '1px solid #c0392b', cursor: 'pointer' }}>
                    {confirmDeleteReportId === report.id ? 'Tap again to delete' : 'Delete'}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </div>
  );
};

export default AdminPanel;
