interface Env {}

const CANONICAL_HOST = 'sereniabyhouseofjets.in';
const REDIRECT_HOSTS = new Set([
  'www.sereniabyhouseofjets.in',
  'sereniabyhouseofjets.pages.dev',
]);

export const onRequest: PagesFunction<Env> = async (context) => {
  const request = context.request;
  const url = new URL(request.url);
  const host = url.hostname.toLowerCase();

  // 1. Canonicalize www, .pages.dev, and http:// to https://sereniabyhouseofjets.in
  if (REDIRECT_HOSTS.has(host) || (host === CANONICAL_HOST && url.protocol === 'http:')) {
    const target = new URL(request.url);
    target.protocol = 'https:';
    target.hostname = CANONICAL_HOST;
    return Response.redirect(target.toString(), 301);
  }

  const response = await context.next();
  const headers = new Headers(response.headers);

  // 2. Prevent preview deployments (*.sereniabyhouseofjets.pages.dev) from being indexed
  if (host.endsWith('.pages.dev')) {
    headers.set('X-Robots-Tag', 'noindex, nofollow');
  }

  // 3. Enforce hardened security headers at the Cloudflare edge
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
    "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data:; connect-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'self'; object-src 'none'; upgrade-insecure-requests"
  );

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
};
