// api/og-moment.js
//
// Dynamic Open Graph preview for Some Moments videos and photo articles.
//
//   /api/og-moment?m=<slug>        -> video card
//   /api/og-moment?article=<slug>  -> article card
// Served to WhatsApp / Facebook / Twitter crawlers through a User-Agent
// rewrite in vercel.json. Humans keep getting the SPA.
//
// Unknown or missing slugs fall back to the generic Some Moments card.

const SITE = 'https://www.ashramamvibes.com';
const FALLBACK_TITLE = 'Some Moments | Ashramam';
const FALLBACK_DESC = 'Short videos from the Ashramam crew — press play and watch right in the app. Tap to open.';
const FALLBACK_ARTICLE_DESC = 'A story from the Ashramam crew — members only. Tap to open.';

// Mirror of the video catalog in src/SomeMoments.tsx (slug -> { title, year, image }).
const MOMENTS = {
  'selfie-fight-2017': {
    title: 'Selfie Fight',
    year: '2017',
    image: `${SITE}/videos/selfie-fight-2017-thumb.jpg`,
  },
};

// Mirror of the article catalog in src/someMomentArticles.ts (slug -> { title, image }).
// Article share links carry ?v=2 (bumped 2026-11-09) so WhatsApp fetches a
// fresh preview card instead of its cached one.
const ARTICLES = {
  'hyder-mohammed-man-of-love': {
    title: 'Hyder Mohammed (Man of Love)',
    // Landscape 1200x630 version of the 3:4 portrait photo: WhatsApp's crawler
    // renders non-1.91:1 og:images unreliably, so the preview card uses this
    // blurred-background fit. The article itself keeps the full photo.
    image: `${SITE}/images/hyder-mohammed-man-of-love-og.jpg`,
    imgW: 1200,
    imgH: 630,
  },
  '350000-kilometres-of-love': {
    title: '350,000 Kilometres of Love',
    // Landscape 1200x630 version of the 3:4 portrait photo: WhatsApp's crawler
    // renders non-1.91:1 og:images unreliably, so the preview card uses this
    // blurred-background fit. The article itself keeps the full photo.
    image: `${SITE}/images/350000-kilometres-of-love-og.jpg`,
    imgW: 1200,
    imgH: 630,
  },
  'life-is-all-about-sex': {
    title: 'Life Is All About Sex',
    // Landscape 1200x630 version of the square photo: WhatsApp's crawler
    // renders non-1.91:1 og:images unreliably, so the preview card uses
    // this blurred-background fit. The article itself keeps the full photo.
    image: `${SITE}/images/life-is-all-about-sex-og.jpg`,
    imgW: 1200,
    imgH: 630,
  },
  'always-charmer': {
    title: 'Always Charmer',
    // Landscape 1200x630 version of the 4:3 photo: WhatsApp's crawler
    // renders non-1.91:1 og:images unreliably, so the preview card uses
    // this blurred-background fit. The article itself keeps the full photo.
    image: `${SITE}/images/always-charmer-og.jpg`,
    imgW: 1200,
    imgH: 630,
  },
  'hyder-in-mosque': {
    title: 'Hyder in Mosque',
    // Landscape 1200x630 version of the tall portrait photo: WhatsApp's
    // crawler renders very tall (3:4) og:images unreliably, so the preview
    // card uses this blurred-background fit. The article itself keeps the
    // full portrait photo.
    image: `${SITE}/images/hyder-in-mosque-og.jpg`,
    imgW: 1200,
    imgH: 630,
  },
  'roy-is-back-in-instagram': {
    title: 'Roy Is Back in Instagram',
    // Landscape 1200x630 version of the tall portrait photo: WhatsApp's
    // crawler renders very tall (9:16) og:images unreliably, so the preview
    // card uses this blurred-background fit. The article itself keeps the
    // full portrait photo.
    image: `${SITE}/images/roy-is-back-in-instagram-og.jpg`,
    imgW: 1200,
    imgH: 630,
  },
  'team-sensorium': {
    title: 'Team Sensorium',
    image: `${SITE}/images/team-sensorium.jpg`,
    imgW: 640,
    imgH: 640,
  },
  'soccer-players': {
    title: 'Foot Ball Players',
    image: `${SITE}/images/soccer-players.jpg`,
    imgW: 1280,
    imgH: 960,
  },
};

