import { Plot, ApartmentUnit, ConstructionMilestone, ProjectMetadata, Hotspot, PlotStatus } from '../types';

export const INITIAL_METADATA: ProjectMetadata = {
  name: 'Aura Elegance & Estate',
  tagline: 'The Pinnacle of Architectural Grandeur & Sovereign Living',
  reraNumber: 'PR/GJ/VADODARA/VADODARA/Others/RAA09876/121024',
  location: 'Sevasi-Bhayli Main Road, Near Vasna-Bhayli Canal',
  city: 'Vadodara',
  state: 'Gujarat',
  pincode: '391410',
  coordinates: [22.2982, 73.1255],
  totalAcres: 18.5,
  totalPlots: 24,
  totalTowers: 2,
  totalUnits: 72,
  handoverDate: 'December 2026',
};

// Base coordinates around Sevasi-Bhayli corridor
const BASE_LAT = 22.2982;
const BASE_LNG = 73.1255;

export const INITIAL_PLOTS: Plot[] = Array.from({ length: 24 }, (_, i) => {
  const index = i + 1;
  const id = `P-${index < 10 ? '0' + index : index}`;
  
  const row = Math.floor(i / 8);
  const col = i % 8;

  const plotWidth = 95;
  const plotHeight = 110;
  const startX = 60 + col * (plotWidth + 18);
  const startY = 80 + row * (plotHeight + 40);

  const latOffset = (row * -0.00065) + ((col % 2) * 0.0001);
  const lngOffset = (col * 0.00075);
  const centerLat = BASE_LAT + latOffset;
  const centerLng = BASE_LNG + lngOffset;

  const latDelta = 0.00028;
  const lngDelta = 0.00032;

  const areaSqFt = [1850, 2200, 2750, 3100, 3600, 4200, 4500][(i * 3) % 7];
  const width = Math.round(Math.sqrt(areaSqFt * 0.65));
  const length = Math.round(areaSqFt / width);
  const areaSqYd = Math.round(areaSqFt / 9);

  const ratePerSqFt = 7200 + (i % 5) * 350;
  const basePrice = areaSqFt * ratePerSqFt;

  const statuses: ('available' | 'booked' | 'reserved')[] = [
    'available', 'available', 'booked', 'available', 'reserved', 'available', 'available', 'booked'
  ];
  const status = statuses[i % statuses.length];

  const facings: ('North' | 'East' | 'North-East' | 'West')[] = ['East', 'North-East', 'North', 'West'];
  const facing = facings[i % facings.length];

  const badgesList = [
    ['Corner Villa Plot', 'Park Facing', '100% Vastu'],
    ['Clubhouse Proximity', 'East Facing'],
    ['Boulevard Facing', 'Prime Frontage'],
    ['Lake View Vista', 'Exclusive Green Belt'],
    ['Vastu Shastra Certified', 'Cul-de-sac Privacy']
  ];

  return {
    id,
    name: `The Sovereign Villa Plot ${id}`,
    dimensions: {
      width,
      length,
      unit: 'ft',
    },
    areaSqFt,
    areaSqYd,
    basePrice,
    status,
    facing,
    vastuScore: 90 + ((i * 7) % 10),
    badges: badgesList[i % badgesList.length],
    description: `Ultra-luxury bespoke bungalow plot positioned on the manicured central boulevard of Aura Estate with private vehicular driveway and dual-tree canopy.`,
    coordinates: [
      [centerLat - latDelta, centerLng - lngDelta],
      [centerLat + latDelta, centerLng - lngDelta],
      [centerLat + latDelta, centerLng + lngDelta],
      [centerLat - latDelta, centerLng + lngDelta],
    ],
    svgPoints: `${startX},${startY} ${startX + plotWidth},${startY} ${startX + plotWidth},${startY + plotHeight} ${startX},${startY + plotHeight}`,
    center: [centerLat, centerLng],
  };
});

