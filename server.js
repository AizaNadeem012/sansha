const http = require('http');
const fs = require('fs');
const path = require('path');
const { URL } = require('url');

const {
  renderHomepage,
  renderServicesPage,
  renderServiceCategoryPage,
  renderPricesPage,
  renderGalleryPage,
  renderAboutPage,
  renderHairStudioPage,
  renderBridalPlannerPage,
} = require('./src/templates/pages');

const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || (process.env.PORT ? '0.0.0.0' : '127.0.0.1');
const ROOT_DIR = __dirname;
const ASSETS_DIR = path.join(ROOT_DIR, 'assets');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ttf': 'font/ttf',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
};

function sendHtml(res, status, html) {
  res.writeHead(status, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(html);
}

function serveStaticAsset(res, reqPath) {
  const safePath = path.normalize(reqPath).replace(/^(\.\.[/\\])+/, '');
  const fullPath = path.join(ROOT_DIR, safePath);

  if (!fullPath.startsWith(ASSETS_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.stat(fullPath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }

    const ext = path.extname(fullPath).toLowerCase();
    const mime = MIME_TYPES[ext] || 'application/octet-stream';
    const cacheHeader = ext === '.js' || ext === '.css' ? 'no-cache' : 'public, max-age=3600';
    res.writeHead(200, {
      'Content-Type': mime,
      'Cache-Control': cacheHeader,
    });
    fs.createReadStream(fullPath).pipe(res);
  });
}

function handleRequest(req, res) {
  const parsed = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  let rawPath = parsed.pathname || '/';
  if (rawPath === '/api/index') {
    const rewrittenPath = parsed.searchParams.get('__path');
    rawPath = rewrittenPath ? (rewrittenPath.startsWith('/') ? rewrittenPath : '/' + rewrittenPath) : '/';
  }
  const pathname = rawPath.replace(/\/+$/, '') || '/';

  if (pathname.startsWith('/assets/')) {
    serveStaticAsset(res, pathname);
    return;
  }

  const view = parsed.searchParams.get('mv_view');
  const category = parsed.searchParams.get('mv_category');

  if (view === 'services' || pathname === '/services') {
    sendHtml(res, 200, renderServicesPage());
    return;
  }
  if (view === 'prices' || pathname === '/prices' || pathname === '/faq') {
    sendHtml(res, 200, renderPricesPage());
    return;
  }
  if (view === 'gallery' || pathname === '/gallery') {
    sendHtml(res, 200, renderGalleryPage());
    return;
  }
  if (view === 'about' || pathname === '/about' || pathname === '/contact') {
    sendHtml(res, 200, renderAboutPage());
    return;
  }
  if (view === 'hair-studio' || pathname === '/hair-studio') {
    sendHtml(res, 200, renderHairStudioPage());
    return;
  }
  if (view === 'bridal-planner' || pathname === '/bridal-planner') {
    sendHtml(res, 200, renderBridalPlannerPage());
    return;
  }
  if (view === 'service') {
    sendHtml(res, 200, renderServiceCategoryPage(category || 'hair'));
    return;
  }
  if (pathname.startsWith('/service/')) {
    const slug = pathname.slice('/service/'.length);
    sendHtml(res, 200, renderServiceCategoryPage(slug || 'hair'));
    return;
  }

  if (pathname === '/' || pathname === '/index.html') {
    sendHtml(res, 200, renderHomepage());
    return;
  }

  sendHtml(res, 404, renderHomepage());
}

const server = http.createServer(handleRequest);

if (require.main === module) {
  server.listen(PORT, HOST, () => {
    console.log(`SanSha Beauty Lounge server listening at http://${HOST}:${PORT}/`);
  });
}

module.exports = handleRequest;
