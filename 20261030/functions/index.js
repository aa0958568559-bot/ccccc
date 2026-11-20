const { onRequest } = require('firebase-functions/v2/https');
const { defineSecret } = require('firebase-functions/params');
const { initializeApp } = require('firebase-admin/app');
const { getAuth } = require('firebase-admin/auth');

initializeApp();

const lineChannelSecret = defineSecret('LINE_CHANNEL_SECRET');

exports.lineLogin = onRequest({
  region: 'asia-east1',
  cors: ['https://aa0958568559-bot.github.io'],
  secrets: [lineChannelSecret],
}, async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Only POST is allowed.' });

  const { code, redirectUri, nonce } = req.body || {};
  const channelId = process.env.LINE_CHANNEL_ID;
  const expectedRedirectUri = process.env.LINE_REDIRECT_URI;
  if (!channelId || !expectedRedirectUri) {
    return res.status(500).json({ error: 'LINE Login server configuration is incomplete.' });
  }
  if (typeof code !== 'string' || typeof nonce !== 'string' || redirectUri !== expectedRedirectUri) {
    return res.status(400).json({ error: 'Invalid LINE login request.' });
  }

  try {
    const tokenResponse = await fetch('https://api.line.me/oauth2/v2.1/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        grant_type: 'authorization_code',
        code,
        redirect_uri: expectedRedirectUri,
        client_id: channelId,
        client_secret: lineChannelSecret.value(),
      }),
    });
    if (!tokenResponse.ok) throw new Error('LINE token exchange failed.');
    const tokens = await tokenResponse.json();
    if (!tokens.id_token) throw new Error('LINE did not return an ID token.');

    const verifyResponse = await fetch('https://api.line.me/oauth2/v2.1/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ id_token: tokens.id_token, client_id: channelId }),
    });
    if (!verifyResponse.ok) throw new Error('LINE ID token verification failed.');
    const identity = await verifyResponse.json();
    if (!identity.sub || identity.nonce !== nonce) throw new Error('LINE identity or nonce check failed.');

    const customToken = await getAuth().createCustomToken(identity.sub, {
      provider: 'line',
      lineName: identity.name || '',
      linePicture: identity.picture || '',
    });
    return res.status(200).json({ customToken });
  } catch (error) {
    console.error('LINE login failed:', error.message);
    return res.status(401).json({ error: 'LINE 登入驗證失敗，請重新登入。' });
  }
});