const FALLBACK_IMAGE = MOMENTS['selfie-fight-2017'].image;

const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

module.exports = async (req, res) => {
  const v = String(req.query.v || '');
  const vParam = (sep) => (v ? `${sep}v=${encodeURIComponent(v)}` : '');

  // Photo article card: /some-moment/<slug>
  const articleSlug = String(req.query.article || '');
  const art = ARTICLES[articleSlug];
  if (art) {
    return sendCard(res, {
      pageTitle: `${art.title} | Ashramam Some Moments`,
      desc: FALLBACK_ARTICLE_DESC,
      pageUrl: `${SITE}/some-moment/${encodeURIComponent(articleSlug)}${vParam('?')}`,
      image: art.image,
      imgW: art.imgW || 1280,
      imgH: art.imgH || 960,
      cta: 'Continue to the story →',
      takingTo: 'Taking you to the story…',
    });
  }

  // Video card: /some-moment?m=<slug>
  const slug = String(req.query.m || '');
  const moment = MOMENTS[slug];
  const titleText = moment ? `${moment.title}${moment.year ? ` (${moment.year})` : ''}` : null;
  return sendCard(res, {
    pageTitle: titleText ? `${titleText} | Ashramam Some Moments` : FALLBACK_TITLE,
    desc: FALLBACK_DESC,
    pageUrl: moment
      ? `${SITE}/some-moment?m=${encodeURIComponent(slug)}${vParam('&')}`
      : `${SITE}/some-moment`,
    image: moment ? moment.image : FALLBACK_IMAGE,
    imgW: 1080,
    imgH: 1080,
    cta: 'Continue to the video →',
    takingTo: 'Taking you to the video…',
  });
};

function sendCard(res, { pageTitle, desc, pageUrl, image, imgW, imgH, cta, takingTo }) {

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${esc(pageTitle)}</title>
  <meta name="description" content="${esc(desc)}" />
  <link rel="canonical" href="${esc(pageUrl)}" />
  <!-- Open Graph / WhatsApp / Facebook / LinkedIn / Telegram / Discord -->
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Ashramam - Community Network" />
  <meta property="og:url" content="${esc(pageUrl)}" />
  <meta property="og:title" content="${esc(pageTitle)}" />
  <meta property="og:description" content="${esc(desc)}" />
  <meta property="og:image" content="${esc(image)}" />
  <meta property="og:image:secure_url" content="${esc(image)}" />
  <meta property="og:image:type" content="image/jpeg" />
  <meta property="og:image:width" content="${imgW}" />
  <meta property="og:image:height" content="${imgH}" />
  <meta property="og:image:alt" content="${esc(pageTitle)}" />
  <!-- Twitter -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(pageTitle)}" />
  <meta name="twitter:description" content="${esc(desc)}" />
  <meta name="twitter:image" content="${esc(image)}" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <style>
    body { font-family: -apple-system, 'Segoe UI', sans-serif; background: #ece7f5; color: #1c2733;
           display: flex; align-items: center; justify-content: center; min-height: 100vh; margin: 0; }
    .card { background: #fff; border-radius: 20px; padding: 36px 40px; text-align: center;
            box-shadow: 0 12px 40px rgba(47,127,196,.18); max-width: 420px; margin: 24px; }
    a { color: #2f7fc4; font-weight: 700; }
  </style>
</head>
<body>
  <div class="card">
    <h1>${esc(pageTitle)}</h1>
    <p>${esc(takingTo)}</p>
    <p><a href="${esc(pageUrl)}">${esc(cta)}</a></p>
  </div>
  <script>window.location.replace(${JSON.stringify(pageUrl)});</script>
</body>
</html>`;

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  return res.status(200).send(html);
}
