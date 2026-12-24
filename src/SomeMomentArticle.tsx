import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import BottomNavigation from './BottomNavigation';
import StoryEngagement from './StoryEngagement';
import { MOMENT_ARTICLES } from './someMomentArticles';
import { auth } from './firebase';
import { onAuthStateChanged, User } from 'firebase/auth';

/** A single Some Moments photo article — members only. */
const SomeMomentArticle: React.FC = () => {
  const navigate = useNavigate();
  const { articleSlug } = useParams<{ articleSlug: string }>();
  const [copied, setCopied] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  // Current member, for the comments box (page is members-only already).
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, setUser);
    return () => unsub();
  }, []);

  const article = MOMENT_ARTICLES.find((a) => a.slug === articleSlug);

  const copyArticleLink = async () => {
    if (!article) return;
    // ?v=2 busts WhatsApp's aggressive preview cache — bump on stale previews.
    const url = `https://www.ashramamvibes.com/some-moment/${article.slug}?v=2`;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = url;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch { /* clipboard unavailable */ }
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #d9d4e9 0%, #f0ebf9 55%, #e3def0 100%)',
      fontFamily: "'Marcellus', Georgia, serif"
    }}>
      {/* Back Button */}
      <div style={{
        padding: '1rem 0.5rem',
        background: 'rgba(255, 255, 255, 0.78)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        boxShadow: '0 2px 12px rgba(91, 155, 213, 0.15)'
      }}>
        <button
          onClick={() => navigate('/some-moment')}
          style={{
            background: 'none',
            border: 'none',
            fontSize: '1.5rem',
            cursor: 'pointer',
            padding: '0.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            color: '#3a332a'
          }}
        >
          ← Back
        </button>
      </div>

      <div className="iv-page" style={{ paddingTop: '24px', paddingBottom: '24px' }}>
        {!article ? (
          <div style={{
            background: '#ffffff',
            border: '1px solid #d9d9d9',
            borderRadius: '12px',
            padding: '48px 24px',
            textAlign: 'center',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)'
          }}>
            <p style={{ fontSize: '18px', color: '#111111', margin: 0 }}>
              This story couldn&apos;t be found.
            </p>
          </div>
        ) : (
          <div style={{
            background: '#ffffff',
            border: '1px solid #d9d9d9',
            borderRadius: '12px',
            padding: '16px',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
              marginBottom: '12px',
              gap: '12px'
            }}>
              <button
                onClick={copyArticleLink}
                title="Copy link"
                style={{
                  background: 'transparent',
                  border: 'none',
                  padding: '6px',
                  fontSize: '20px',
                  cursor: 'pointer',
                  lineHeight: 1,
                  flexShrink: 0
                }}
              >
                {copied ? <span style={{ color: '#1c9c4c' }}>✓</span> : '🔗'}
              </button>
            </div>
            {article.image && (
              <img
                className="moment-article-img"
                src={article.image}
                alt={article.title}
                style={{
                  borderRadius: '8px',
                  marginBottom: '16px'
                }}
              />
            )}
            {article.paragraphs.map((p, i) => (
              <React.Fragment key={i}>
                <p
                  style={{
                    fontSize: '16px',
                    lineHeight: 1.7,
                    color: '#333333',
                    margin: i === article.paragraphs.length - 1 ? 0 : '0 0 16px 0'
                  }}
                >
                  {p}
                </p>
                {(article.bodyImages ?? [])
                  .filter((img) => img.after === i)
                  .map((img) => (
                    <img
                      key={img.src}
                      className="moment-article-img"
                      src={img.src}
                      alt={article.title}
                      loading="lazy"
                      style={{
                        borderRadius: '8px',
                        marginTop: '16px',
                        marginBottom: '16px'
                      }}
                    />
                  ))}
              </React.Fragment>
            ))}
            {/* Comments — residents comment right below the story. */}
            <StoryEngagement
              storyId={article.slug}
              user={user}
              collectionName="someMoments"
              showCopyLink={false}
              emptyText="No comments yet — be the first to share your thoughts."
            />
          </div>
        )}
      </div>

      {/* Spacer so content isn't hidden behind the bottom nav */}
      <div className="iv-dock-spacer" />
      <BottomNavigation />
    </div>
  );
};

export default SomeMomentArticle;
