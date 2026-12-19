import { Link } from 'react-router-dom';

const CONTACT_EMAIL = 'admin@ashramamvibes.com';

/** Recorded on the signup document when a member accepts the Terms. */
export const TERMS_VERSION = '2026-12';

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
          <strong>Reports and blocks:</strong> if you report a post or comment,
          we keep the report — your email address, the reason and details you
          give, and a reference to the reported content — so the admin can
          review it. If you block a member, we keep that choice on your
          account so their posts stay hidden from you.
        </li>
        <li>
          <strong>Royal Bank:</strong> Royal Bank is an inside joke and parody
          for members; Ashramam does not offer loans or other financial
          services, and the Royal Bank page collects no application or
          financial details.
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
        You can delete your account yourself inside Ashramam, on your Account
        page, or request deletion of your account — or of particular data
        without deleting your account — at any time. See{' '}
        <Link to="/delete-account">Delete your Ashramam account</Link> for the
        steps and what will be removed.
      </p>

      <h2 style={headingStyle}>Adults only</h2>
      <p>
        Ashramam is intended for adults aged 18 and over. See our{' '}
        <Link to="/child-safety">Child Safety Standards</Link> and{' '}
        <Link to="/terms">Terms of Use</Link>.
      </p>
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

      <h2 style={headingStyle}>Delete it yourself in the app</h2>
      <p>
        Sign in, open your <strong>Account</strong> page, and use “Delete my
        account” at the bottom. You will be asked for your password to confirm.
        This deletes your login and profile and, as far as the app can, your
        Scrap Book posts and stories. Comments you left on other members'
        posts may remain; email us if you want those removed too.
      </p>

      <h2 style={headingStyle}>Or request deletion by email</h2>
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

export function ChildSafety() {
  return (
    <LegalShell title="Child Safety Standards">
      <p>
        Ashramam is a private community app for adults aged 18 and over.
        Membership is invite-only: every account is reviewed and approved by
        the admin before it can sign in. These standards explain our rules on
        child safety and how to report a concern.
      </p>

      <h2 style={headingStyle}>Zero tolerance</h2>
      <p>
        Ashramam has zero tolerance for child sexual abuse and exploitation
        (CSAE) and for child sexual abuse material (CSAM) in any form. This
        includes, without limitation:
      </p>
      <ul>
        <li>Any sexual content involving a person under 18, real or depicted.</li>
        <li>Grooming, sextortion, trafficking, or soliciting a minor.</li>
        <li>Sexualising minors in text, images, video, or links.</li>
        <li>Sharing, requesting, or linking to CSAM anywhere in the app.</li>
      </ul>
      <p>
        Any account involved in such activity will be removed, and the matter
        reported to the authorities as described below.
      </p>

      <h2 style={headingStyle}>How to report a child safety concern</h2>
      <ul>
        <li>
          <strong>In the app:</strong> tap <strong>Report</strong> on the post
          or comment in the Scrap Book, choose{' '}
          <strong>“Child safety concern”</strong>, and send the report.
          Reports go to the admin for review.
        </li>
        <li>
          <strong>By email:</strong> write to{' '}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> with as much
          detail as you can safely share (who, what, and where in the app).
          Please do not attach or forward illegal material.
        </li>
        <li>
          <strong>If a child is in immediate danger,</strong> contact your
          local police or emergency services first.
        </li>
      </ul>

      <h2 style={headingStyle}>What we do with reports</h2>
      <p>
        The admin reviews every child safety report personally. Where a report
        is substantiated, we remove the content, remove the member's access to
        Ashramam, and preserve relevant records. We report apparent child
        sexual abuse material and exploitation to the appropriate authorities
        as required by law, which may include the National Center for Missing
        &amp; Exploited Children (NCMEC) CyberTipline, the Canadian Centre for
        Child Protection's Cybertip.ca, and/or local police.
      </p>
      <p>
        Because Ashramam is a small, invite-only community, moderation is done
        by the admin reviewing member reports; we do not claim automated
        detection of illegal content.
      </p>

      <h2 style={headingStyle}>Contact</h2>
      <p>
        Child safety questions or concerns: {' '}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. See also our{' '}
        <Link to="/terms">Terms of Use</Link> and{' '}
        <Link to="/privacy">Privacy Policy</Link>.
      </p>
    </LegalShell>
  );
}

export function TermsOfUse() {
  return (
    <LegalShell title="Terms of Use">
      <p>
        Ashramam is a private community app for invited, admin-approved adults
        (18+). By creating an account you agree to these terms. If you do not
        agree, please do not use Ashramam.
      </p>

      <h2 style={headingStyle}>Your account</h2>
      <ul>
        <li>You must be 18 or over, and the admin must approve your account.</li>
        <li>Keep your password to yourself; you are responsible for activity on your account.</li>
        <li>Give accurate information and do not impersonate anyone else.</li>
      </ul>

      <h2 style={headingStyle}>Content you post</h2>
      <p>
        You are responsible for the posts, photos, comments, and other content
        you share. You keep ownership of your content; by posting it you allow
        Ashramam to show it to approved members as part of running the app.
      </p>
      <p>You must not post content that:</p>
      <ul>
        <li>is illegal, or encourages or enables illegal activity;</li>
        <li>
          involves the sexual abuse or exploitation of a child, or sexual
          content involving anyone under 18 — see our{' '}
          <Link to="/child-safety">Child Safety Standards</Link>;
        </li>
        <li>harasses, threatens, or bullies another person;</li>
        <li>is hateful toward a person or group, or incites violence;</li>
        <li>is spam, a scam, or deceptive;</li>
        <li>shares someone else's private information without their permission;</li>
        <li>infringes someone else's copyright or other rights.</li>
      </ul>

      <h2 style={headingStyle}>Reporting and blocking</h2>
      <p>
        Every post and comment in the Scrap Book has <strong>Report</strong>{' '}
        and <strong>Block</strong> controls. Reporting sends the content
        reference and your reason to the admin for review; blocking hides that
        member's posts from you. You can also report anything by emailing{' '}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>

      <h2 style={headingStyle}>Moderation and termination</h2>
      <p>
        The admin may remove content that breaks these terms and may suspend
        or terminate accounts that break them, without notice where the breach
        is serious. Suspected illegal activity, including any child safety
        matter, may be reported to the authorities as required by law.
      </p>

      <h2 style={headingStyle}>Deleting your account</h2>
      <p>
        You can delete your account at any time from your Account page inside
        the app, or by following the steps at{' '}
        <Link to="/delete-account">Delete your Ashramam account</Link>.
      </p>

      <h2 style={headingStyle}>The service</h2>
      <p>
        Ashramam is a small community app provided as-is, without warranties.
        Features may change or be removed, and the app may occasionally be
        unavailable. To the extent permitted by law, the admin is not liable
        for content posted by members or for losses arising from use of the
        app.
      </p>

      <h2 style={headingStyle}>Changes to these terms</h2>
      <p>
        These terms may be updated from time to time; the version in force is
        the one published on this page. Continuing to use Ashramam after a
        change means you accept the updated terms.
      </p>
    </LegalShell>
  );
}