// 1. Hotspots tailored specifically for 3 BHK Royal (1,950 sq.ft)
export const HOTSPOTS_3BHK: Hotspot[] = [
  {
    id: '3bhk-living',
    title: 'Grand Living & Dining Salon',
    roomType: 'Living & Dining',
    x: 35,
    y: 52,
    dimensions: '24 ft × 16 ft (11.5 ft Ceiling)',
    specs: [
      'Italian Statuario Marble Flooring',
      'Floor-to-Ceiling Acoustic Double Glazed Windows',
      'Lutron Integrated Smart Ambient Mood Lighting',
      'Direct Connection to Private Morning Sun Deck'
    ],
    renderUrl: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: '3bhk-master',
    title: 'Master Imperial Suite',
    roomType: 'Master Bedroom',
    x: 74,
    y: 30,
    dimensions: '18 ft × 15 ft',
    specs: [
      'European Smoked Oak Engineered Wood Floors',
      'Walk-Through Fluted Glass Wardrobe Chamber',
      'East-Facing Vastu Orientation for Morning Sunlight',
      'Concealed VRV Central Air-Conditioning'
    ],
    renderUrl: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: '3bhk-bed2',
    title: 'Junior Bedroom Suite',
    roomType: 'Bedroom 2',
    x: 74,
    y: 72,
    dimensions: '15 ft × 13 ft',
    specs: [
      'Imported Matte Finish Large Slab Vitrified Tiles',
      'Built-in Workstation & Custom Bookshelf Alcove',
      'Ensuite Bathroom with Duravit Fittings'
    ],
    renderUrl: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: '3bhk-bed3',
    title: 'Guest Sanctuary / Zen Bedroom',
    roomType: 'Bedroom 3',
    x: 18,
    y: 75,
    dimensions: '14 ft × 12 ft',
    specs: [
      'Warm Neutral Hues with Acoustic Wall Paneling',
      'Large Garden-Facing Picture Window',
      'Attached Full Powder Room'
    ],
    renderUrl: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: '3bhk-kitchen',
    title: 'Gourmet Quartz Modular Kitchen',
    roomType: 'Kitchen',
    x: 18,
    y: 30,
    dimensions: '14 ft × 11 ft',
    specs: [
      'Aster Cucine Italian Cabinets with Soft-Close',
      'Quartz Countertops with Seamless Undermount Sink',
      'Dedicated Utility Area & Service Balcony'
    ],
    renderUrl: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: '3bhk-deck',
    title: 'Landscape Sky Balcony',
    roomType: 'Deck',
    x: 48,
    y: 84,
    dimensions: '18 ft × 6 ft',
    specs: [
      'Teak Finish Weatherproof Composite Decking',
      'Frameless Toughened Glass Balustrade',
      'Integrated Drip-Irrigated Planter Bed'
    ],
    renderUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
  }
];

// 2. Hotspots tailored specifically for 4 BHK Imperial (2,800 sq.ft)
export const HOTSPOTS_4BHK: Hotspot[] = [
  {
    id: '4bhk-salon',
    title: 'Grand Imperial Salon & Formal Dining',
    roomType: 'Living & Dining',
    x: 40,
    y: 48,
    dimensions: '30 ft × 20 ft (12 ft Ceiling)',
    specs: [
      'Bookmatched Italian White Statuario Marble',
      'Double-Height Glass French Openings',
      'Bowers & Wilkins In-Ceiling Architectural Sound',
      'Connected to 120 sq.ft Wraparound Veranda'
    ],
    renderUrl: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: '4bhk-master',
    title: 'Presidential Master Suite with Sitting Lounge',
    roomType: 'Master Bedroom',
    x: 80,
    y: 26,
    dimensions: '24 ft × 18 ft',
    specs: [
      'Custom Belgian Oak Herringbone Parquet',
      'Double Walk-in Dressers with Backlit Glass',
      'Private Corner Balcony with Skyline Vista'
    ],
    renderUrl: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: '4bhk-junior',
    title: 'Junior Master Suite',
    roomType: 'Bedroom 2',
    x: 80,
    y: 72,
    dimensions: '18 ft × 14 ft',
    specs: [
      'Imported Large-Format Silk Finish Tiles',
      'Attached Walk-in Dressing Wardrobe',
      'Private Bathroom with Walk-in Rainshower'
    ],
    renderUrl: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: '4bhk-study',
    title: 'Private Executive Study / Library',
    roomType: 'Study / Bedroom 4',
    x: 18,
    y: 74,
    dimensions: '16 ft × 13 ft',
    specs: [
      'Sound-Damped Acoustic Wall Cladding',
      'Walnut Wood Executive Bookshelves',
      'Integrated High-Speed Fiber & Video Desk'
    ],
    renderUrl: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: '4bhk-kitchen',
    title: 'Chef’s Show Kitchen with Island Bar',
    roomType: 'Kitchen',
    x: 40,
    y: 18,
    dimensions: '18 ft × 14 ft',
    specs: [
      'Waterfall Calacatta Quartz Central Island',
      'Miele Induction Hob, Oven, Microwave & Dishwasher',
      'Separate Wet Spice Kitchen & Staff Entry'
    ],
    renderUrl: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: '4bhk-spa',
    title: 'Master Spa Sanctuary with Freestanding Tub',
    roomType: 'Master Bathroom',
    x: 90,
    y: 48,
    dimensions: '16 ft × 11 ft',
    specs: [
      'Gessi Italian Thermostatic Rainshowers',
      'Solid Surface Freestanding Soaking Tub',
      'Toto Neorest Automated Heated Commode'
    ],
    renderUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: '4bhk-deck',
    title: 'Wraparound Panoramic Sky Deck',
    roomType: 'Sky Deck',
    x: 50,
    y: 86,
    dimensions: '26 ft × 8 ft',
    specs: [
      'Teak Timber Composite Decking',
      'Al-Fresco Dining Alcove for 8 Guests',
      'Zero-Obscurity Tempered Glass Railing'
    ],
    renderUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
  }
];

