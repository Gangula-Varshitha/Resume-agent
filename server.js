const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');

const PORT = 8080;

// ── Serve static files ────────────────────────────────────────────────────────
function serveStatic(res, filePath, contentType) {
  fs.readFile(filePath, (err, data) => {
    if (err) { res.writeHead(404); res.end('Not found'); return; }
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(data);
  });
}

// ── Proxy POST to Anthropic ───────────────────────────────────────────────────
function proxyToAnthropic(req, res) {
  let body = '';
  req.on('data', chunk => body += chunk);
  req.on('end', () => {
    let parsed;
    try { parsed = JSON.parse(body); } 
    catch { res.writeHead(400); res.end('Bad JSON'); return; }

    const apiKey = parsed._apiKey;
    delete parsed._apiKey; // strip key before forwarding

    if (!apiKey) { res.writeHead(401); res.end(JSON.stringify({ error: { message: 'No API key provided' } })); return; }

    const payload = JSON.stringify(parsed);

    const options = {
      hostname: 'api.anthropic.com',
      path: '/v1/messages',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(payload),
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'anthropic-beta': 'web-search-2025-03-05'
      }
    };

    const proxyReq = https.request(options, proxyRes => {
      let data = '';
      proxyRes.on('data', chunk => data += chunk);
      proxyRes.on('end', () => {
        res.writeHead(proxyRes.statusCode, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
        res.end(data);
      });
    });

    proxyReq.on('error', err => {
      res.writeHead(500);
      res.end(JSON.stringify({ error: { message: err.message } }));
    });

    proxyReq.write(payload);
    proxyReq.end();
  });
}

// ── Main server ───────────────────────────────────────────────────────────────
const server = http.createServer((req, res) => {
  // CORS preflight
  if (req.method === 'OPTIONS') {
    res.writeHead(204, { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'Content-Type' });
    res.end(); return;
  }

  // API proxy
  if (req.method === 'POST' && req.url === '/api/claude') {
    proxyToAnthropic(req, res); return;
  }

  // Static files
  const ext = path.extname(req.url) || '.html';
  const file = req.url === '/' ? 'index.html' : req.url.slice(1);
  const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'application/javascript' };
  serveStatic(res, path.join(__dirname, file), types[ext] || 'text/plain');
});

server.listen(PORT, () => {
  console.log('\n✅  ATS Resume Agent running!');
  console.log(`   Open → http://localhost:${PORT}\n`);
});
