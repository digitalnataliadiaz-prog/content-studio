export default async function handler(req, res) {
  const { code, error } = req.query;
  const base = `https://${req.headers.host}`;
  if (error) return res.redirect(`${base}/?tt_error=${encodeURIComponent(error)}#tt_error`);

  const key    = process.env.TIKTOK_CLIENT_KEY;
  const secret = process.env.TIKTOK_CLIENT_SECRET;
  const redirect = `${base}/api/tiktok/callback`;

  try {
    const r = await fetch('https://open.tiktokapis.com/v2/oauth/token/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'Cache-Control': 'no-cache' },
      body: new URLSearchParams({ client_key: key, client_secret: secret, code, grant_type: 'authorization_code', redirect_uri: redirect })
    });
    const d = await r.json();
    if (d.error && d.error !== 'ok') throw new Error(d.error_description || d.error);
    res.redirect(`${base}/?tt_token=${encodeURIComponent(d.access_token)}&tt_open_id=${d.open_id}#tt_connected`);
  } catch(e) {
    res.redirect(`${base}/?tt_error=${encodeURIComponent(e.message)}#tt_error`);
  }
}
