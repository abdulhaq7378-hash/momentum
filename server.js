// Local preview: node server.js, then open http://localhost:7911
// The page is rebuilt from source/ on every refresh, so edit, save, refresh.
const http = require('http'), fs = require('fs'), path = require('path');
const build = require('./build.js');
const ROOT = __dirname, PORT = process.env.PORT || 7911;
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.mp4': 'video/mp4', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };
http.createServer((req, res) => {
  let p; try { p = decodeURIComponent(req.url.split('?')[0]); } catch (e) { res.writeHead(400); return res.end(); }
  if (p === '/' || p === '/index.html') {
    try { res.writeHead(200, { 'Content-Type': TYPES['.html'], 'Cache-Control': 'no-store' }); return res.end(build()); }
    catch (e) { console.error(e.message); return res.end('<pre>' + e.message + '</pre>'); }
  }
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT + path.sep)) { res.writeHead(403); return res.end(); }
  fs.stat(f, (err, st) => {
    if (err || !st.isFile()) { res.writeHead(404); return res.end('not found'); }
    const head = { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-store' };
    const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
    if (m && (m[1] || m[2])) {   // video needs range requests
      const s = m[1] ? +m[1] : Math.max(0, st.size - +m[2]), e = m[1] && m[2] ? Math.min(+m[2], st.size - 1) : st.size - 1;
      if (s > e) { res.writeHead(416, { 'Content-Range': 'bytes */' + st.size }); return res.end(); }
      res.writeHead(206, { ...head, 'Content-Range': `bytes ${s}-${e}/${st.size}`, 'Content-Length': e - s + 1 });
      return fs.createReadStream(f, { start: s, end: e }).pipe(res);
    }
    res.writeHead(200, { ...head, 'Content-Length': st.size }); fs.createReadStream(f).pipe(res);
  });
}).listen(PORT, () => console.log('Momentum is running at http://localhost:' + PORT));
