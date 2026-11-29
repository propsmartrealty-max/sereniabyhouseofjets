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
    path: '/2-bhk-kiwale',
    slug: '2-bhk-kiwale',
    navLabel: '2 BHK in Kiwale',
    title: '2 BHK Flats in Kiwale, Pimpri-Chinchwad | Serenia by House of Jets',
    metaDescription:
      'Explore 2 BHK residences at Serenia by House of Jets, Kiwale (674–678 sq ft RERA carpet, ₹95 L–₹1 Cr* all-in). Near Mukai Chowk, Pimpri-Chinchwad. MahaRERA PM1260002602794.',
    canonicalUrl: 'https://sereniabyhouseofjets.in/2-bhk-kiwale',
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
    path: '/3-bhk-kiwale',
    slug: '3-bhk-kiwale',
    navLabel: '3 BHK in Kiwale',
    title: '3 BHK Flats in Kiwale, Pimpri-Chinchwad | Serenia by House of Jets',
    metaDescription:
      'Spacious 3 BHK residences at Serenia by House of Jets, Kiwale (956–962 sq ft RERA carpet, ₹1.35–₹1.40 Cr* all-in) with 2 covered parkings. MahaRERA PM1260002602794.',
    canonicalUrl: 'https://sereniabyhouseofjets.in/3-bhk-kiwale',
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
    path: '/simplex-sky-villas',
    slug: 'simplex-sky-villas',
    navLabel: 'Tower C Sky Simplexes',
    title: '4 BHK & 6 BHK Sky Simplexes in Kiwale | Tower C, Serenia by House of Jets',
    metaDescription:
      'Exclusive 2+2 (4 BHK) and 3+3 (6 BHK) dual-level Simplex sky homes on every floor of Tower C at Serenia, Kiwale, Pimpri-Chinchwad. By private presentation.',
    canonicalUrl: 'https://sereniabyhouseofjets.in/simplex-sky-villas',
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
          'Simplex carpet areas, pricing, and multi-car parking allocations are presented privately by our relationship manager Rishabh (+91 74153 22403).',
      },
    ],
  },
  {
    path: '/kiwale-connectivity-guide',
    slug: 'kiwale-connectivity-guide',
    navLabel: 'Kiwale Locality Guide',
    title: 'Kiwale, Pimpri-Chinchwad Locality & Connectivity Guide | Serenia',
    metaDescription:
      'Explore Kiwale near Mukai Chowk, Pimpri-Chinchwad: Mumbai–Pune Expressway (NH 48), Hinjewadi IT Park (8–10 km), Ravet, Akurdi, and Pimpri Metro connectivity.',
    canonicalUrl: 'https://sereniabyhouseofjets.in/kiwale-connectivity-guide',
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
];
