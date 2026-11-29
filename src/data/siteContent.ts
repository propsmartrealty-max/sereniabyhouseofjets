export interface NavLinkItem {
  label: string;
  href: string;
}

export interface HeroMetric {
  label: string;
  value: string;
}

export interface PersonaVariant {
  id: 'family' | 'investor' | 'simplex';
  label: string;
  eyebrow: string;
  headlinePrefix: string;
  headlineAccent: string;
  description: string;
  recommendedConfig: string;
  ctaLabel: string;
}

export interface HighlightItem {
  eyebrow: string;
  title: string;
  description: string;
  iconKey: 'tower' | 'layers' | 'parking' | 'garden';
}

export interface ConfigurationItem {
  id: string;
  type: string;
  subtitle: string;
  carpetArea: string;
  totalArea: string;
  priceRange: string;
  basePriceLakhs: number | null;
  parking: string;
  exclusive?: boolean;
  ctaLabel: string;
}

export interface FloorPlanItem {
  id: string;
  category: '2bhk' | '3bhk' | 'tower';
  title: string;
  totalArea: string;
  carpetArea: string;
  image: string;
  parking: string;
  tag: string;
}

export interface SimplexTier {
  badge: string;
  title: string;
  description: string;
  levels: string;
  availability: string;
  presentation: string;
  interestValue: string;
}

export interface AmenityItem {
  name: string;
  category: 'Wellness & Leisure' | 'Social & Lifestyle' | 'Infrastructure';
  description: string;
}

export interface GalleryItem {
  src: string;
  title: string;
  caption: string;
}

export interface JetsPillar {
  letter: string;
  name: string;
  role: string;
}

export interface ConnectivityItem {
  place: string;
  category: string;
  filterGroup: 'Expressway' | 'Transit & Metro' | 'IT & Hubs';
  distance: string;
  highlight?: boolean;
}

export interface BookingStep {
  step: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SiteContent {
  meta: {
    brandName: string;
    brandSub: string;
    fullTitle: string;
    locationShort: string;
    locationFull: string;
    reraNumber: string;
    reraUrl: string;
    architect: string;
    relationshipManager: string;
    phone: string;
    phoneHref: string;
    whatsappHref: string;
    logoLight: string;
  };
  navigation: {
    links: NavLinkItem[];
    ctaLabel: string;
    callPrefix: string;
  };
  hero: {
    statusPill: string;
    headlinePrefix: string;
    headlineAccent: string;
    description: string;
    locationBadge: string;
    reraBadgePrefix: string;
    primaryCta: string;
    secondaryCta: string;
    backgroundImage: string;
    metrics: HeroMetric[];
    personas: PersonaVariant[];
  };
  highlightsSection: {
    eyebrow: string;
    title: string;
    summary: string;
    items: HighlightItem[];
  };
  pricingSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    downloadCta: string;
    exclusiveBadge: string;
    carpetLabel: string;
    formatLabel: string;
    parkingLabel: string;
    packageLabel: string;
    disclaimer: string;
    items: ConfigurationItem[];
  };
  floorPlansSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    zoomLabel: string;
    inspectLabel: string;
    enquireLabel: string;
    modalCta: string;
    architectPrefix: string;
    filters: { id: 'all' | '2bhk' | '3bhk' | 'tower'; label: string }[];
    items: FloorPlanItem[];
  };
  simplexSection: {
    badge: string;
    title: string;
    description: string;
    levelsLabel: string;
    availabilityLabel: string;
    presentationLabel: string;
    primaryCta: string;
    whatsappCta: string;
    tiers: SimplexTier[];
  };
  amenitiesSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    categories: ('All' | 'Wellness & Leisure' | 'Social & Lifestyle' | 'Infrastructure')[];
    items: AmenityItem[];
  };
  gallerySection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: GalleryItem[];
  };
  developerSection: {
    eyebrow: string;
    title: string;
    description: string;
    image: string;
    imageEyebrow: string;
    imageCaption: string;
    reraLabel: string;
    reraVerifyLabel: string;
    pillars: JetsPillar[];
  };
  locationSection: {
    eyebrow: string;
    title: string;
    description: string;
    addressLine: string;
    expresswayLine: string;
    siteVisitCta: string;
    mapsCta: string;
    mapsUrl: string;
    distanceNote: string;
    filters: ('All' | 'Expressway' | 'Transit & Metro' | 'IT & Hubs')[];
    items: ConnectivityItem[];
  };
  bookingSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: BookingStep[];
  };
  faqSection: {
    eyebrow: string;
    title: string;
    items: FaqItem[];
  };
  enquirySection: {
    eyebrow: string;
    title: string;
    description: string;
    rmSubtitle: string;
    whatsappLabel: string;
    formTitle: string;
    responseBadge: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    interestLabel: string;
    submitLabel: string;
    privacyNote: string;
    thankYouPrefix: string;
    thankYouSuffix: string;
    resetLabel: string;
    modalEyebrow: string;
    modalTitle: string;
    modalSubmitLabel: string;
    interestOptions: string[];
  };
  footer: {
    copyrightBrand: string;
    disclaimer: string;
    mobileCall: string;
    mobileWhatsapp: string;
    mobileEnquire: string;
  };
}

