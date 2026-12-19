import { Link } from 'react-router-dom';

const CONTACT_EMAIL = 'admin@ashramamvibes.com';

const pageStyle: React.CSSProperties = {
  minHeight: '100vh',
  background: '#dcd7e6',
  padding: '32px 16px 56px',
  boxSizing: 'border-box',
};

const cardStyle: React.CSSProperties = {
  maxWidth: 760,
  margin: '0 auto',
  background: '#ffffff',
  border: '1px solid #c5bcd6',
  borderRadius: 12,
  padding: 'clamp(24px, 5vw, 48px)',
  color: '#333a45',
  lineHeight: 1.65,
  fontSize: 16,
};

const titleStyle: React.CSSProperties = {
  color: '#1a2b52',
  fontWeight: 400,
  fontSize: 'clamp(30px, 6vw, 42px)',
  margin: '0 0 8px',
};

const headingStyle: React.CSSProperties = {
  color: '#1a2b52',
  fontWeight: 400,
  fontSize: 23,
  margin: '30px 0 8px',
};

function LegalShell({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main style={pageStyle}>
      <article style={cardStyle}>
        <p style={{ margin: '0 0 18px', letterSpacing: 2, fontSize: 12, color: '#6b7280' }}>
          ASHRAMAM
        </p>
        <h1 style={titleStyle}>{title}</h1>
        <p style={{ marginTop: 0, color: '#6b7280' }}>Last updated: December 2026</p>
        {children}
        <p style={{ marginTop: 36, borderTop: '1px solid #e5e0ef', paddingTop: 18 }}>
          Questions? Contact us at{' '}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </article>
    </main>
  );
}

export function PrivacyPolicy() {
  return (
    <LegalShell title="Privacy Policy">
      <p>
        Ashramam is a private community app for invited, admin-approved members.
        This policy explains what information the app collects, why it is used,
        and how you can ask for it to be deleted.
      </p>

      <h2 style={headingStyle}>Information we collect</h2>
      <ul>
        <li>
          <strong>Account information:</strong> your email address, profile name
          and user ID. Passwords are handled by Firebase Authentication and are
          not visible to the Ashramam admin.
        </li>
        <li>
          <strong>Content you choose to share:</strong> posts, photos, comments,
          reviews and other material you add for approved members.
        </li>
        <li>
          <strong>Royal Bank form details:</strong> Royal Bank is an inside joke
          and parody for members; Ashramam does not offer loans or other
          financial services. If you submit its form, the details you enter —
          such as name, amount, purpose, repayment period and any existing
          lender you name — are stored and sent to the admin.
        </li>
      </ul>

      <h2 style={headingStyle}>How we use information</h2>
      <p>
        We use this information only to operate Ashramam: creating and securing
        accounts, approving members, showing member content to other approved
        members, and responding to support or deletion requests.
      </p>
      <p>
        Ashramam has no advertising and does not sell personal information. We
        do not share it with third parties for their own use. Service providers
        that run the app on our behalf include Google Firebase for
        authentication and storage and Vercel for hosting.
      </p>

      <h2 style={headingStyle}>Who can see your content</h2>
      <p>
        Member content is intended for approved members only. Some public
        article pages and link-preview cards can be seen without signing in.
        Please do not post anything in Ashramam that you do not want other
        approved members to see.
      </p>

      <h2 style={headingStyle}>Security and retention</h2>
      <p>
        Information is encrypted in transit using HTTPS and Firebase's secure
        connections. We keep account and member content while your membership
        is active, unless you ask us to delete it sooner or we need to retain a
        limited record for security or legal reasons.
      </p>

      <h2 style={headingStyle}>Deleting your account or data</h2>
      <p>
        You can request deletion of your account, or of particular data without
        deleting your account, at any time. See{' '}
        <Link to="/delete-account">Delete your Ashramam account</Link> for the
        steps and what will be removed.
      </p>

      <h2 style={headingStyle}>Adults only</h2>
      <p>Ashramam is intended for adults aged 18 and over.</p>
    </LegalShell>
  );
}

export function DeleteAccount() {
  const subject = encodeURIComponent('Delete my Ashramam account');
  const body = encodeURIComponent(
    'Hello Ashramam admin,\n\nPlease delete my Ashramam account and associated data.\n\nAccount email: \n'
  );

  return (
    <LegalShell title="Delete your Ashramam account">
      <p>
        You can ask us to delete your Ashramam account and associated data at
        any time. Deleting the app from your phone does not delete your
        account, so please send a request using one of the steps below.
      </p>

      <h2 style={headingStyle}>How to request deletion</h2>
      <ol>
        <li>
          Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> from the
          email address used for your Ashramam account.
        </li>
        <li>Use the subject “Delete my Ashramam account”.</li>
        <li>
          Tell us the account email if it is different from the address you are
          writing from. We may ask you to confirm the request before deleting
          anything.
        </li>
      </ol>
      <p>
        <a href={`mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`}>
          Start a deletion request email
        </a>
      </p>

      <h2 style={headingStyle}>What will be deleted</h2>
      <p>
        We will delete your login and profile and the posts, photos, comments
        and other content associated with your account. A limited record may be
        retained only where needed for security or legal reasons.
      </p>
      <p>
        We aim to complete verified requests within 30 days and will confirm by
        email when deletion is complete.
      </p>

      <h2 style={headingStyle}>Delete some data without deleting your account</h2>
      <p>
        Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> and tell
        us what you want removed. You can also delete your own posts and
        comments inside Ashramam where those controls are available.
      </p>

      <p>
        Read our <Link to="/privacy">Privacy Policy</Link> for more about the
        information Ashramam collects and how it is used.
      </p>
    </LegalShell>
  );
}
