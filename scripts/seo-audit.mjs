import fs from 'fs';
import path from 'path';

const distDir = path.resolve('dist');
const sitemapPath = path.resolve('public/sitemap.xml');
const robotsPath = path.resolve('public/robots.txt');

const errors = [];
const seenTitles = new Map();
const seenDescriptions = new Map();

function fail(msg) {
  errors.push(msg);
}

if (!fs.existsSync(distDir)) {
  console.error('dist/ directory not found. Run npm run build first.');
  process.exit(1);
}

const htmlFiles = fs.readdirSync(distDir).filter((f) => f.endsWith('.html'));
if (htmlFiles.length < 23) {
  fail(`Expected at least 23 HTML5 pages in dist/, found ${htmlFiles.length}`);
}

const requiredLandmarks = ['<!doctype html>', '<header', '<nav', '<main', '<article', '<figure', '<footer', '<address'];

for (const file of htmlFiles) {
  const html = fs.readFileSync(path.join(distDir, file), 'utf-8');
  const slug = file === 'index.html' ? '' : file.replace(/\.html$/, '');
  const expectedCanonical = `https://sereniabyhouseofjets.in/${slug}`;

  for (const tag of requiredLandmarks) {
    if (!html.includes(tag)) {
      fail(`${file}: missing HTML5 landmark ${tag}`);
    }
  }

  const titleMatch = html.match(/<title>([^<]+)<\/title>/);
  if (!titleMatch) {
    fail(`${file}: missing <title>`);
  } else {
    const title = titleMatch[1].trim();
    if (title.length > 75) fail(`${file}: <title> too long (${title.length} chars)`);
    if (seenTitles.has(title)) fail(`${file}: duplicate <title> with ${seenTitles.get(title)}`);
    seenTitles.set(title, file);
  }

  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]+)"/i);
  if (!descMatch) {
    fail(`${file}: missing meta description`);
  } else {
    const desc = descMatch[1].trim();
    if (seenDescriptions.has(desc)) {
      fail(`${file}: duplicate meta description with ${seenDescriptions.get(desc)}`);
    }
    seenDescriptions.set(desc, file);
  }

  const canonMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
  if (!canonMatch || canonMatch[1] !== expectedCanonical) {
    fail(`${file}: canonical mismatch (got ${canonMatch?.[1]}, expected ${expectedCanonical})`);
  }

  const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (!ldMatch) {
    fail(`${file}: missing JSON-LD structured data`);
  } else {
    try {
      JSON.parse(ldMatch[1]);
    } catch (err) {
      fail(`${file}: invalid JSON-LD (${err.message})`);
    }
  }
}

// Verify sitemap.xml <-> dist/*.html 1-to-1 parity
const sitemap = fs.readFileSync(sitemapPath, 'utf-8');
const sitemapSlugs = [...sitemap.matchAll(/<loc>https:\/\/sereniabyhouseofjets\.in\/([^<]*)<\/loc>/g)].map(
  (m) => m[1]
);
const distSlugs = htmlFiles.map((f) => (f === 'index.html' ? '' : f.replace(/\.html$/, '')));

for (const s of distSlugs) {
  if (!sitemapSlugs.includes(s)) fail(`dist/${s || 'index'}.html missing from public/sitemap.xml`);
}
for (const s of sitemapSlugs) {
  if (!distSlugs.includes(s)) fail(`sitemap.xml URL /${s} has no matching dist/*.html`);
}

// Verify robots.txt
const robots = fs.readFileSync(robotsPath, 'utf-8');
if (!robots.includes('Sitemap: https://sereniabyhouseofjets.in/sitemap.xml')) {
  fail('public/robots.txt missing Sitemap directive');
}

if (errors.length > 0) {
  console.error('SEO Audit FAILED:\n' + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}

console.log(`SEO Audit PASSED: ${htmlFiles.length} HTML5 pages, ${sitemapSlugs.length} sitemap URLs, unique titles/descriptions, valid JSON-LD.`);
