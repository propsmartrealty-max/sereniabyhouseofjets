interface Env {}

const CANONICAL_HOST = 'sereniabyhouseofjets.in';
const REDIRECT_HOSTS = new Set([
  'www.sereniabyhouseofjets.in',
  'sereniabyhouseofjets.pages.dev',
]);

const WHITELISTED_CRAWLERS = [
  'googlebot',
  'google-inspectiontool',
  'googleother',
  'storebot-google',
  'adsbot-google',
  'mediapartners-google',
  'bingbot',
  'duckduckbot',
  'applebot',
  'slurp',
  'yandex',
  'baiduspider',
  'petalbot',
  'oai-searchbot',
  'gptbot',
  'perplexitybot',
  'claudebot',
  'facebookexternalhit',
  'twitterbot',
  'linkedinbot',
  'whatsapp',
];

const BLOCKED_SCANNER_UAS = [
  'sqlmap',
  'nikto',
  'nmap',
  'masscan',
  'zgrab',
  'gobuster',
  'dirbuster',
  'wpscan',
  'nuclei',
  'acunetix',
  'nessus',
  'havij',
  'skipfish',
];

const BLOCKED_PROBE_PREFIXES = [
  '/wp-admin',
  '/wp-login',
  '/wp-content',
  '/xmlrpc.php',
  '/.env',
  '/.git',
  '/phpmyadmin',
  '/.htaccess',
  '/config.php',
];

export const onRequest: PagesFunction<Env> = async (context) => {
  const request = context.request;
  const url = new URL(request.url);
  const host = url.hostname.toLowerCase();
  const path = url.pathname.toLowerCase();
  const ua = (request.headers.get('user-agent') || '').toLowerCase();

  // 1. Canonicalize www, .pages.dev, http://, and trailing slashes on non-root paths -> https://sereniabyhouseofjets.in
  const hasTrailingSlash = url.pathname.length > 1 && url.pathname.endsWith('/');
  if (
    REDIRECT_HOSTS.has(host) ||
    (host === CANONICAL_HOST && url.protocol === 'http:') ||
    hasTrailingSlash
  ) {
    const target = new URL(request.url);
    target.protocol = 'https:';
    target.hostname = CANONICAL_HOST;
    if (hasTrailingSlash) {
      target.pathname = url.pathname.replace(/\/+$/, '') || '/';
    }
    return Response.redirect(target.toString(), 301);
  }

  // 2. Block common exploit/CMS probe paths immediately at the edge
  if (BLOCKED_PROBE_PREFIXES.some((prefix) => path.startsWith(prefix))) {
    return new Response('Not Found', { status: 404 });
  }

  // 3. Allow whitelisted search & social crawlers; block known attack scanners
  const isWhitelistedCrawler = WHITELISTED_CRAWLERS.some((bot) => ua.includes(bot));
  if (!isWhitelistedCrawler && BLOCKED_SCANNER_UAS.some((scanner) => ua.includes(scanner))) {
    return new Response('Forbidden', { status: 403 });
  }

  const response = await context.next();
  const headers = new Headers(response.headers);

  // 4. Indexing directives: block preview subdomains & studio query, allow canonical pages
  if (host.endsWith('.pages.dev') || url.searchParams.has('studio')) {
    headers.set('X-Robots-Tag', 'noindex, nofollow');
  } else if (path === '/sitemap.xml') {
    headers.set('Content-Type', 'application/xml; charset=utf-8');
    headers.set('Cache-Control', 'public, max-age=3600');
  } else if (path === '/robots.txt') {
    headers.set('Content-Type', 'text/plain; charset=utf-8');
    headers.set('Cache-Control', 'public, max-age=3600');
  } else if (headers.get('content-type')?.includes('text/html')) {
    headers.set(
      'X-Robots-Tag',
      'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );
  }

  // 5. Enforce hardened security headers at the Cloudflare edge
  headers.set('X-Frame-Options', 'DENY');
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  headers.set(
    'Permissions-Policy',
    'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()'
  );
  headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
  headers.set('Cross-Origin-Opener-Policy', 'same-origin');
  headers.set('Cross-Origin-Resource-Policy', 'same-origin');
  headers.set('X-Permitted-Cross-Domain-Policies', 'none');
  headers.set(
    'Content-Security-Policy',
    "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data:; connect-src 'self' https://formsubmit.co; form-action 'self' https://formsubmit.co; frame-ancestors 'none'; base-uri 'self'; object-src 'none'; upgrade-insecure-requests"
  );

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
};
