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

function resolveRoute(rawUrl, host = 'localhost') {
  const parsed = new URL(rawUrl || '/', `http://${host || 'localhost'}`);
  let rawPath = parsed.pathname || '/';

  if (rawPath === '/api/index') {
    const rewrittenPath = parsed.searchParams.get('__path');
    rawPath = rewrittenPath ? (rewrittenPath.startsWith('/') ? rewrittenPath : '/' + rewrittenPath) : '/';
  } else if (rawPath.startsWith('/.netlify/functions/server')) {
    const subPath = rawPath.slice('/.netlify/functions/server'.length);
    rawPath = subPath || '/';
  }

  const pathname = rawPath.replace(/\/+$/, '') || '/';

  if (pathname.startsWith('/assets/')) {
    return { kind: 'asset', pathname };
  }

  const view = parsed.searchParams.get('mv_view');
  const category = parsed.searchParams.get('mv_category');

  if (view === 'services' || pathname === '/services') {
    return { kind: 'html', statusCode: 200, html: renderServicesPage() };
  }
  if (view === 'prices' || pathname === '/prices' || pathname === '/faq') {
    return { kind: 'html', statusCode: 200, html: renderPricesPage() };
  }
  if (view === 'gallery' || pathname === '/gallery') {
    return { kind: 'html', statusCode: 200, html: renderGalleryPage() };
  }
  if (view === 'about' || pathname === '/about' || pathname === '/contact') {
    return { kind: 'html', statusCode: 200, html: renderAboutPage() };
  }
  if (view === 'hair-studio' || pathname === '/hair-studio') {
    return { kind: 'html', statusCode: 200, html: renderHairStudioPage() };
  }
  if (view === 'bridal-planner' || pathname === '/bridal-planner') {
    return { kind: 'html', statusCode: 200, html: renderBridalPlannerPage() };
  }
  if (view === 'service') {
    return { kind: 'html', statusCode: 200, html: renderServiceCategoryPage(category || 'hair') };
  }
  if (pathname.startsWith('/service/')) {
    const slug = pathname.slice('/service/'.length);
    return { kind: 'html', statusCode: 200, html: renderServiceCategoryPage(slug || 'hair') };
  }

  if (pathname === '/' || pathname === '/index.html') {
    return { kind: 'html', statusCode: 200, html: renderHomepage() };
  }

  return { kind: 'html', statusCode: 404, html: renderHomepage() };
}

function handleRequest(req, res) {
  const result = resolveRoute(req.url, req.headers.host);
  if (result.kind === 'asset') {
    serveStaticAsset(res, result.pathname);
    return;
  }
  sendHtml(res, result.statusCode, result.html);
}

const server = http.createServer(handleRequest);

if (require.main === module) {
  server.listen(PORT, HOST, () => {
    console.log(`SanSha Beauty Lounge server listening at http://${HOST}:${PORT}/`);
  });
}

module.exports = handleRequest;
module.exports.handleRequest = handleRequest;
module.exports.resolveRoute = resolveRoute;