// 3. Hotspots tailored specifically for Sky Villa Penthouse (4,400 - 4,500 sq.ft)
export const HOTSPOTS_PENTHOUSE: Hotspot[] = [
  {
    id: 'pent-atrium',
    title: 'Double-Height Cathedral Living Atrium',
    roomType: 'Grand Living',
    x: 36,
    y: 45,
    dimensions: '38 ft × 24 ft (18 ft Double-Height)',
    specs: [
      'Imported Greek Thassos White Marble',
      'Mezzanine Overlook with Floating Glass Staircase',
      'Panoramic 270-Degree Unobstructed Sky Views',
      'Integrated Lutron Homeworks QS Automation'
    ],
    renderUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'pent-pool',
    title: 'Private Sky Plunge Pool & Sun Terrace',
    roomType: 'Plunge Pool Deck',
    x: 76,
    y: 80,
    dimensions: '32 ft × 14 ft (Heated Pool 20x8 ft)',
    specs: [
      'Temperature-Controlled Heated Overflow Pool',
      'Slip-Resistant Travertine Stone Decking',
      'Outdoor Rainforest Shower & Cabana Bar'
    ],
    renderUrl: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'pent-master',
    title: 'Sovereign Presidential Master Wing',
    roomType: 'Master Suite',
    x: 80,
    y: 24,
    dimensions: '28 ft × 20 ft',
    specs: [
      'Dual Walk-in Dressing Suites for Him & Her',
      'Private Fireplace & Morning Espresso Lounge',
      'Private Sunrise Viewing Balcony'
    ],
    renderUrl: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'pent-cinema',
    title: 'Private Dolby Atmos Screening Room',
    roomType: 'Home Cinema',
    x: 18,
    y: 72,
    dimensions: '20 ft × 16 ft',
    specs: [
      '9.2.4 Dolby Atmos Surround Sound Architecture',
      '4K Laser Projection with 150-inch Microperforated Screen',
      'Reclining Italian Leather Motorized Loungers'
    ],
    renderUrl: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'pent-kitchen',
    title: 'Show Kitchen & Wine Sommelier Cellar',
    roomType: 'Kitchen & Bar',
    x: 45,
    y: 18,
    dimensions: '22 ft × 16 ft',
    specs: [
      'Poggenpohl Custom Lacquer Kitchen Cabinets',
      'Sub-Zero Temperature-Controlled 100-Bottle Wine Chiller',
      'Gaggenau 400 Series Cooking Appliances'
    ],
    renderUrl: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'pent-spa',
    title: 'Royal Spa Sanctuary with Cedarwood Sauna',
    roomType: 'Spa & Bath',
    x: 90,
    y: 48,
    dimensions: '20 ft × 14 ft',
    specs: [
      'Custom Finnish Cedarwood Dry Sauna Chamber',
      'Freestanding Black Granite Soaking Tub',
      'Dornbracht Sensory Sky Experiential Shower'
    ],
    renderUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80',
  }
];

