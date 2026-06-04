export default function handler(req, res) {
  const id = process.env.INSTAGRAM_APP_ID;
  const base = `https://${req.headers.host}`;
  const redirect = `${base}/api/instagram/callback`;
  const scope = 'pages_show_list,instagram_basic,instagram_manage_insights,pages_read_engagement';
  const url = `https://www.facebook.com/v19.0/dialog/oauth?client_id=${id}&redirect_uri=${encodeURIComponent(redirect)}&scope=${scope}&response_type=code`;
  res.redirect(302, url);
}
