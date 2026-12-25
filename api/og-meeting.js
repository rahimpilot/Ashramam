const SITE = 'https://www.ashramamvibes.com';
const MEETINGS = {
  'december-20th-2026': { title: 'Meeting Minutes — December 20th, 2026', desc: 'Marzook, Riyaz, Hyder, Priven (briefly!) and Rahim. A newborn star, a free bird in Udupi, and a black beast. Members only — tap to open.' },
  'november-2nd-2025': { title: 'Meeting Minutes — November 2nd, 2025', desc: 'What was discussed, decided and laughed about. Members only — tap to open.' },
  'october-5th-2025': { title: 'Meeting Minutes — October 5th, 2025', desc: 'What was discussed, decided and laughed about. Members only — tap to open.' },
  'september-7th-2025': { title: 'Meeting Minutes — September 7th, 2025', desc: 'What was discussed, decided and laughed about. Members only — tap to open.' },
};
module.exports = (req, res) => {
  const slug = (req.query && req.query.meeting) || '';
  const m = MEETINGS[slug] || { title: 'Meeting Minutes | Ashramam', desc: 'What was discussed, decided and laughed about — members only. Tap to open.' };
  const url = `${SITE}/meeting-minutes${slug ? '/' + slug : ''}`;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.status(200).send(`<!doctype html><html><head><meta charset="utf-8">
<title>${m.title}</title>
<meta property="og:type" content="article">
<meta property="og:site_name" content="Ashramam">
<meta property="og:title" content="${m.title}">
<meta property="og:description" content="${m.desc}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/logo512.png">
<meta property="og:image:width" content="512">
<meta property="og:image:height" content="512">
<meta name="twitter:card" content="summary">
<meta name="twitter:title" content="${m.title}">
<meta name="twitter:description" content="${m.desc}">
<meta name="twitter:image" content="${SITE}/logo512.png">
</head><body>${m.title}</body></html>`);
};
