export default async function handler(req, res) {
  const { token } = req.query;
  if (!token) return res.status(400).json({ ok:false, error:'No token' });
  try {
    // Get Facebook pages
    const r1 = await fetch(`https://graph.facebook.com/v19.0/me/accounts?access_token=${token}`);
    const d1 = await r1.json();
    if (!d1.data?.length) throw new Error('No hay Páginas de Facebook. Conectá Instagram a una Página.');
    const page = d1.data[0];

    // Get IG Business Account linked to page
    const r2 = await fetch(`https://graph.facebook.com/v19.0/${page.id}?fields=instagram_business_account&access_token=${page.access_token}`);
    const d2 = await r2.json();
    const igId = d2.instagram_business_account?.id;
    if (!igId) throw new Error('No hay cuenta de Instagram Business vinculada a esta Página.');

    // Get IG stats
    const r3 = await fetch(`https://graph.facebook.com/v19.0/${igId}?fields=name,username,biography,followers_count,follows_count,media_count,profile_picture_url,website&access_token=${page.access_token}`);
    const stats = await r3.json();

    // Recent media
    const r4 = await fetch(`https://graph.facebook.com/v19.0/${igId}/media?fields=id,caption,like_count,comments_count,timestamp,thumbnail_url,media_type&limit=9&access_token=${page.access_token}`);
    const media = await r4.json();

    res.setHeader('Access-Control-Allow-Origin', '*');
    res.json({
      ok: true,
      name: stats.name, username: stats.username, bio: stats.biography,
      followers: stats.followers_count, following: stats.follows_count, posts: stats.media_count,
      avatar: stats.profile_picture_url, website: stats.website,
      recentMedia: media.data || [],
    });
  } catch(e) {
    res.status(500).json({ ok:false, error: e.message });
  }
}
