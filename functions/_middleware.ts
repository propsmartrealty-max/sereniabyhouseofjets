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

const SECTION_SCROLL_PATHS = new Set([
  '/design',
  '/homes',
  '/plans',
  '/sky-villas',
  '/podium',
  '/neighbourhood',
  '/queries',
  '/enquire',
]);

const KNOWN_PAGE_PATHS = new Set([
  '/',
  ...SECTION_SCROLL_PATHS,
  '/serenia-2-bhk-kiwale',
  '/serenia-3-bhk-kiwale',
  '/serenia-sky-villas-simplex',
  '/serenia-kiwale-location',
  '/serenia-near-ravet-kiwale',
  '/serenia-luxury-residences-pcmc',
  '/serenia-by-house-of-jets',
  '/serenia-near-hinjewadi-expressway',
  '/serenia-floor-plans-kiwale',
  '/serenia-price-list-kiwale',
  '/serenia-amenities-podium',
  '/serenia-maharera-possession-reviews',
  '/serenia-tower-c-celebrity',
  '/serenia-masterplan-10-acres',
  '/serenia-kiwale-investment-guide-2026',
  '/serenia-house-of-jets-kapoor-family-vision',
  '/serenia-kiwale-vs-ravet-wakad-hinjewadi',
  '/serenia-vastu-architecture-abhikalpan',
  '/serenia-expressway-commuter-lifestyle-kiwale',
  '/serenia-tower-c-celebrity-sky-simplex-review',
  '/serenia-artifacts-dossiers',
  '/serenia-complete-faqs',
  '/serenia-blogs-articles',
  '/serenia-sample-flat-virtual-tour',
  '/serenia-home-loan-emi-stamp-duty',
  '/serenia-kiwale-vs-punawale-tathawade',
  '/serenia-akurdi-nigdi-dehu-road-mamurdi',
  '/serenia-construction-status-possession',
  '/serenia-2bhk-vs-3bhk-vs-simplex-guide',
  '/serenia-nri-investor-dossier',
  '/2-bhk-kiwale',
  '/3-bhk-kiwale',
  '/simplex-sky-villas',
  '/kiwale-connectivity-guide',
  '/flats-near-ravet-kiwale',
  '/luxury-flats-pcmc-chinchwad',
  '/house-of-jets-pune',
  '/flats-near-hinjewadi-expressway',
]);

const STATIC_PREFIXES = ['/assets/', '/images/', '/fonts/', '/data/', '/cdn-cgi/'];

export const onRequest: PagesFunction<Env> = async (context) => {
  const request = context.request;
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response('Method Not Allowed', {
      status: 405,
      headers: { Allow: 'GET, HEAD' },
    });
  }

  const url = new URL(request.url);
  const host = url.hostname.toLowerCase();
  const path = url.pathname.toLowerCase();
  const ua = (request.headers.get('user-agent') || '').toLowerCase();

  // 1. Canonicalize www, .pages.dev, http://, .html extensions, and trailing slashes -> https://sereniabyhouseofjets.in
  const hasTrailingSlash = url.pathname.length > 1 && url.pathname.endsWith('/');
  const hasHtmlExt = path.endsWith('.html');
  if (
    REDIRECT_HOSTS.has(host) ||
    (host === CANONICAL_HOST && url.protocol === 'http:') ||
    hasTrailingSlash ||
    hasHtmlExt
  ) {
    const target = new URL(request.url);
    target.protocol = 'https:';
    target.hostname = CANONICAL_HOST;
    let nextPath = url.pathname;
    if (hasHtmlExt) {
      nextPath = nextPath.replace(/\/index\.html$/i, '/').replace(/\.html$/i, '');
    }
    if (nextPath.length > 1 && nextPath.endsWith('/')) {
      nextPath = nextPath.replace(/\/+$/, '');
    }
    target.pathname = nextPath || '/';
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

  // 3b. Prevent Soft-404s by returning HTTP 404 for unknown extensionless routes
  const isStaticAsset =
    STATIC_PREFIXES.some((prefix) => path.startsWith(prefix)) || /\.[a-z0-9]{1,8}$/i.test(path);
  if (!isStaticAsset && !KNOWN_PAGE_PATHS.has(path)) {
    return new Response(
      `<!doctype html><html lang="en-IN"><head><meta charset="utf-8"><meta name="robots" content="noindex, nofollow"><title>Page Not Found | Serenia by House of Jets</title></head><body style="font-family:system-ui,sans-serif;max-width:640px;margin:80px auto;padding:24px;color:#142021;"><h1>Page Not Found</h1><p>The page you requested does not exist on Serenia by House of Jets.</p><p><a href="https://sereniabyhouseofjets.in/">Return to Serenia Kiwale Home</a></p></body></html>`,
      {
        status: 404,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'X-Robots-Tag': 'noindex, nofollow',
        },
      }
    );
  }

  const response = await context.next();
  const headers = new Headers(response.headers);

  // 4. Indexing directives: block preview subdomains, studio query, and section-scroll aliases
  if (host.endsWith('.pages.dev') || url.searchParams.has('studio')) {
    headers.set('X-Robots-Tag', 'noindex, nofollow');
  } else if (SECTION_SCROLL_PATHS.has(path)) {
    headers.set('X-Robots-Tag', 'noindex, follow');
    headers.set('Link', '<https://sereniabyhouseofjets.in/>; rel="canonical"');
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
    const canonicalPath = url.pathname === '/' ? '/' : url.pathname.replace(/\/+$/, '');
    headers.set('Link', `<https://sereniabyhouseofjets.in${canonicalPath}>; rel="canonical"`);
    headers.set('Vary', 'Accept-Encoding');
    headers.set('X-DNS-Prefetch-Control', 'on');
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
  headers.set('Origin-Agent-Cluster', '?1');
  headers.set('X-Permitted-Cross-Domain-Policies', 'none');
  headers.delete('x-powered-by');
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
