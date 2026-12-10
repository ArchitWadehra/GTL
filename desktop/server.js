// The desktop app's tiny web server: serves the built game to this computer only (127.0.0.1),
// with byte ranges so songs and clips can be skipped through.
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 47823;
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.mp4': 'video/mp4',
  '.json': 'application/json', '.txt': 'text/plain; charset=utf-8',
};

function serve(ROOT, req, res) {
  let rel;
  try {
    rel = decodeURIComponent(req.url.split('?')[0]);
  } catch (e) {
    res.writeHead(400);
    return res.end();
  }
  if (rel === '/') rel = '/index.html';
  const file = path.normalize(path.join(ROOT, rel));
  // only files inside the game folder
  if (file !== ROOT && !file.startsWith(ROOT + path.sep)) { res.writeHead(403); return res.end(); }
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) { res.writeHead(404); return res.end('not found'); }
    const type = TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream';
    const range = req.headers.range && /bytes=(\d*)-(\d*)/.exec(req.headers.range);
    if (range) {
      // songs and clips: let the player jump around (seek bar, J / L)
      const start = range[1] ? parseInt(range[1], 10) : 0;
      const end = range[2] ? Math.min(parseInt(range[2], 10), st.size - 1) : st.size - 1;
      if (start >= st.size || start > end) { res.writeHead(416, { 'Content-Range': `bytes */${st.size}` }); return res.end(); }
      res.writeHead(206, { 'Content-Type': type, 'Content-Length': end - start + 1, 'Content-Range': `bytes ${start}-${end}/${st.size}`, 'Accept-Ranges': 'bytes' });
      fs.createReadStream(file, { start, end }).pipe(res);
    } else {
      res.writeHead(200, { 'Content-Type': type, 'Content-Length': st.size, 'Accept-Ranges': 'bytes' });
      fs.createReadStream(file).pipe(res);
    }
  });
}

function startServer(ROOT, port = PORT) {
  return new Promise((resolve) => {
    const handler = (req, res) => serve(ROOT, req, res);
    const server = http.createServer(handler);
    server.once('error', () => {
      // the usual port is busy: use any free one (saves from the usual port won't show this time)
      const spare = http.createServer(handler);
      spare.listen(0, '127.0.0.1', () => resolve(spare.address().port));
    });
    server.listen(port, '127.0.0.1', () => resolve(port));
  });
}

module.exports = { startServer };
