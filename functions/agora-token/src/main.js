import agora from 'agora-access-token';

const { RtcTokenBuilder } = agora;
const APP_ID = process.env.AGORA_APP_ID;
const CERT = process.env.AGORA_APP_CERTIFICATE;

export default async ({ req, res, log, error }) => {
  if (!APP_ID || !CERT) {
    error('AGORA_APP_ID or AGORA_APP_CERTIFICATE is not set');
    return res.json(
      { error: 'Call service is not configured.' },
      503
    );
  }

  const headers = req.headers || {};
  const userId =
    headers['x-appwrite-user-id'] ||
    headers['X-Appwrite-User-Id'];

  if (!userId) {
    return res.json({ error: 'Authentication required.' }, 401);
  }

  let payload = {};
  try {
    payload = typeof req.body === 'string'
      ? JSON.parse(req.body || '{}')
      : req.body || {};
  } catch {
    return res.json({ error: 'Body must be JSON.' }, 400);
  }

  const channel = String(payload.channel || '').trim();

  if (!/^[a-zA-Z0-9_-]{1,64}$/.test(channel)) {
    return res.json({ error: 'A valid channel is required.' }, 400);
  }

  let hash = 2166136261;
  for (const ch of String(userId)) {
    hash ^= ch.charCodeAt(0);
    hash = Math.imul(hash, 16777619);
  }

  const uid = (hash >>> 0) % 2147483646 + 1;
  const expiresAt = Math.floor(Date.now() / 1000) + 3600;

  const token = RtcTokenBuilder.buildTokenWithUid(
    APP_ID,
    CERT,
    channel,
    uid,
    1,
    expiresAt
  );

  log(`Agora token issued for authenticated user in channel ${channel}`);

  return res.json({
    token,
    channel,
    uid,
    expiresAt,
    appId: APP_ID
  });
};
