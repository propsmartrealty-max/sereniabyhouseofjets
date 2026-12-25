/**
 * Server-side / CLI Gemini SEO Content & FAQ Generator for Serenia by House of JETS, Kiwale PCMC.
 * Usage:
 *   GEMINI_API_KEY="your-key" npm run seo:gemini -- "Tower C Sky Simplex vs Ravet Duplex"
 * Never expose GEMINI_API_KEY in client-side Vite code or commit it to git.
 */

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.error(
    'Missing GEMINI_API_KEY environment variable.\nRun: GEMINI_API_KEY="your-key" npm run seo:gemini -- "Your topic"'
  );
  process.exit(1);
}

const topic =
  process.argv.slice(2).join(' ').trim() ||
  'Serenia by House of JETS Kiwale PCMC 2 BHK, 3 BHK & Tower C Sky Simplex Buyer Guide';

const MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
const ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;

const systemFacts = `
Verified Facts ONLY (do not invent unverified numbers, possession dates, or amenities):
- Project: Serenia by House of JETS (Serenia Kiwale, Kiwale, Pimpri-Chinchwad / PCMC, Pune 412101)
- Promoters: House of JETS (Jitendra / Jeetendra Kapoor, Shobha Kapoor, Ekta Kapoor, Tusshar Kapoor)
- Architect: Abhikalpan Architects & Planners, Pune
- MahaRERA: PM1260002602794
- Scale: 10 acres, 9 high-rise towers, 1,800+ planned residences, vehicle-free landscaped podium
- Configurations:
  - 2 BHK: 674-678 sq ft RERA carpet (746-750 sq ft gross), ₹95 Lakh - ₹1 Crore* all-inclusive, 1 covered parking
  - 3 BHK: 956-962 sq ft RERA carpet (1,036-1,042 sq ft gross), ₹1.35 - ₹1.40 Crore* all-inclusive, 2 covered parkings
  - Tower C (Celebrity): Dual-level 2+2 (4 BHK) and 3+3 (6 BHK) Sky Simplexes on every floor
- Approved Amenities: landscaped podium garden, swimming pool, gymnasium, yoga zone, amphitheatre, jogging track, co-working lounge
- Connectivity: Off Mukai Chowk (~2 mins), Mumbai-Pune Expressway / NH 48 (at Kiwale), Ravet (~1 km), Hinjewadi IT Park (8-10 km), Chinchwad Station (~8 km), Pimpri Metro (~10 km)
- Direct Contact / WhatsApp: +91 77440 09295
`.trim();

const prompt = `Generate a Google-compliant, non-spammy SeoRouteData JSON object for sereniabyhouseofjets.in about: "${topic}".
Include: path (starting with /serenia-), slug, navLabel, kind ("article"), title (<=60 chars), metaDescription (<=158 chars), canonicalUrl, eyebrow, h1, intro, 4 highlights, 2 sections with 3 bullets each, and 3 PAA-style faqs.
Return ONLY valid JSON.`;

const res = await fetch(ENDPOINT, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'x-goog-api-key': apiKey,
  },
  body: JSON.stringify({
    systemInstruction: { parts: [{ text: systemFacts }] },
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig: {
      responseMimeType: 'application/json',
      temperature: 0.3,
    },
  }),
});

if (!res.ok) {
  const errText = await res.text().catch(() => '');
  console.error(`Gemini API error (${res.status}): ${errText}`);
  process.exit(1);
}

const data = await res.json();
const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
if (!text) {
  console.error('Unexpected Gemini response:', JSON.stringify(data, null, 2));
  process.exit(1);
}

console.log(JSON.stringify(JSON.parse(text), null, 2));
