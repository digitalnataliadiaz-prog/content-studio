export default async function handler(req, res) {
  const { code, error } = req.query;
  const base = `https://${req.headers.host}`;
  if (error) return res.redirect(`${base}/?ig_error=${encodeURIComponent(error)}#ig_error`);

  const id     = process.env.INSTAGRAM_APP_ID;
  const secret = process.env.INSTAGRAM_APP_SECRET;
  const redirect = `${base}/api/instagram/callback`;

  try {
    // Short-lived token
    const r1 = await fetch(`https://graph.facebook.com/v19.0/oauth/access_token?client_id=${id}&redirect_uri=${encodeURIComponent(redirect)}&client_secret=${secret}&code=${code}`);
    const d1 = await r1.json();
    if (d1.error) throw new Error(d1.error.message);

    // Long-lived token (60 days)
    const r2 = await fetch(`https://graph.facebook.com/v19.0/oauth/access_token?grant_type=fb_exchange_token&client_id=${id}&client_secret=${secret}&fb_exchange_token=${d1.access_token}`);
    const d2 = await r2.json();
    const token = d2.access_token || d1.access_token;

    res.redirect(`${base}/?ig_token=${encodeURIComponent(token)}#ig_connected`);
  } catch(e) {
    res.redirect(`${base}/?ig_error=${encodeURIComponent(e.message)}#ig_error`);
  }
}
