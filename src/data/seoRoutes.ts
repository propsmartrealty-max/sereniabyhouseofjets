export interface SeoRouteData {
  path: string;
  slug: string;
  navLabel: string;
  title: string;
  metaDescription: string;
  canonicalUrl: string;
  eyebrow: string;
  h1: string;
  intro: string;
  heroImage: string;
  highlights: { label: string; value: string }[];
  sections: {
    heading: string;
    body: string;
    bullets?: string[];
  }[];
  planFilterCategory?: '2bhk' | '3bhk' | 'tower';
  recommendedInterest: string;
  faqs: { question: string; answer: string }[];
}

export const SEO_ROUTES: SeoRouteData[] = [
  {
    path: '/serenia-2-bhk-kiwale',
    slug: 'serenia-2-bhk-kiwale',
    navLabel: 'Serenia 2 BHK',
    title: 'Serenia by House of Jets — 2 BHK Residences in Kiwale, Pune',
    metaDescription:
      'Explore 2 BHK residences at Serenia by House of Jets, Kiwale (674–678 sq ft RERA carpet, ₹95 L–₹1 Cr* all-in). Near Mukai Chowk, Pimpri-Chinchwad. MahaRERA PM1260002602794.',
    canonicalUrl: 'https://sereniabyhouseofjets.in/serenia-2-bhk-kiwale',
    eyebrow: '2 BHK Collection · Kiwale, Pimpri-Chinchwad',
    h1: '2 BHK Luxury Residences in Kiwale, Near Mukai Chowk',
    intro:
      'Engineered for young families and expressway commuters, the 2 BHK residences at Serenia by House of Jets combine 674–678 sq ft of zero-waste RERA carpet area with private sit-out balconies, covered parking, and 10 acres of podium greens.',
    heroImage: '/images/tower-garden-view.webp',
    highlights: [
      { label: 'RERA Carpet Area', value: '674 – 678 sq ft' },
      { label: 'Gross Area (with Balcony)', value: '746 – 750 sq ft' },
      { label: 'All-Inclusive Package', value: '₹95 L – ₹1 Cr*' },
      { label: 'Parking Included', value: '1 Covered Bay' },
    ],
    sections: [
      {
        heading: 'Zero-Waste Spatial Planning by Abhikalpan Architects',
        body: 'Every 2 BHK floorplate (746, 749, and 750 sq ft gross) is proportioned to maximize natural cross-ventilation and usable furniture space without long dark corridors.',
        bullets: [
          'Dedicated living-dining spine opening onto a usable balcony deck',
          'Two well-separated bedrooms ensuring privacy for hybrid work or guests',
          'Access to 18+ podium & clubhouse amenities across a vehicle-free 10-acre estate',
        ],
      },
      {
        heading: 'Why Kiwale Is Pimpri-Chinchwad’s High-Growth 2 BHK Belt',
        body: 'Situated 2 minutes from Mukai Chowk and directly at the Mumbai–Pune Expressway (NH 48) entry, Kiwale connects Hinjewadi IT Park (8–10 km) and Pimpri-Chinchwad’s industrial and metro corridors.',
        bullets: [
          'Strong rental demand from Hinjewadi, Wakad, and Chinchwad professionals',
          'Proximity to Ravet (~1 km), Akurdi Railway Station (~5 km), and Pimpri Metro (~10 km)',
          'Registered under MahaRERA No. PM1260002602794 for complete buyer transparency',
        ],
      },
    ],
    planFilterCategory: '2bhk',
    recommendedInterest: '2 BHK Residence (₹95 L – ₹1 Cr*)',
    faqs: [
      {
        question: 'What is the carpet area and price of a 2 BHK at Serenia Kiwale?',
        answer:
          '2 BHK residences offer 674, 676, and 678 sq ft RERA carpet area (746, 749, and 750 sq ft gross area) with indicative all-inclusive packages from ₹95 Lakh to ₹1 Crore*.',
      },
      {
        question: 'Does a 2 BHK at Serenia include covered parking?',
        answer:
          'Yes. Every 2 BHK residence includes 1 dedicated covered parking bay across the multi-level basement, ground, and podium parking structure.',
      },
    ],
  },
  {
    path: '/serenia-3-bhk-kiwale',
    slug: 'serenia-3-bhk-kiwale',
    navLabel: 'Serenia 3 BHK',
    title: 'Serenia by House of Jets — 3 BHK Residences in Kiwale, Pune',
    metaDescription:
      'Spacious 3 BHK residences at Serenia by House of Jets, Kiwale (956–962 sq ft RERA carpet, ₹1.35–₹1.40 Cr* all-in) with 2 covered parkings. MahaRERA PM1260002602794.',
    canonicalUrl: 'https://sereniabyhouseofjets.in/serenia-3-bhk-kiwale',
    eyebrow: '3 BHK Family Collection · Pimpri-Chinchwad',
    h1: '3 BHK Grand Residences in Kiwale, Pimpri-Chinchwad',
    intro:
      'Designed for growing and multi-generational households, Serenia’s 3 BHK residences span 956–962 sq ft of RERA carpet area with wide living decks, two covered parking bays, and panoramic high-rise views.',
    heroImage: '/images/podium-garden.webp',
    highlights: [
      { label: 'RERA Carpet Area', value: '956 – 962 sq ft' },
      { label: 'Gross Area (with Balcony)', value: '1,036 – 1,042 sq ft' },
      { label: 'All-Inclusive Package', value: '₹1.35 – ₹1.40 Cr*' },
      { label: 'Parking Included', value: '2 Covered Bays' },
    ],
    sections: [
      {
        heading: 'Generous Proportions for Effortless Family Living',
        body: 'Available in 1,036, 1,038, and 1,042 sq ft gross layouts, each 3 BHK home balances lively social entertaining spaces with quiet bedroom wings.',
        bullets: [
          'Two covered car parking bays included for dual-vehicle households',
          'EV charging readiness across covered basement and podium tiers',
          'Elevated podium gardens, kids’ adventure courts, and senior citizen sit-outs',
        ],
      },
      {
        heading: 'Kiwale vs. Ravet & Wakad: The Space-to-Connectivity Advantage',
        body: 'Compared to denser pockets of Wakad or Baner, Kiwale delivers larger 10-acre gated masterplanning right beside the Mumbai–Pune Expressway while keeping Hinjewadi IT Park 8–10 km away.',
        bullets: [
          'Developed by House of Jets (Jeetendra, Ekta, Tusshar & Shobha Kapoor)',
          'Architectural planning by Abhikalpan Architects & Planners, Pune',
          'Priority EOI open in Tower C — Kiwale’s tallest residential high-rise',
        ],
      },
    ],
    planFilterCategory: '3bhk',
    recommendedInterest: '3 BHK Residence (₹1.35 – ₹1.40 Cr*)',
    faqs: [
      {
        question: 'What are the 3 BHK sizes and prices at Serenia by House of Jets?',
        answer:
          '3 BHK layouts measure 956, 959, and 962 sq ft RERA carpet (1,036, 1,038, and 1,042 sq ft gross) with indicative all-inclusive packages of ₹1.35 Crore to ₹1.40 Crore*.',
      },
      {
        question: 'How many car parkings come with a 3 BHK in Serenia?',
        answer:
          'Every 3 BHK residence at Serenia comes with 2 covered parking bays.',
      },
    ],
  },
  {
    path: '/serenia-sky-villas-simplex',
    slug: 'serenia-sky-villas-simplex',
    navLabel: 'Serenia Sky Simplexes',
    title: 'Serenia by House of Jets — Tower C Sky Simplexes (4 & 6 BHK)',
    metaDescription:
      'Exclusive 2+2 (4 BHK) and 3+3 (6 BHK) dual-level Simplex sky homes on every floor of Tower C at Serenia by House of Jets, Kiwale, Pimpri-Chinchwad.',
    canonicalUrl: 'https://sereniabyhouseofjets.in/serenia-sky-villas-simplex',
    eyebrow: 'Tower C Exclusive · Dual-Level Sky Villas',
    h1: '2+2 (4 BHK) & 3+3 (6 BHK) Sky Simplexes in Tower C',
    intro:
      'Suspended inside Kiwale’s tallest residential tower, Serenia’s Simplex collection unites two internal levels into one commanding sky residence — available across every floor of Tower C exclusively by private walkthrough.',
    heroImage: '/images/aerial-view.webp',
    highlights: [
      { label: 'Formats', value: '2+2 (4 BHK) & 3+3 (6 BHK)' },
      { label: 'Architecture', value: 'Two Connected Levels' },
      { label: 'Tower Placement', value: 'All Tower C Floors' },
      { label: 'Briefing Mode', value: 'Private RM Walkthrough' },
    ],
    sections: [
      {
        heading: 'Bungalow Privacy Inside a Gated High-Rise',
        body: 'Unlike conventional single-floor apartments, a Simplex residence separates social entertaining lounges on the lower level from quiet bedroom suites above.',
        bullets: [
          '2+2 Simplex (4 BHK): Ideal for modern joint families seeking dual-level separation',
          '3+3 Simplex (6 BHK): Flagship estate-scale sky home with panoramic western vistas',
          'Priority multi-car covered parking allocations shared during private consultations',
        ],
      },
      {
        heading: 'Why Tower C (Code-Named Celebrity) Is Unique',
        body: 'Tower C anchors the 9-tower Serenia skyline as the tallest structure in Kiwale, giving Simplex owners elevated light, breeze, and unobstructed views over Pimpri-Chinchwad.',
        bullets: [
          'Private one-on-one dossier presentation with Relationship Manager Rishabh',
          'Full access to residents’ clubhouse, swimming pool, and co-working lounges',
          'MahaRERA registered project (PM1260002602794)',
        ],
      },
    ],
    planFilterCategory: 'tower',
    recommendedInterest: '2+2 Simplex (4 BHK · C Tower)',
    faqs: [
      {
        question: 'What is a Simplex home in Tower C at Serenia?',
        answer:
          'A Simplex is a two-level residence within a single luxury home, offered in 2+2 (4 BHK) and 3+3 (6 BHK) formats on every floor of Tower C.',
      },
      {
        question: 'How can I view Simplex floor plans and pricing?',
        answer:
          'Simplex carpet areas, pricing, and multi-car parking allocations are presented privately by our relationship manager Rishabh (+91 77440 09295).',
      },
    ],
  },
  {
    path: '/serenia-kiwale-location',
    slug: 'serenia-kiwale-location',
    navLabel: 'Serenia Location Guide',
    title: 'Serenia by House of Jets — Kiwale Location & Connectivity Guide',
    metaDescription:
      'Location and connectivity for Serenia by House of Jets near Mukai Chowk, Kiwale: Mumbai–Pune Expressway (NH 48), Hinjewadi IT Park (8–10 km), and Pimpri Metro.',
    canonicalUrl: 'https://sereniabyhouseofjets.in/serenia-kiwale-location',
    eyebrow: 'Locality & Infrastructure · Pimpri-Chinchwad',
    h1: 'Living in Kiwale: Mukai Chowk & Expressway Connectivity',
    intro:
      'Positioned at the Pune gateway of the Mumbai–Pune Expressway (NH 48), Kiwale has evolved into Pimpri-Chinchwad’s premier residential corridor — linking Hinjewadi’s tech belt, suburban rail, and Pune Metro.',
    heroImage: '/images/house-of-jets-signage.webp',
    highlights: [
      { label: 'Expressway / NH 48', value: 'At Kiwale' },
      { label: 'Mukai Chowk', value: '~2 Mins' },
      { label: 'Hinjewadi IT Park', value: '8 – 10 km' },
      { label: 'Pimpri Metro', value: '~10 km' },
    ],
    sections: [
      {
        heading: 'Direct Highway, Rail & Metro Access',
        body: 'Whether commuting daily to Hinjewadi Phase 1–3, travelling to Mumbai via the Expressway, or connecting to Pimpri-Chinchwad’s industrial belt, Kiwale cuts cross-city transit friction.',
        bullets: [
          'Mumbai–Pune Expressway / NH 48: Immediate access right at Kiwale',
          'Suburban Rail: Dehu Road (3–6 km), Akurdi (~5 km), and Chinchwad (~8 km)',
          'Adjacent Hubs: Ravet (~1 km), Hinjewadi IT Park (8–10 km), Pune City Centre (~23 km)',
        ],
      },
      {
        heading: 'Social Infrastructure & Long-Term Appreciation',
        body: 'Surrounded by established educational institutions, retail high-streets in Ravet and Akurdi, and PCMC civic infrastructure, Kiwale offers both end-user livability and strong capital growth.',
        bullets: [
          '10-acre gated masterplan with 9 towers and 1,800+ planned residences',
          'Backed by House of Jets (Kapoor family) and Abhikalpan Architects & Planners',
          'MahaRERA Registration: PM1260002602794',
        ],
      },
    ],
    recommendedInterest: 'Site Visit · Kiwale, Pimpri-Chinchwad',
    faqs: [
      {
        question: 'How far is Serenia Kiwale from Hinjewadi IT Park and Mumbai–Pune Expressway?',
        answer:
          'Serenia sits right at the Kiwale entry to the Mumbai–Pune Expressway (NH 48) near Mukai Chowk (~2 mins), and Hinjewadi IT Park is approximately 8–10 km away.',
      },
      {
        question: 'Which railway and metro stations are closest to Serenia Kiwale?',
        answer:
          'Dehu Road (3–6 km), Akurdi (~5 km), and Chinchwad (~8 km) railway stations, along with Pimpri Metro Station (~10 km), serve the Kiwale corridor.',
      },
    ],
  },
  {
    path: '/serenia-near-ravet-kiwale',
    slug: 'serenia-near-ravet-kiwale',
    navLabel: 'Serenia Near Ravet',
    title: 'Serenia by House of Jets — Residences Near Ravet & Kiwale, PCMC',
    metaDescription:
      'Discover Serenia by House of Jets (~1 km from Ravet) across 10 acres with 9 high-rise towers in Kiwale, PCMC. 2 & 3 BHK residences. MahaRERA PM1260002602794.',
    canonicalUrl: 'https://sereniabyhouseofjets.in/serenia-near-ravet-kiwale',
    eyebrow: 'Ravet – Kiwale Micro-Market · PCMC',
    h1: 'Luxury 2 & 3 BHK Flats Near Ravet, Pimpri-Chinchwad',
    intro:
      'Located just ~1 km from Ravet along the Mukai Chowk corridor, Serenia by House of Jets offers Ravet homebuyers a rare 10-acre gated township with 9 towers, vehicle-free podiums, and Tower C Sky Simplexes.',
    heroImage: '/images/podium-garden.webp',
    highlights: [
      { label: 'Distance from Ravet', value: '~1 km' },
      { label: 'Township Scale', value: '10 Acres · 9 Towers' },
      { label: '2 & 3 BHK From', value: '₹95 Lakh*' },
      { label: 'Simplex Collection', value: '4 & 6 BHK (Tower C)' },
    ],
    sections: [
      {
        heading: 'Why Ravet Buyers Are Upgrading to Serenia, Kiwale',
        body: 'While most standalone projects inside Ravet sit on compact 1–2 acre plots, Serenia delivers 10 contiguous acres of landscaped podiums, a signature clubhouse, and multi-level covered parking just minutes away.',
        bullets: [
          '10-acre gated estate vs. cramped standalone Ravet towers',
          'Direct Mumbai–Pune Expressway & BRT corridor access without internal bottlenecks',
          '2 BHK (674–678 sq ft carpet) & 3 BHK (956–962 sq ft carpet) by Abhikalpan Architects',
        ],
      },
      {
        heading: 'Seamless Access Across Ravet, Nigdi & Akurdi',
        body: 'Residents enjoy established schools, colleges, and retail high-streets in Ravet and Nigdi Pradhikaran while living inside Pimpri-Chinchwad’s tallest residential landmark.',
        bullets: [
          'Ravet (~1 km), Akurdi Railway Station (~5 km), Mukai Chowk (~2 mins)',
          '3 basement levels + ground + podium parking (1 to 4 covered bays)',
          'MahaRERA Registration: PM1260002602794',
        ],
      },
    ],
    recommendedInterest: '3 BHK Residence (₹1.35 – ₹1.40 Cr*)',
    faqs: [
      {
        question: 'How close is Serenia by House of Jets to Ravet, PCMC?',
        answer:
          'Serenia is located in Kiwale near Mukai Chowk, approximately 1 km from Ravet, offering immediate access to Ravet’s schools, retail, and dining.',
      },
      {
        question: 'What configurations are available near Ravet at Serenia?',
        answer:
          'Serenia offers 2 BHK (₹95 L–₹1 Cr*), 3 BHK (₹1.35–₹1.40 Cr*), and Tower C exclusive 2+2 (4 BHK) & 3+3 (6 BHK) dual-level Simplex homes.',
      },
    ],
  },
  {
    path: '/serenia-luxury-residences-pcmc',
    slug: 'serenia-luxury-residences-pcmc',
    navLabel: 'Serenia in PCMC',
    title: 'Serenia by House of Jets — Luxury High-Rise Residences in PCMC',
    metaDescription:
      'Explore luxury 2, 3, 4 & 6 BHK high-rise residences in PCMC & Chinchwad at Serenia by House of Jets, Kiwale. 10-acre estate, MahaRERA PM1260002602794.',
    canonicalUrl: 'https://sereniabyhouseofjets.in/serenia-luxury-residences-pcmc',
    eyebrow: 'PCMC & Chinchwad Flagship · Pimpri-Chinchwad',
    h1: 'Luxury High-Rise Living in Pimpri-Chinchwad (PCMC)',
    intro:
      'Setting a new architectural benchmark for Pimpri-Chinchwad and Chinchwad, Serenia by House of Jets brings celebrity-curated high-rise living, 18+ resort amenities, and dual-level Simplex sky villas to PCMC’s fastest-appreciating western corridor.',
    heroImage: '/images/tower-garden-view.webp',
    highlights: [
      { label: 'Chinchwad Station', value: '~8 km' },
      { label: 'Pimpri Metro', value: '~10 km' },
      { label: 'Planned Residences', value: '1,800+ Homes' },
      { label: 'Tower C Status', value: 'EOI Open' },
    ],
    sections: [
      {
        heading: 'Redefining Luxury Real Estate Across PCMC & Chinchwad',
        body: 'Homebuyers across Pimpri, Chinchwad, Akurdi, and Nigdi seeking larger gated communities now look to Kiwale’s 10-acre Serenia masterplan for superior skyline views, EV-ready basements, and resort-grade clubhouses.',
        bullets: [
          'Tallest residential tower in the Kiwale–PCMC belt (Tower C)',
          'Double-height entrance lobbies, high-speed elevators, and 3-tier security',
          'Swimming pool, co-working lounge, amphitheatre, and indoor games suite',
        ],
      },
      {
        heading: 'Connected to PCMC’s Industrial, IT & Metro Spine',
        body: 'With Pimpri Metro Station (~10 km), Chinchwad Railway Station (~8 km), and Akurdi (~5 km) nearby, Serenia links PCMC’s manufacturing and corporate hubs with Pune’s IT corridor.',
        bullets: [
          'Easy commute to Chinchwad, Bhosari, Talegaon, and Hinjewadi',
          'Designed by Abhikalpan Architects & Planners, Pune',
          'MahaRERA Registration: PM1260002602794',
        ],
      },
    ],
    recommendedInterest: '3 BHK Residence (₹1.35 – ₹1.40 Cr*)',
    faqs: [
      {
        question: 'Why choose Serenia Kiwale for luxury flats in PCMC & Chinchwad?',
        answer:
          'Serenia offers a rare 10-acre gated township with 9 towers, Kiwale’s tallest tower (Tower C), dual-level 4 & 6 BHK Simplexes, and direct expressway connectivity within PCMC.',
      },
      {
        question: 'How far is Serenia from Chinchwad and Pimpri Metro?',
        answer:
          'Chinchwad Railway Station is approximately 8 km away and Pimpri Metro Station is around 10 km from Serenia.',
      },
    ],
  },
  {
    path: '/serenia-by-house-of-jets',
    slug: 'serenia-by-house-of-jets',
    navLabel: 'Serenia by House of Jets',
    title: 'Serenia by House of Jets — Jitendra, Shobha, Ekta & Tusshar Kapoor',
    metaDescription:
      'Discover Serenia by House of Jets (Serenia Kiwale / Serenia Jets) — promoted by Jitendra (Jeetendra) Kapoor, Shobha Kapoor, Ekta Kapoor & Tusshar Kapoor. MahaRERA PM1260002602794.',
    canonicalUrl: 'https://sereniabyhouseofjets.in/serenia-by-house-of-jets',
    eyebrow: 'Promoter Pedigree · House of JETS',
    h1: 'Serenia by House of Jets: Jitendra, Shobha, Ekta & Tusshar Kapoor',
    intro:
      'House of Jets (J-E-T-S — Jitendra Kapoor / Jeetendra Kapoor, Ekta Kapoor, Tusshar Kapoor, and Shobha Kapoor) brings its signature standard of design, scale, and trust to Pune’s western corridor with Serenia Kiwale (Serenia Jets) in Pimpri-Chinchwad.',
    heroImage: '/images/developers-ekta-tushar.webp',
    highlights: [
      { label: 'Brand Heritage', value: 'J · E · T · S' },
      { label: 'Flagship Pune Project', value: 'Serenia, Kiwale' },
      { label: 'Lead Architects', value: 'Abhikalpan, Pune' },
      { label: 'MahaRERA ID', value: 'PM1260002602794' },
    ],
    sections: [
      {
        heading: 'The J-E-T-S Philosophy at Serenia Kiwale',
        body: 'Named after the initials of Jitendra (Jeetendra) Kapoor, Ekta Kapoor, Tusshar Kapoor, and Shobha Kapoor, House of Jets focuses on landmark architectural scale, thoughtful hospitality, and enduring residential value at Serenia Kiwale.',
        bullets: [
          '10-acre masterplan with 9 high-rise towers and 1,800+ residences',
          'Code-named Celebrity, Tower C introduces dual-level Simplexes on every floor',
          'Transparent all-inclusive packages starting from ₹95 Lakh*',
        ],
      },
      {
        heading: 'Verified Governance & Architectural Precision',
        body: 'Every residence at Serenia is planned by Abhikalpan Architects & Planners, Pune, and registered under MahaRERA No. PM1260002602794.',
        bullets: [
          'Dedicated relationship desk led by Rishabh (+91 77440 09295)',
          'Full MahaRERA verification available on maharera.maharashtra.gov.in',
          'Priority EOI window open for Tower C',
        ],
      },
    ],
    recommendedInterest: '2+2 Simplex (4 BHK · C Tower)',
    faqs: [
      {
        question: 'Who is behind Serenia by House of Jets in Kiwale, Pune?',
        answer:
          'Serenia Kiwale (Serenia Jets) is developed by House of Jets, the luxury real estate brand of Jitendra (Jeetendra) Kapoor, Shobha Kapoor, Ekta Kapoor, and Tusshar Kapoor (J-E-T-S).',
      },
      {
        question: 'What is House of Jets’ flagship project in Pune?',
        answer:
          'Serenia by House of Jets in Kiwale, Pimpri-Chinchwad (near Mukai Chowk), spanning 10 acres with 2 BHK, 3 BHK, and Tower C Simplex residences.',
      },
    ],
  },
  {
    path: '/serenia-near-hinjewadi-expressway',
    slug: 'serenia-near-hinjewadi-expressway',
    navLabel: 'Serenia Near Hinjewadi',
    title: 'Serenia by House of Jets — Near Hinjewadi & Mumbai–Pune Expressway',
    metaDescription:
      '2 & 3 BHK residences 8–10 km from Hinjewadi IT Park and at the Mumbai–Pune Expressway (NH 48) in Kiwale, PCMC at Serenia by House of Jets from ₹95 Lakh*.',
    canonicalUrl: 'https://sereniabyhouseofjets.in/serenia-near-hinjewadi-expressway',
    eyebrow: 'IT Corridor & Expressway Living',
    h1: 'Homes Minutes From the Expressway & Hinjewadi IT Park',
    intro:
      'Built for Pune’s tech professionals, founders, and weekend Mumbai commuters, Serenia sits right at the Kiwale entry of the Mumbai–Pune Expressway (NH 48) and just 8–10 km from Hinjewadi IT Park.',
    heroImage: '/images/house-of-jets-banner.webp',
    highlights: [
      { label: 'Mumbai–Pune Expressway', value: 'At Kiwale' },
      { label: 'Hinjewadi IT Park', value: '8 – 10 km' },
      { label: 'Co-Working Lounge', value: 'On-Site Podium' },
      { label: 'EV Charging', value: 'Covered Bays' },
    ],
    sections: [
      {
        heading: 'Designed for Hybrid Tech Professionals',
        body: 'Skip long inner-city bottlenecks while keeping Hinjewadi Phase 1, 2, and 3 within a quick drive — and work seamlessly from Serenia’s dedicated co-working lounge on remote days.',
        bullets: [
          'Executive co-working pods and high-speed connected clubhouse spaces',
          'EV charging infrastructure provisioned across covered parking levels',
          'Strong rental yield and capital appreciation along the NH 48 growth spine',
        ],
      },
      {
        heading: 'Effortless Weekend Getaways & Mumbai Commutes',
        body: 'Direct access to the Mumbai–Pune Expressway puts Lonavala, Navi Mumbai, and Mumbai within smooth reach right from Mukai Chowk.',
        bullets: [
          '2 BHK (₹95 L–₹1 Cr*) & 3 BHK (₹1.35–₹1.40 Cr*) all-inclusive',
          '10-acre gated estate with 24x7 3-tier security',
          'MahaRERA Registration: PM1260002602794',
        ],
      },
    ],
    recommendedInterest: '2 BHK Residence (₹95 L – ₹1 Cr*)',
    faqs: [
      {
        question: 'How long is the commute from Serenia Kiwale to Hinjewadi IT Park?',
        answer:
          'Hinjewadi IT Park is approximately 8 to 10 km from Serenia via the western corridor, making it an easy daily commute.',
      },
      {
        question: 'Is Serenia ideal for Mumbai–Pune Expressway commuters and NRI investors?',
        answer:
          'Yes. Its immediate NH 48 access at Kiwale, House of Jets brand pedigree, and 10-acre township scale make it highly attractive for both end-users and investors.',
      },
    ],
  },
];
