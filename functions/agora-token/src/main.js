import pkg from 'agora-access-token';
const { RtcTokenBuilder, RtcRole } = pkg;
const APP_ID = process.env.AGORA_APP_ID;
const CERT = process.env.AGORA_APP_CERTIFICATE;

export default async ({ req, res, log, error }) => {
  if (!APP_ID || !CERT) {
    error('AGORA_APP_ID or AGORA_APP_CERTIFICATE is not set');
    return res.json({ error: 'Call service is not configured.' }, 503);
  }
  let payload = {};
  try {
    payload = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
  } catch {
    return res.json({ error: 'Body must be JSON.' }, 400);
  }
  const channel = String(payload.channel || '').trim();
  const uid = Number(payload.uid);
  if (!channel || !Number.isInteger(uid) || uid <= 0) {
    return res.json({ error: 'channel and uid are required.' }, 400);
  }
  const expiresAt = Math.floor(Date.now() / 1000) + 3600;
  const token = RtcTokenBuilder.buildTokenWithUid(APP_ID, CERT, channel, uid, RtcRole.PUBLISHER, expiresAt);
  log(`token issued for ${channel}`);
  return res.json({ token, channel, uid, expiresAt, appId: APP_ID });
};
