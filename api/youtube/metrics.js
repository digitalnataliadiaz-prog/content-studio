export default async function handler(req, res) {
  const { handle } = req.query;
  const key = process.env.YOUTUBE_API_KEY;
  if (!key) return res.status(500).json({ ok:false, error:'YOUTUBE_API_KEY not set' });
  const h = handle?.startsWith('@') ? handle : `@${handle}`;
  try {
    const r = await fetch(`https://www.googleapis.com/youtube/v3/channels?part=statistics,snippet&forHandle=${encodeURIComponent(h)}&key=${key}`);
    const d = await r.json();
    if (d.error) throw new Error(d.error.message);
    if (!d.items?.length) throw new Error('Canal no encontrado');
    const { statistics: s, snippet: sn } = d.items[0];
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.json({ ok:true, name:sn.title, avatar:sn.thumbnails?.medium?.url,
      subscribers:parseInt(s.subscriberCount||0), views:parseInt(s.viewCount||0), videos:parseInt(s.videoCount||0) });
  } catch(e) {
    res.status(500).json({ ok:false, error:e.message });
  }
}
