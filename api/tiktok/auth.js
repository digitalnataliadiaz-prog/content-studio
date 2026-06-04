export default function handler(req, res) {
  const key = process.env.TIKTOK_CLIENT_KEY;
  const base = `https://${req.headers.host}`;
  const redirect = `${base}/api/tiktok/callback`;
  const scope = 'user.info.basic,video.list';
  const state = Math.random().toString(36).slice(2);
  const url = `https://www.tiktok.com/v2/auth/authorize/?client_key=${key}&scope=${scope}&response_type=code&redirect_uri=${encodeURIComponent(redirect)}&state=${state}`;
  res.redirect(302, url);
}
