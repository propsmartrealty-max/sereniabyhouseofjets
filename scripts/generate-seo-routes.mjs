import fs from 'fs';
import path from 'path';
import esbuild from 'esbuild';

const out = esbuild.buildSync({
  entryPoints: ['src/data/seoRoutes.ts'],
  bundle: true,
  write: false,
  format: 'cjs',
});

const mod = { exports: {} };
new Function('module', 'exports', out.outputFiles[0].text)(mod, mod.exports);
const SEO_ROUTES = mod.exports.SEO_ROUTES;

const distDir = path.resolve('dist');
const templateHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');

function escapeAttr(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}

for (const route of SEO_ROUTES) {
  let html = templateHtml;

  html = html.replace(
    /<title>[\s\S]*?<\/title>/,
    `<title>${escapeAttr(route.title)}</title>`
  );

  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${escapeAttr(route.metaDescription)}" />`
  );

  html = html.replace(
    /<link\s+rel="canonical"[^>]*>/,
    `<link rel="canonical" href="${route.canonicalUrl}" />`
  );

  html = html.replace(
    /<link\s+rel="alternate"\s+hreflang="en-IN"[^>]*>/,
    `<link rel="alternate" hreflang="en-IN" href="${route.canonicalUrl}" />`
  );

  html = html.replace(
    /<meta\s+property="og:url"[^>]*>/,
    `<meta property="og:url" content="${route.canonicalUrl}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"[^>]*>/,
    `<meta property="og:title" content="${escapeAttr(route.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"[^>]*>/,
    `<meta property="og:description" content="${escapeAttr(route.metaDescription)}" />`
  );

  // Inject route-specific BreadcrumbList + FAQPage JSON-LD
  const routeSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        '@id': `${route.canonicalUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Serenia by House of Jets',
            item: 'https://sereniabyhouseofjets.in/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: route.navLabel,
            item: route.canonicalUrl,
          },
        ],
      },
      {
        '@type': 'WebPage',
        '@id': `${route.canonicalUrl}#webpage`,
        url: route.canonicalUrl,
        name: route.title,
        description: route.metaDescription,
        isPartOf: { '@id': 'https://sereniabyhouseofjets.in/#website' },
        breadcrumb: { '@id': `${route.canonicalUrl}#breadcrumb` },
        inLanguage: 'en-IN',
      },
      {
        '@type': 'FAQPage',
        '@id': `${route.canonicalUrl}#faq`,
        mainEntity: route.faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.answer,
          },
        })),
      },
    ],
  };

  html = html.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script type="application/ld+json">\n${JSON.stringify(routeSchema, null, 2)}\n    </script>`
  );

  const noscriptBlock = `<noscript>
        <main style="max-width:860px;margin:40px auto;padding:24px;font-family:sans-serif;line-height:1.6;">
          <h1>${escapeAttr(route.h1)}</h1>
          <p>${escapeAttr(route.intro)}</p>
          <p>MahaRERA Registration: PM1260002602794 | Call: +91 74153 22403</p>
        </main>
      </noscript>`;
  html = html.replace(/<noscript>[\s\S]*?<\/noscript>/, noscriptBlock);

  const routeDir = path.join(distDir, route.slug);
  fs.mkdirSync(routeDir, { recursive: true });
  fs.writeFileSync(path.join(routeDir, 'index.html'), html);
  console.log(`Generated static SEO shell: dist/${route.slug}/index.html`);
}