export const INITIAL_APARTMENTS: ApartmentUnit[] = [
  // Tower Alpha - 12 Floors
  ...Array.from({ length: 12 }, (_, i) => {
    const floor = i + 1;
    const isEven = floor % 2 === 0;
    const isPenthouse = floor === 12;
    const type: '3 BHK Royal' | '4 BHK Imperial' | 'Sky Villa Penthouse' = isPenthouse ? 'Sky Villa Penthouse' : isEven ? '4 BHK Imperial' : '3 BHK Royal';
    const areaSqFt = isPenthouse ? 4400 : isEven ? 2800 : 1950;
    const carpetAreaSqFt = Math.round(areaSqFt * 0.76);
    const rate = 6800 + floor * 75;
    const price = areaSqFt * rate;
    const hotspots = isPenthouse ? HOTSPOTS_PENTHOUSE : isEven ? HOTSPOTS_4BHK : HOTSPOTS_3BHK;
    
    return {
      id: `ALPHA-${floor}01`,
      unitNumber: `${floor}01`,
      tower: 'Alpha' as const,
      floor,
      type,
      areaSqFt,
      carpetAreaSqFt,
      price,
      status: (floor === 4 || floor === 9 ? 'booked' : floor === 7 ? 'reserved' : 'available') as PlotStatus,
      facing: (floor % 2 === 0 ? 'East' : 'North-East') as any,
      vastuScore: 94 + (floor % 5),
      floorPlanSvg: isPenthouse ? 'penthouse-layout' : isEven ? '4bhk-layout' : '3bhk-layout',
      hotspots,
      specs: {
        balconies: isPenthouse ? 4 : isEven ? 3 : 2,
        bathrooms: isPenthouse ? 5 : isEven ? 4 : 3,
        parkingSlots: isPenthouse ? 3 : 2,
        ceilingHeightFt: isPenthouse ? 14 : 11.5,
      }
    };
  }),

  // Tower Beta - 12 Floors
  ...Array.from({ length: 12 }, (_, i) => {
    const floor = i + 1;
    const isPenthouse = floor === 12;
    const type: '3 BHK Royal' | '4 BHK Imperial' | 'Sky Villa Penthouse' = isPenthouse ? 'Sky Villa Penthouse' : floor % 2 === 1 ? '4 BHK Imperial' : '3 BHK Royal';
    const areaSqFt = isPenthouse ? 4500 : floor % 2 === 1 ? 2800 : 1950;
    const carpetAreaSqFt = Math.round(areaSqFt * 0.76);
    const rate = 6700 + floor * 75;
    const price = areaSqFt * rate;
    const hotspots = isPenthouse ? HOTSPOTS_PENTHOUSE : floor % 2 === 1 ? HOTSPOTS_4BHK : HOTSPOTS_3BHK;

    return {
      id: `BETA-${floor}02`,
      unitNumber: `${floor}02`,
      tower: 'Beta' as const,
      floor,
      type,
      areaSqFt,
      carpetAreaSqFt,
      price,
      status: (floor === 3 || floor === 8 ? 'booked' : floor === 11 ? 'reserved' : 'available') as PlotStatus,
      facing: (floor % 2 === 0 ? 'North' : 'East') as any,
      vastuScore: 96,
      floorPlanSvg: isPenthouse ? 'penthouse-layout' : floor % 2 === 1 ? '4bhk-layout' : '3bhk-layout',
      hotspots,
      specs: {
        balconies: isPenthouse ? 4 : 3,
        bathrooms: isPenthouse ? 5 : 4,
        parkingSlots: isPenthouse ? 3 : 2,
        ceilingHeightFt: 11.5,
      }
    };
  })
];

export const INITIAL_TIMELINE: ConstructionMilestone[] = [
  {
    id: 'tm-1',
    stage: 'Land Demarcation & Soil Consolidation',
    targetDate: 'January 2024',
    percent: 100,
    status: 'Completed',
    description: 'Comprehensive geotech soil testing, perimeter boundary wall construction, and high-precision RERA plot boundary monuments laid.',
    photoUrl: 'https://images.unsplash.com/photo-1541888946425-d0fbb18f15f6?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'tm-2',
    stage: 'Deep Pile Foundation & Basement Raft',
    targetDate: 'August 2024',
    percent: 100,
    status: 'Completed',
    description: 'Bored cast-in-situ reinforced concrete piling completed for Towers Alpha & Beta with seismic Zone-III structural damping.',
    photoUrl: 'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'tm-3',
    stage: 'Superstructure Slabs (Current Phase)',
    targetDate: 'May 2025',
    percent: 75,
    status: 'In Progress',
    description: 'Tower Alpha casting 9th floor slab; Tower Beta completing 8th floor. Internal electrical conduits and plumbing shafts installed.',
    photoUrl: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'tm-4',
    stage: 'Facade Cladding & MEP Installations',
    targetDate: 'November 2025',
    percent: 30,
    status: 'In Progress',
    description: 'High-performance solar low-E double glass curtain wall frames, Schindler high-speed destination control elevators underway.',
    photoUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'tm-5',
    stage: 'Clubhouse, Landscaping & Handover',
    targetDate: 'December 2026',
    percent: 0,
    status: 'Upcoming',
    description: 'Olympic heated infinity pool, championship padel tennis courts, bespoke club finishing, and RERA building completion certificates.',
    photoUrl: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80',
  },
];
