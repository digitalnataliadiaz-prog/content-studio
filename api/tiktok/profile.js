export default async function handler(req, res) {
  const { token } = req.query;
  if (!token) return res.status(400).json({ ok:false, error:'No token' });
  try {
    const r = await fetch('https://open.tiktokapis.com/v2/user/info/?fields=open_id,union_id,avatar_url,display_name,bio_description,follower_count,following_count,likes_count,video_count', {
      headers: { Authorization: `Bearer ${token}` }
    });
    const d = await r.json();
    if (d.error?.code && d.error.code !== 'ok') throw new Error(d.error.message);
    const u = d.data?.user || {};
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.json({ ok:true, name:u.display_name, avatar:u.avatar_url, bio:u.bio_description,
      followers:u.follower_count, following:u.following_count, likes:u.likes_count, videos:u.video_count });
  } catch(e) {
    res.status(500).json({ ok:false, error:e.message });
  }
}
