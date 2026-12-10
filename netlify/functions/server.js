const { resolveRoute } = require('../../server');

function extractRequestUrl(event) {
  if (event && event.rawUrl) {
    return event.rawUrl;
  }

  const reqPath = (event && event.path) || '/';
  let query = (event && event.rawQuery) || '';
  if (!query && event && event.queryStringParameters) {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(event.queryStringParameters)) {
      if (value !== undefined && value !== null) {
        params.append(key, String(value));
      }
    }
    query = params.toString();
  }

  return query ? `${reqPath}?${query}` : reqPath;
}

exports.handler = async function handler(event) {
  const host = (event && event.headers && (event.headers.host || event.headers.Host)) || 'localhost';
  const rawUrl = extractRequestUrl(event);
  const result = resolveRoute(rawUrl, host);

  if (result.kind === 'asset') {
    return {
      statusCode: 404,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
      },
      body: 'Asset not found',
    };
  }

  return {
    statusCode: result.statusCode,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'public, max-age=0, must-revalidate',
    },
    body: result.html,
  };
};
