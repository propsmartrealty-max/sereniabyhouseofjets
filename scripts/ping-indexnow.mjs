import fs from 'fs';
import path from 'path';

const HOST = 'sereniabyhouseofjets.in';
const KEY = '7a9f3c2e8b1d4a6f9c0e2b5d8a1f4c7e';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_PATH = path.resolve('public/sitemap.xml');

const sitemap = fs.readFileSync(SITEMAP_PATH, 'utf-8');
const urlList = [...sitemap.matchAll(/<loc>(https:\/\/[^<]+)<\/loc>/g)].map((m) => m[1]);

if (urlList.length === 0) {
  console.error('No URLs found in public/sitemap.xml');
  process.exit(1);
}

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  }),
});

if (!response.ok) {
  const text = await response.text().catch(() => '');
  console.error(`IndexNow submission failed (${response.status}): ${text}`);
  process.exit(1);
}

console.log(`IndexNow accepted ${urlList.length} URLs (HTTP ${response.status}).`);
