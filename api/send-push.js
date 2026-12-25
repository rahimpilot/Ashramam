// Sends a web-push notification to stored subscriptions.
// Requires Vercel env: VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, PUSH_SECRET
const webpush = require('web-push');
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  if (req.headers['x-push-secret'] !== process.env.PUSH_SECRET) return res.status(401).json({ error: 'unauthorized' });
  const { subscriptions, title, body, url } = req.body || {};
  if (!Array.isArray(subscriptions) || !title) return res.status(400).json({ error: 'subscriptions + title required' });
  webpush.setVapidDetails('mailto:admin@ashramamvibes.com', process.env.VAPID_PUBLIC_KEY, process.env.VAPID_PRIVATE_KEY);
  const payload = JSON.stringify({ title, body: body || '', url: url || '/hangout' });
  const results = await Promise.allSettled(subscriptions.map((s) => webpush.sendNotification(s, payload)));
  res.status(200).json({ sent: results.filter((r) => r.status === 'fulfilled').length, failed: results.filter((r) => r.status === 'rejected').length });
};
