import fs from 'fs';
import path from 'path';
import esbuild from 'esbuild';

function loadRoutes(entryPoint, exportName) {
  const out = esbuild.buildSync({
    entryPoints: [entryPoint],
    bundle: true,
    write: false,
    format: 'cjs',
  });
  const mod = { exports: {} };
  new Function('module', 'exports', out.outputFiles[0].text)(mod, mod.exports);
  return mod.exports[exportName];
}

const SEO_ROUTES = [
  ...loadRoutes('src/data/seoRoutes.ts', 'SEO_ROUTES'),
  ...loadRoutes('src/data/editorialContent.ts', 'EDITORIAL_ROUTES'),
];

const distDir = path.resolve('dist');
const templateHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');

function escapeAttr(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}

for (const route of SEO_ROUTES) {
  let html = templateHtml;
  const heroImgUrl = `https://sereniabyhouseofjets.in${route.heroImage}`;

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
  html = html.replace(
    /<meta\s+property="og:image"[^>]*>/,
    `<meta property="og:image" content="${heroImgUrl}" />`
  );

  if (route.kind === 'article') {
    html = html.replace(
      /<meta\s+property="og:type"[^>]*>/,
      `<meta property="og:type" content="article" />\n    <meta property="article:published_time" content="${route.publishedAt || '2026-12-22'}" />\n    <meta property="article:author" content="${escapeAttr(route.author || 'Serenia Editorial Desk')}" />`
    );
  }

  html = html.replace(
    /<meta\s+name="twitter:title"[^>]*>/,
    `<meta name="twitter:title" content="${escapeAttr(route.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/,
    `<meta name="twitter:description" content="${escapeAttr(route.metaDescription)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"[^>]*>/,
    `<meta name="twitter:image" content="${heroImgUrl}" />`
  );

  // Inject route-specific Organization + ApartmentComplex + BreadcrumbList + WebPage + FAQPage JSON-LD
  const routeSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'RealEstateAgent'],
        '@id': 'https://sereniabyhouseofjets.in/#org',
        name: 'Serenia by House of Jets',
        alternateName: ['Serenia Kiwale', 'Serenia Jets', 'House of Jets', 'House of Jitendra Kapoor'],
        url: 'https://sereniabyhouseofjets.in/',
        telephone: '+917744009295',
        founder: [
          { '@type': 'Person', name: 'Jeetendra Kapoor', alternateName: 'Jitendra Kapoor' },
          { '@type': 'Person', name: 'Shobha Kapoor' },
          { '@type': 'Person', name: 'Ekta Kapoor' },
          { '@type': 'Person', name: 'Tusshar Kapoor', alternateName: 'Tushar Kapoor' },
        ],
      },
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
        dateModified: '2026-12-23',
        isPartOf: { '@id': 'https://sereniabyhouseofjets.in/#website' },
        about: { '@id': 'https://sereniabyhouseofjets.in/#complex' },
        breadcrumb: { '@id': `${route.canonicalUrl}#breadcrumb` },
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['h1', 'article p'],
        },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: heroImgUrl,
        },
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
      ...(route.kind === 'article'
        ? [
            {
              '@type': 'BlogPosting',
              '@id': `${route.canonicalUrl}#article`,
              headline: route.h1,
              description: route.metaDescription,
              image: heroImgUrl,
              datePublished: route.publishedAt || '2026-12-22',
              dateModified: route.publishedAt || '2026-12-22',
              author: {
                '@type': 'Organization',
                name: route.author || 'Serenia Editorial Desk',
                url: 'https://sereniabyhouseofjets.in/',
              },
              publisher: { '@id': 'https://sereniabyhouseofjets.in/#org' },
              mainEntityOfPage: { '@id': `${route.canonicalUrl}#webpage` },
              inLanguage: 'en-IN',
            },
          ]
        : []),
    ],
  };

  html = html.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script type="application/ld+json">\n${JSON.stringify(routeSchema, null, 2)}\n    </script>`
  );

  // Pre-render full semantic HTML inside #root so search engines index all route content immediately
  const highlightsRows = route.highlights
    .map(
      (h) =>
        `<tr><th scope="row">${escapeAttr(h.label)}</th><td>${escapeAttr(h.value)}</td></tr>`
    )
    .join('\n          ');

  const sectionsHtml = route.sections
    .map(
      (sec) => `
        <section>
          <h2>${escapeAttr(sec.heading)}</h2>
          <p>${escapeAttr(sec.body)}</p>
          <ul>
            ${sec.bullets.map((b) => `<li>${escapeAttr(b)}</li>`).join('\n            ')}
          </ul>
        </section>`
    )
    .join('\n');

  const faqsHtml = route.faqs
    .map(
      (f) => `
          <div>
            <h3>${escapeAttr(f.question)}</h3>
            <p>${escapeAttr(f.answer)}</p>
          </div>`
    )
    .join('\n');

  const relatedLinksHtml = SEO_ROUTES.filter((r) => r.slug !== route.slug)
    .map((r) => `<li><a href="${r.path}">${escapeAttr(r.navLabel)}</a></li>`)
    .join('\n          ');

  const publishedMeta = route.publishedAt
    ? `<p><time datetime="${escapeAttr(route.publishedAt)}">${escapeAttr(route.publishedAt)}</time>${route.readTime ? ` · ${escapeAttr(route.readTime)}` : ''}</p>`
    : '';

  const preRenderedRoot = `<div id="root">
      <header style="max-width:960px;margin:0 auto;padding:24px 24px 0;font-family:system-ui,sans-serif;">
        <nav aria-label="Primary navigation">
          <a href="/">Serenia by House of JETS</a> ·
          <a href="/serenia-2-bhk-kiwale">2 BHK</a> ·
          <a href="/serenia-3-bhk-kiwale">3 BHK</a> ·
          <a href="/serenia-tower-c-celebrity">Tower C Sky Simplexes</a> ·
          <a href="/serenia-floor-plans-kiwale">Floor Plans</a> ·
          <a href="/serenia-price-list-kiwale">Price List</a> ·
          <a href="/serenia-kiwale-location">Location</a> ·
          <a href="/serenia-complete-faqs">FAQs</a>
        </nav>
      </header>
      <main style="max-width:960px;margin:0 auto;padding:32px 24px;font-family:system-ui,sans-serif;line-height:1.65;color:#142021;">
        <nav aria-label="Breadcrumb"><a href="/">Serenia by House of JETS</a> / <span>${escapeAttr(route.navLabel)}</span></nav>
        <article>
          <p>${escapeAttr(route.eyebrow)}</p>
          <h1>${escapeAttr(route.h1)}</h1>
          ${publishedMeta}
          <p>${escapeAttr(route.intro)}</p>
          <figure>
            <img src="${escapeAttr(route.heroImage)}" alt="${escapeAttr(route.h1)}" width="1200" height="675" />
            <figcaption>${escapeAttr(route.navLabel)} — Serenia by House of JETS, Kiwale PCMC</figcaption>
          </figure>
          <table>
            <tbody>
              ${highlightsRows}
            </tbody>
          </table>
          ${sectionsHtml}
          <section>
            <h2>Frequently Asked Questions — Serenia by House of JETS</h2>
            ${faqsHtml}
          </section>
        </article>
        <aside aria-label="Related Serenia Guides">
          <nav aria-label="More About Serenia by House of JETS, Kiwale">
            <h2>More About Serenia by House of JETS, Kiwale</h2>
            <ul>
              <li><a href="/">Serenia by House of JETS — Home</a></li>
              ${relatedLinksHtml}
            </ul>
          </nav>
        </aside>
      </main>
      <footer style="max-width:960px;margin:0 auto;padding:0 24px 48px;font-family:system-ui,sans-serif;color:#142021;">
        <address>Off Mukai Chowk, Kiwale, Pimpri-Chinchwad (PCMC), Pune 412101 · WhatsApp &amp; Enquiries: <a href="tel:+917744009295">+91 77440 09295</a></address>
        <p>Promoted by House of JETS (Jitendra / Jeetendra Kapoor, Shobha Kapoor, Ekta Kapoor, Tusshar Kapoor). MahaRERA Registration: PM1260002602794</p>
      </footer>
    </div>`;

  html = html.replace(/<div id="root">[\s\S]*?<\/div>\s*<script type="module"/, `${preRenderedRoot}\n    <script type="module"`);

  const routeHtmlPath = path.join(distDir, `${route.slug}.html`);
  fs.writeFileSync(routeHtmlPath, html);
  console.log(`Generated static SEO page: dist/${route.slug}.html`);
}