export const DEFAULT_SITE_CONTENT: SiteContent = {
  meta: {
    brandName: 'SERENIA',
    brandSub: 'By House of Jets',
    fullTitle: 'Serenia by House of Jets',
    locationShort: 'Kiwale, Pimpri-Chinchwad',
    locationFull: 'Off Mukai Chowk, Kiwale, Pimpri-Chinchwad',
    reraNumber: 'PM1260002602794',
    reraUrl: 'https://maharera.maharashtra.gov.in/',
    architect: 'Abhikalpan Architects & Planners, Pune',
    relationshipManager: 'Rishabh',
    phone: '+91 74153 22403',
    phoneHref: 'tel:+917415322403',
    whatsappHref:
      'https://wa.me/917415322403?text=Hello%20Rishabh%2C%20I%20would%20like%20to%20schedule%20a%20private%20briefing%20for%20Serenia%20at%20Kiwale.',
    logoLight: '/images/logo/mark-light-sm.png',
  },
  navigation: {
    links: [
      { label: 'Design', href: '#highlights' },
      { label: 'Homes', href: '#configurations' },
      { label: 'Plans', href: '#floor-plans' },
      { label: 'Sky Villas', href: '#simplex' },
      { label: 'Podium', href: '#amenities' },
      { label: 'Neighbourhood', href: '#location' },
      { label: 'Queries', href: '#faq' },
    ],
    ctaLabel: 'Private Briefing',
    callPrefix: 'Talk to Desk',
  },
  hero: {
    statusPill: 'Tower C Release · Priority Registrations Open',
    headlinePrefix: 'Ten Acres of',
    headlineAccent: 'Vertical Calm.',
    description:
      'High above Kiwale’s green western edge, Serenia reimagines Pimpri-Chinchwad living — blending sunlit two- and three-bedroom suites with rare double-storey sky homes envisioned by Jeetendra, Ekta, and Tusshar Kapoor.',
    locationBadge: 'Off Mukai Chowk · Kiwale, Pimpri-Chinchwad',
    reraBadgePrefix: 'MahaRERA',
    primaryCta: 'Receive Costing & Plans',
    secondaryCta: 'Inspect Floorplates',
    backgroundImage: '/images/aerial-view.webp',
    metrics: [
      { label: 'Entry Package', value: '₹95 Lakh*' },
      { label: 'Estate Footprint', value: '10 Acres' },
      { label: 'Tower Ensemble', value: '9 Towers' },
      { label: 'Community Scale', value: '1,800+ Homes' },
    ],
    personas: [
      {
        id: 'family',
        label: 'Everyday Family Living',
        eyebrow: 'Tower C Release · Priority Registrations Open',
        headlinePrefix: 'Ten Acres of',
        headlineAccent: 'Vertical Calm.',
        description:
          'High above Kiwale’s green western edge, Serenia reimagines Pimpri-Chinchwad living — pairing sunlit two- and three-bedroom residences with traffic-free podium gardens and effortless highway access.',
        recommendedConfig: '3 BHK Residence (₹1.35 – ₹1.40 Cr*)',
        ctaLabel: 'Receive Family Floorplans',
      },
      {
        id: 'investor',
        label: 'Expressway Growth',
        eyebrow: 'Western Pune Gateway · NH 48 Corridor',
        headlinePrefix: 'First-Mover Entry',
        headlineAccent: 'At Mukai Chowk.',
        description:
          'Minutes from the Mumbai–Pune Expressway and 8–10 km from Hinjewadi’s tech campuses, Tower C’s early registration window captures prime appreciation in Pimpri-Chinchwad’s tallest residential tower.',
        recommendedConfig: '2 BHK Residence (₹95 L – ₹1 Cr*)',
        ctaLabel: 'Unlock Investment Dossier',
      },
      {
        id: 'simplex',
        label: 'Bespoke Sky Villas',
        eyebrow: 'Tower C Exclusive · Two-Storey Residences',
        headlinePrefix: 'Villa Proportions,',
        headlineAccent: 'Lifted Into the Sky.',
        description:
          'Spanning two connected levels on every floor of Tower C, our 4 BHK and 6 BHK Simplex residences deliver multi-generational privacy with sweeping views across western Pune.',
        recommendedConfig: '2+2 Simplex (4 BHK · C Tower)',
        ctaLabel: 'Arrange Private Walkthrough',
      },
    ],
  },
  highlightsSection: {
    eyebrow: 'Masterplan Philosophy',
    title: 'Architecture That Breathes With the Horizon',
    summary:
      'Anchoring the nine-tower ensemble, Tower C stands as Kiwale’s tallest silhouette — engineered so natural light, cross-breeze, and dual-level privacy define every floor.',
    items: [
      {
        eyebrow: 'Dominant Silhouette',
        title: 'Kiwale’s Highest Vantage',
        description:
          'Tower C rises well above neighbouring rooftops, framing uninterrupted vistas toward the Sahyadri foothills and western corridor.',
        iconKey: 'tower',
      },
      {
        eyebrow: 'Double-Height Concept',
        title: 'Two-Level Homes on Every Floor',
        description:
          'Rare 2+2 and 3+3 Simplex layouts are integrated across all residential levels of Tower C for villa-like spatial separation.',
        iconKey: 'layers',
      },
      {
        eyebrow: 'Subterranean Ease',
        title: 'Five Levels of Covered Parking',
        description:
          'Three basement tiers, ground, and podium bays keep vehicles off the landscape while offering 1 to 4 covered spaces per home.',
        iconKey: 'parking',
      },
      {
        eyebrow: 'Pedestrian Podium',
        title: 'Acres of Traffic-Free Greens',
        description:
          'Shaded walkways, sunken amphitheatre lawns, and quiet garden courts unfold entirely above the vehicle deck.',
        iconKey: 'garden',
      },
    ],
  },
  pricingSection: {
    eyebrow: 'Residence Collection',
    title: 'Spaces Sized for Every Chapter',
    subtitle:
      'Indicative all-inclusive packages backed by disciplined carpet-area planning from Abhikalpan Architects & Planners.',
    downloadCta: 'Request Detailed Price Sheet',
    exclusiveBadge: 'Tower C Only',
    carpetLabel: 'RERA Carpet',
    formatLabel: 'Gross / Format',
    parkingLabel: 'Covered Bays',
    packageLabel: 'All-Inclusive Estimate',
    disclaimer:
      '*Estimates are indicative and vary by floor band, view orientation, and statutory revisions. Simplex dimensions and quotes are disclosed in one-on-one consultations.',
    items: [
      {
        id: '2bhk',
        type: '2 BHK Residence',
        subtitle: 'Balanced proportions with sit-out balcony',
        carpetArea: '674 – 678 sq ft',
        totalArea: '746 – 750 sq ft',
        priceRange: '₹95 L – ₹1 Cr*',
        basePriceLakhs: 95,
        parking: '1 Covered Bay',
        ctaLabel: 'Check 2 BHK Availability',
      },
      {
        id: '3bhk',
        type: '3 BHK Residence',
        subtitle: 'Expansive living wing for larger households',
        carpetArea: '956 – 962 sq ft',
        totalArea: '1,036 – 1,042 sq ft',
        priceRange: '₹1.35 – ₹1.40 Cr*',
        basePriceLakhs: 135,
        parking: '2 Covered Bays',
        ctaLabel: 'Check 3 BHK Availability',
      },
      {
        id: 'simplex-4',
        type: '4 BHK Sky Simplex (2+2)',
        subtitle: 'Two connected levels · Tower C exclusive',
        carpetArea: 'On Private Consultation',
        totalArea: 'Dual-Level Suite',
        priceRange: 'Private Quote',
        basePriceLakhs: null,
        parking: 'Multi-Bay Allocation',
        exclusive: true,
        ctaLabel: 'Schedule Private Briefing',
      },
      {
        id: 'simplex-6',
        type: '6 BHK Sky Estate (3+3)',
        subtitle: 'Grand double-storey residence · Tower C',
        carpetArea: 'On Private Consultation',
        totalArea: 'Dual-Level Estate',
        priceRange: 'Private Quote',
        basePriceLakhs: null,
        parking: 'Multi-Bay Allocation',
        exclusive: true,
        ctaLabel: 'Schedule Private Briefing',
      },
    ],
  },
  floorPlansSection: {
    eyebrow: 'Blueprints & Carpet Efficiency',
    title: 'Explore Every Corner Before You Visit',
    subtitle:
      'Designed by Abhikalpan Architects & Planners to eliminate dead corridors and maximize usable daylight. Select any drawing to zoom.',
    zoomLabel: 'Zoom In',
    inspectLabel: 'Open Drawing',
    enquireLabel: 'Get Quote',
    modalCta: 'Request Unit Costing for This Drawing',
    architectPrefix: 'Blueprint by',
    filters: [
      { id: 'all', label: 'All Drawings' },
      { id: '2bhk', label: '2 BHK' },
      { id: '3bhk', label: '3 BHK' },
      { id: 'tower', label: 'Tower C Floorplate' },
    ],
    items: [
      {
        id: '2bhk-746',
        category: '2bhk',
        title: '2 BHK · Plan 746',
        totalArea: '746 sq ft Gross',
        carpetArea: '674 sq ft Carpet',
        image: '/images/plans/2bhk-746-compact.webp',
        parking: '1 Covered Bay',
        tag: '2 BHK',
      },
      {
        id: '2bhk-749',
        category: '2bhk',
        title: '2 BHK · Plan 749',
        totalArea: '749 sq ft Gross',
        carpetArea: '676 sq ft Carpet',
        image: '/images/plans/2bhk-749-compact.webp',
        parking: '1 Covered Bay',
        tag: '2 BHK',
      },
      {
        id: '2bhk-750',
        category: '2bhk',
        title: '2 BHK · Plan 750',
        totalArea: '750 sq ft Gross',
        carpetArea: '678 sq ft Carpet',
        image: '/images/plans/2bhk-750-compact.webp',
        parking: '1 Covered Bay',
        tag: '2 BHK',
      },
      {
        id: '3bhk-1036',
        category: '3bhk',
        title: '3 BHK · Plan 1036',
        totalArea: '1,036 sq ft Gross',
        carpetArea: '956 sq ft Carpet',
        image: '/images/plans/3bhk-1036-compact.webp',
        parking: '2 Covered Bays',
        tag: '3 BHK',
      },
      {
        id: '3bhk-1038',
        category: '3bhk',
        title: '3 BHK · Plan 1038',
        totalArea: '1,038 sq ft Gross',
        carpetArea: '959 sq ft Carpet',
        image: '/images/plans/3bhk-1038-compact.webp',
        parking: '2 Covered Bays',
        tag: '3 BHK',
      },
      {
        id: '3bhk-1042',
        category: '3bhk',
        title: '3 BHK · Plan 1042',
        totalArea: '1,042 sq ft Gross',
        carpetArea: '962 sq ft Carpet',
        image: '/images/plans/3bhk-1042-compact.webp',
        parking: '2 Covered Bays',
        tag: '3 BHK',
      },
      {
        id: 'c-tower-typical',
        category: 'tower',
        title: 'Tower C · Typical Floorplate',
        totalArea: 'High-Rise Core',
        carpetArea: 'Full-Level Plan',
        image: '/images/plans/typical-floor-plan-c-tower.webp',
        parking: '3B + G + Podium',
        tag: 'Tower C',
      },
    ],
  },
  simplexSection: {
    badge: 'Tower C Private Collection',
    title: 'Two Storeys. One Sky Address.',
    description:
      'Crafted for households that value distinct entertaining and private sleeping levels without leaving high-rise security behind. Available on every floor of Tower C by personal appointment.',
    levelsLabel: 'Volume',
    availabilityLabel: 'Tower Access',
    presentationLabel: 'Walkthrough',
    primaryCta: 'Book Private Walkthrough',
    whatsappCta: 'Message Relationship Desk',
    tiers: [
      {
        badge: '4 BHK · Two-Level Suite',
        title: 'The 2+2 Sky Simplex',
        description:
          'Pairs a lively lower entertaining floor with a serene upper bedroom sanctuary — tailored for multi-generational harmony.',
        levels: '2 Connected Floors',
        availability: 'Every Tower C Level',
        presentation: 'Personal RM Session',
        interestValue: '2+2 Simplex (4 BHK · C Tower)',
      },
      {
        badge: '6 BHK · Flagship Sky Estate',
        title: 'The 3+3 Sky Simplex',
        description:
          'Expansive double-floor proportions commanding sweeping views of Pune’s western hills, paired with priority multi-car bays.',
        levels: '2 Connected Floors',
        availability: 'Every Tower C Level',
        presentation: 'Personal RM Session',
        interestValue: '3+3 Simplex (6 BHK · C Tower)',
      },
    ],
  },
  amenitiesSection: {
    eyebrow: 'Club, Wellness & Craft',
    title: 'Designed for Unhurried Mornings and Lively Evenings',
    subtitle:
      'Eighteen thoughtfully curated spaces spread across the podium greens, residents’ clubhouse, and smart tower infrastructure.',
    categories: ['All', 'Wellness & Leisure', 'Social & Lifestyle', 'Infrastructure'],
    items: [
      {
        name: 'Leisure Pool & Lounger Deck',
        category: 'Wellness & Leisure',
        description: 'Sunlit swimming deck framed by shaded cabanas and timber-toned seating.',
      },
      {
        name: 'Elevated Botanical Walks',
        category: 'Wellness & Leisure',
        description: 'Pedestrian-only garden trails winding past native trees and stone alcoves.',
      },
      {
        name: 'Glass-Walled Fitness Studio',
        category: 'Wellness & Leisure',
        description: 'Dedicated strength and cardio equipment overlooking the central lawn.',
      },
      {
        name: 'Sunrise Yoga & Breath Deck',
        category: 'Wellness & Leisure',
        description: 'Open-air mindfulness pavilion positioned in a quiet pocket of the podium.',
      },
      {
        name: 'Cushioned Running Circuit',
        category: 'Wellness & Leisure',
        description: 'Continuous landscaped track built for morning jogs and brisk evening walks.',
      },
      {
        name: 'Pergola Senior Sit-Outs',
        category: 'Wellness & Leisure',
        description: 'Breezy, shaded garden pavilions designed for relaxed community conversations.',
      },
      {
        name: 'Residents’ Social Clubhouse',
        category: 'Social & Lifestyle',
        description: 'Architectural lounge serving as the living room of the 10-acre community.',
      },
      {
        name: 'Private Celebration Hall',
        category: 'Social & Lifestyle',
        description: 'Versatile indoor banquet space for family milestones and festive gatherings.',
      },
      {
        name: 'Quiet Co-Working Lounge',
        category: 'Social & Lifestyle',
        description: 'Connected study and meeting alcoves built for hybrid professionals.',
      },
      {
        name: 'Open-Air Amphitheatre',
        category: 'Social & Lifestyle',
        description: 'Tiered lawn seating for weekend screenings and cultural evenings.',
      },
      {
        name: 'Indoor Recreation Suite',
        category: 'Social & Lifestyle',
        description: 'Climate-controlled games lounge with table sports and board tables.',
      },
      {
        name: 'Soft-Surface Kids’ Zone',
        category: 'Social & Lifestyle',
        description: 'Age-friendly outdoor play courts safely tucked inside the gated podium.',
      },
      {
        name: 'Grand Arrival Lobbies',
        category: 'Infrastructure',
        description: 'Double-height designer foyers welcoming residents and guests at every tower.',
      },
      {
        name: 'EV-Ready Parking Bays',
        category: 'Infrastructure',
        description: 'Electric vehicle charging points provisioned across covered parking tiers.',
      },
      {
        name: 'Multi-Tier Access Security',
        category: 'Infrastructure',
        description: '24x7 CCTV perimeter monitoring, boom barriers, and controlled lobby entry.',
      },
      {
        name: 'High-Speed Passenger Lifts',
        category: 'Infrastructure',
        description: 'Fast, low-wait vertical transit engineered for tall residential cores.',
      },
      {
        name: 'Common-Area Power Backup',
        category: 'Infrastructure',
        description: 'Seamless backup for elevators, corridors, and essential safety systems.',
      },
      {
        name: 'Rainwater Recharge Grid',
        category: 'Infrastructure',
        description: 'Sustainable stormwater harvesting integrated across the 10-acre estate.',
      },
    ],
  },
  gallerySection: {
    eyebrow: 'Visual Monograph',
    title: 'Perspectives of the Estate',
    subtitle: 'Artistic impressions of the nine-tower skyline, elevated podiums, and arrival avenue.',
    items: [
      {
        src: '/images/aerial-view.webp',
        title: 'The 10-Acre Masterplan',
        caption: 'Nine towers arranged around a continuous, vehicle-free central podium in Kiwale',
      },
      {
        src: '/images/podium-garden.webp',
        title: 'Podium Garden Courts',
        caption: 'Shaded pergolas, landscaped mounds, and quiet pedestrian walkways',
      },
      {
        src: '/images/tower-garden-view.webp',
        title: 'Towers Above the Canopy',
        caption: 'Glass-accented vertical facades rising above lush podium greens',
      },
      {
        src: '/images/house-of-jets-banner.webp',
        title: 'House of Jets Signature',
        caption: 'Cinematic attention to proportion brought to Pimpri-Chinchwad',
      },
      {
        src: '/images/house-of-jets-signage.webp',
        title: 'The Kiwale Gateway',
        caption: 'Iconic arrival boulevard minutes from Mukai Chowk',
      },
    ],
  },
  developerSection: {
    eyebrow: 'Promoters & Pedigree',
    title: 'Crafted by House of JETS',
    description:
      'Born from the Kapoor family’s legacy — Jeetendra, Ekta, Tusshar, and Shobha Kapoor — House of Jets brings a discerning eye for drama, proportion, and enduring hospitality to residential development in Pimpri-Chinchwad.',
    image: '/images/developers-ekta-tushar.webp',
    imageEyebrow: 'House of Jets · Leadership',
    imageCaption: 'Ekta Kapoor & Tusshar Kapoor',
    reraLabel: 'MahaRERA Registration',
    reraVerifyLabel: 'Verify on MahaRERA',
    pillars: [
      { letter: 'J', name: 'Jeetendra Kapoor', role: 'Patron & Legacy' },
      { letter: 'E', name: 'Ekta Kapoor', role: 'Creative Direction' },
      { letter: 'T', name: 'Tusshar Kapoor', role: 'Development Vision' },
      { letter: 'S', name: 'Shobha Kapoor', role: 'Trust & Governance' },
    ],
  },
  locationSection: {
    eyebrow: 'The Kiwale Advantage',
    title: 'Where Pune Meets the Expressway',
    description:
      'Set off Mukai Chowk in Kiwale, Serenia sits directly at the western edge of Pimpri-Chinchwad — placing the Mumbai–Pune Expressway, Hinjewadi’s tech belt, and suburban rail and metro links within effortless reach.',
    addressLine: 'Off Mukai Chowk, Kiwale, Pimpri-Chinchwad, Pune',
    expresswayLine: 'Seamless entry to Mumbai–Pune Expressway & NH 48',
    siteVisitCta: 'Arrange a Site Tour',
    mapsCta: 'Open in Google Maps',
    mapsUrl: 'https://www.google.com/maps/search/Mukai+Chowk+Kiwale+Pune',
    distanceNote: 'All distances are approximate and vary with route and traffic.',
    filters: ['All', 'Expressway', 'Transit & Metro', 'IT & Hubs'],
    items: [
      {
        place: 'Mumbai–Pune Expressway / NH 48',
        category: 'Highway Gateway',
        filterGroup: 'Expressway',
        distance: 'At Kiwale',
        highlight: true,
      },
      {
        place: 'Mukai Chowk Junction',
        category: 'Neighbourhood Hub',
        filterGroup: 'Expressway',
        distance: '~2 Mins',
        highlight: true,
      },
      {
        place: 'Ravet',
        category: 'Adjacent Locality',
        filterGroup: 'IT & Hubs',
        distance: '~1 km',
      },
      {
        place: 'Dehu Road Railway Station',
        category: 'Rail Transit',
        filterGroup: 'Transit & Metro',
        distance: '3 – 6 km',
      },
      {
        place: 'Akurdi Railway Station',
        category: 'Rail Transit',
        filterGroup: 'Transit & Metro',
        distance: '~5 km',
      },
      {
        place: 'Chinchwad Railway Station',
        category: 'Rail Junction',
        filterGroup: 'Transit & Metro',
        distance: '~8 km',
      },
      {
        place: 'Hinjewadi IT Park',
        category: 'Employment Hub',
        filterGroup: 'IT & Hubs',
        distance: '8 – 10 km',
        highlight: true,
      },
      {
        place: 'Pimpri Metro Station',
        category: 'Metro Corridor',
        filterGroup: 'Transit & Metro',
        distance: '~10 km',
      },
      {
        place: 'Pune City Centre',
        category: 'Central District',
        filterGroup: 'IT & Hubs',
        distance: '~23 km',
      },
    ],
  },
  bookingSection: {
    eyebrow: 'Priority Allotment',
    title: 'Your Path to Tower C',
    subtitle: 'A transparent four-step Expression of Interest (EOI) journey from first briefing to unit selection.',
    steps: [
      {
        step: '01',
        title: 'Receive Dossier',
        description: 'Get the latest all-inclusive cost sheet, carpet breakdown, and architectural drawings.',
      },
      {
        step: '02',
        title: 'Walk the Site',
        description: 'Visit Kiwale near Mukai Chowk with Rishabh, our dedicated relationship manager.',
      },
      {
        step: '03',
        title: 'Submit EOI',
        description: 'Register priority interest in Tower C ahead of formal unit allotment.',
      },
      {
        step: '04',
        title: 'Select Your Home',
        description: 'Choose your preferred floor, view, and layout with complete MahaRERA clarity.',
      },
    ],
  },
  faqSection: {
    eyebrow: 'Essential Details',
    title: 'Common Buyer Questions',
    items: [
      {
        question: 'What is the indicative budget for 2 & 3 BHK residences?',
        answer:
          '2 BHK homes start around ₹95 Lakh to ₹1 Crore* all-inclusive, while 3 BHK homes range between ₹1.35 Crore and ₹1.40 Crore* all-inclusive depending on floor rise and orientation.',
      },
      {
        question: 'How does a Tower C Simplex differ from a regular flat?',
        answer:
          'A Simplex residence spans two connected internal levels within a single home — available in 2+2 (4 BHK) and 3+3 (6 BHK) layouts on every floor of Tower C via private presentation.',
      },
      {
        question: 'What does submitting an EOI accomplish?',
        answer:
          'An Expression of Interest (EOI) places you in the priority queue for preferred floors and views in Tower C before public booking opens. It is not a binding allotment by itself.',
      },
      {
        question: 'How many covered parking bays are included?',
        answer:
          '2 BHK residences include 1 covered bay and 3 BHK residences include 2 covered bays across three basement, ground, and podium levels. Simplex parking is shared during RM briefings.',
      },
      {
        question: 'What are the carpet and gross areas?',
        answer:
          '2 BHK homes measure 674–678 sq ft carpet (746–750 sq ft gross including balcony), while 3 BHK homes measure 956–962 sq ft carpet (1,036–1,042 sq ft gross including balcony).',
      },
      {
        question: 'Who are the promoters and what is the RERA number?',
        answer:
          'Serenia is developed by House of Jets (Jeetendra Kapoor, Ekta Kapoor, Tusshar Kapoor, and Shobha Kapoor) with layouts by Abhikalpan Architects & Planners, registered under MahaRERA No. PM1260002602794.',
      },
    ],
  },
  enquirySection: {
    eyebrow: 'Tower C · Priority Window',
    title: 'Reserve a Private Site Briefing',
    description:
      'Speak directly with our relationship desk to receive the current price sheet, digital floor plans, and a guided tour slot at Kiwale.',
    rmSubtitle: 'Relationship Manager · Serenia Kiwale',
    whatsappLabel: 'Message on WhatsApp',
    formTitle: 'Request Costing & Dossier',
    responseBadge: 'Replies within 1 hr',
    nameLabel: 'Your Name *',
    namePlaceholder: 'Enter full name',
    phoneLabel: 'Mobile Number *',
    phonePlaceholder: '+91 98XXX XXXXX',
    emailLabel: 'Email Address',
    emailPlaceholder: 'you@example.com',
    interestLabel: 'Preferred Residence',
    submitLabel: 'Request Briefing & Dossier',
    privacyNote: 'Your contact details remain strictly confidential.',
    thankYouPrefix: 'Thank You,',
    thankYouSuffix: 'will reach out shortly with the complete dossier for',
    resetLabel: 'Submit Another Request',
    modalEyebrow: 'Serenia by House of Jets · Kiwale',
    modalTitle: 'Request Cost Sheet & Brochure',
    modalSubmitLabel: 'Send Request',
    interestOptions: [
      '2 BHK Residence (₹95 L – ₹1 Cr*)',
      '3 BHK Residence (₹1.35 – ₹1.40 Cr*)',
      '2+2 Simplex (4 BHK · C Tower)',
      '3+3 Simplex (6 BHK · C Tower)',
    ],
  },
  footer: {
    copyrightBrand: 'Serenia by House of Jets',
    disclaimer:
      'Disclaimer: Visuals shown are artistic impressions for illustrative reference. Indicative pricing, areas, and specifications are subject to change without prior notice. An Expression of Interest (EOI) does not constitute a booking. MahaRERA No. PM1260002602794 — verify official records on maharera.maharashtra.gov.in.',
    mobileCall: 'Call',
    mobileWhatsapp: 'WhatsApp',
    mobileEnquire: 'Briefing',
  },
};
