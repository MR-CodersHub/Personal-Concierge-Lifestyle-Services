/**
 * EliteAssist – Experiences & Virtual Property Exploration Data
 * Demonstration collection with structured multi-room & hotspot schema.
 *
 * NOTE: To enable the live 360° Pannellum viewer for any property, supply valid
 * 2:1 equirectangular panorama image paths in `rooms[i].panorama` and set
 * `tourAvailable: true`.
 */
window.ELITEASSIST_PROPERTY_CATEGORIES = [
  'All Spaces',
  'Luxury Villas',
  'Premium Apartments',
  'Contemporary Homes',
  'Living Rooms',
  'Master Bedrooms',
  'Kitchens & Dining',
  'Luxury Bathrooms'
];

window.ELITEASSIST_PROPERTIES = [
  {
    id: 1,
    slug: 'the-azure-residence',
    name: 'The Azure Residence',
    category: 'Luxury Villas',
    filterTags: ['Luxury Villas', 'Living Rooms', 'Master Bedrooms', 'Kitchens & Dining', 'Luxury Bathrooms'],
    shortDescription:
      'A sunlit architectural villa demonstration featuring expansive reception salons, formal dining, and tranquil garden terraces.',
    description:
      'Designed as an airy private sanctuary, The Azure Residence pairs classical stone proportions with warm neutral interiors across six connected rooms.',
    coverImage: 'assets/images/experiences/properties/azure-residence.jpg',
    galleryImages: [
      {
        label: 'Exterior & Gardens',
        src: 'assets/images/experiences/properties/azure-residence.jpg'
      },
      {
        label: 'Main Living Salon',
        src: 'assets/images/experiences/properties/ivory-estate.jpg'
      },
      {
        label: 'Formal Dining Area',
        src: 'assets/images/experiences/interiors/dining-space.jpg'
      },
      {
        label: 'Master Suite',
        src: 'assets/images/experiences/properties/opal-suite.jpg'
      }
    ],
    roomCount: 3,
    tourAvailable: true,
    tourType: 'Illustrative 360° Demo Tour (3 Connected Rooms)',
    highlights: [
      'Sunlit reception salon opening onto manicured lawns',
      'Formal dining area for intimate hosted gatherings',
      'Master bedroom suite with tranquil outlook'
    ],
    rooms: [
      {
        id: 'living-room',
        name: 'Living Room',
        panorama: 'assets/images/experiences/panoramas/bma-0.jpg',
        initialPitch: 0,
        initialYaw: 0,
        initialHfov: 105,
        hotspots: [
          { pitch: -2, yaw: 115, type: 'scene', text: 'Enter Dining Area', targetRoomId: 'dining-area' },
          { pitch: 0, yaw: -45, type: 'scene', text: 'Go to Master Bedroom', targetRoomId: 'master-bedroom' }
        ]
      },
      {
        id: 'dining-area',
        name: 'Dining Area',
        panorama: 'assets/images/experiences/panoramas/bma-1.jpg',
        initialPitch: 0,
        initialYaw: 20,
        initialHfov: 105,
        hotspots: [
          { pitch: -2, yaw: -65, type: 'scene', text: 'Return to Living Room', targetRoomId: 'living-room' },
          { pitch: -1, yaw: 95, type: 'scene', text: 'Go to Master Bedroom', targetRoomId: 'master-bedroom' }
        ]
      },
      {
        id: 'master-bedroom',
        name: 'Master Bedroom',
        panorama: 'assets/images/experiences/panoramas/from-tree.jpg',
        initialPitch: 0,
        initialYaw: 0,
        initialHfov: 105,
        hotspots: [
          { pitch: -2, yaw: 175, type: 'scene', text: 'Return to Living Room', targetRoomId: 'living-room' },
          { pitch: -1, yaw: 40, type: 'scene', text: 'Enter Dining Area', targetRoomId: 'dining-area' }
        ]
      }
    ]
  },
  {
    id: 2,
    slug: 'the-ivory-estate',
    name: 'The Ivory Estate',
    category: 'Contemporary Homes',
    filterTags: ['Contemporary Homes', 'Living Rooms', 'Kitchens & Dining', 'Master Bedrooms'],
    shortDescription:
      'Refined classical paneling, herringbone oak floors, and warm neutral living rooms crafted for calm entertaining.',
    description:
      'A demonstration residence showcasing balanced symmetry, aged brass accents, and soft daylight across interconnected rooms.',
    coverImage: 'assets/images/experiences/properties/ivory-estate.jpg',
    galleryImages: [
      {
        label: 'Main Living Area',
        src: 'assets/images/experiences/properties/ivory-estate.jpg'
      },
      {
        label: 'Bedroom',
        src: 'assets/images/experiences/properties/opal-suite.jpg'
      },
      {
        label: 'Kitchen & Dining',
        src: 'assets/images/experiences/interiors/table-setting.jpg'
      }
    ],
    roomCount: 3,
    tourAvailable: true,
    tourType: 'Illustrative 360° Demo Tour (3 Connected Rooms)',
    highlights: [
      'Classical wall paneling with warm neutral finishes',
      'Serene bedroom suite with balanced daylight',
      'Adjoining kitchen and entertaining space'
    ],
    rooms: [
      {
        id: 'main-living-area',
        name: 'Main Living Area',
        panorama: 'assets/images/experiences/panoramas/bma-1.jpg',
        initialPitch: 0,
        initialYaw: 15,
        initialHfov: 105,
        hotspots: [
          { pitch: -2, yaw: -70, type: 'scene', text: 'Enter Bedroom', targetRoomId: 'bedroom' },
          { pitch: 0, yaw: 100, type: 'scene', text: 'Go to Kitchen', targetRoomId: 'kitchen' }
        ]
      },
      {
        id: 'bedroom',
        name: 'Bedroom',
        panorama: 'assets/images/experiences/panoramas/bma-0.jpg',
        initialPitch: 0,
        initialYaw: 0,
        initialHfov: 105,
        hotspots: [
          { pitch: -2, yaw: 110, type: 'scene', text: 'Return to Main Living Area', targetRoomId: 'main-living-area' },
          { pitch: -1, yaw: -35, type: 'scene', text: 'Go to Kitchen', targetRoomId: 'kitchen' }
        ]
      },
      {
        id: 'kitchen',
        name: 'Kitchen',
        panorama: 'assets/images/experiences/panoramas/alma.jpg',
        initialPitch: 0,
        initialYaw: 30,
        initialHfov: 105,
        hotspots: [
          { pitch: -2, yaw: -120, type: 'scene', text: 'Return to Main Living Area', targetRoomId: 'main-living-area' },
          { pitch: -1, yaw: 60, type: 'scene', text: 'Enter Bedroom', targetRoomId: 'bedroom' }
        ]
      }
    ]
  },
  {
    id: 3,
    slug: 'the-grandview-apartment',
    name: 'The Grandview Apartment',
    category: 'Premium Apartments',
    filterTags: ['Premium Apartments', 'Master Bedrooms', 'Living Rooms'],
    shortDescription:
      'An elevated city residence featuring tall arched windows, bespoke linen upholstery, and serene suite proportions.',
    description:
      'A demonstration apartment combining quiet urban sophistication with sunlit living, bedroom, and balcony spaces.',
    coverImage: 'assets/images/experiences/properties/grandview-apartment.jpg',
    galleryImages: [
      {
        label: 'Living Room',
        src: 'assets/images/experiences/properties/ivory-estate.jpg'
      },
      {
        label: 'Master Bedroom',
        src: 'assets/images/experiences/properties/grandview-apartment.jpg'
      },
      {
        label: 'Balcony',
        src: 'assets/images/experiences/properties/serene-retreat.jpg'
      }
    ],
    roomCount: 3,
    tourAvailable: true,
    tourType: 'Illustrative 360° Demo Tour (3 Connected Rooms)',
    highlights: [
      'Tall sunlit arched windows overlooking landscaped grounds',
      'Tailored master bedroom in warm ivory tones',
      'Open-air balcony outlook'
    ],
    rooms: [
      {
        id: 'living-room',
        name: 'Living Room',
        panorama: 'assets/images/experiences/panoramas/bma-0.jpg',
        initialPitch: 0,
        initialYaw: 10,
        initialHfov: 105,
        hotspots: [
          { pitch: -2, yaw: 115, type: 'scene', text: 'Enter Master Bedroom', targetRoomId: 'master-bedroom' },
          { pitch: 0, yaw: -50, type: 'scene', text: 'Step Out to Balcony', targetRoomId: 'balcony' }
        ]
      },
      {
        id: 'master-bedroom',
        name: 'Master Bedroom',
        panorama: 'assets/images/experiences/panoramas/bma-1.jpg',
        initialPitch: 0,
        initialYaw: -15,
        initialHfov: 105,
        hotspots: [
          { pitch: -2, yaw: -75, type: 'scene', text: 'Return to Living Room', targetRoomId: 'living-room' },
          { pitch: -1, yaw: 90, type: 'scene', text: 'Step Out to Balcony', targetRoomId: 'balcony' }
        ]
      },
      {
        id: 'balcony',
        name: 'Balcony',
        panorama: 'assets/images/experiences/panoramas/from-tree.jpg',
        initialPitch: 0,
        initialYaw: 25,
        initialHfov: 105,
        hotspots: [
          { pitch: -2, yaw: 180, type: 'scene', text: 'Enter Living Room', targetRoomId: 'living-room' },
          { pitch: -1, yaw: 45, type: 'scene', text: 'Enter Master Bedroom', targetRoomId: 'master-bedroom' }
        ]
      }
    ]
  },
  {
    id: 4,
    slug: 'the-serene-retreat',
    name: 'The Serene Retreat',
    category: 'Luxury Villas',
    filterTags: ['Luxury Villas', 'Kitchens & Dining'],
    shortDescription:
      'A Mediterranean-inspired villa demonstration with limestone terraces, timber pavilions, and coastal hill views.',
    description:
      'Designed around indoor-outdoor living, The Serene Retreat highlights tranquil stone terraces and curated garden dining.',
    coverImage: 'assets/images/experiences/properties/serene-retreat.jpg',
    galleryImages: [
      {
        label: 'Limestone Terrace',
        src: 'assets/images/experiences/properties/serene-retreat.jpg'
      },
      {
        label: 'Outdoor Dining',
        src: 'assets/images/experiences/interiors/table-setting.jpg'
      }
    ],
    roomCount: 4,
    tourAvailable: false,
    tourType: 'Preview Demonstration (360° Panorama Pending)',
    highlights: [
      'Manicured boxwood gardens and stone terrace',
      'Shaded garden pavilion for afternoon gatherings',
      'Panoramic coastal hill outlook'
    ],
    rooms: []
  },
  {
    id: 5,
    slug: 'the-solstice-residence',
    name: 'The Solstice Residence',
    category: 'Contemporary Homes',
    filterTags: ['Contemporary Homes', 'Living Rooms', 'Luxury Bathrooms'],
    shortDescription:
      'Honed travertine architecture, built-in linen lounges, and sunlit coastal terraces in a warm neutral palette.',
    description:
      'A contemporary coastal home demonstration emphasizing natural stone textures, open horizons, and serene spa-inspired suites.',
    coverImage: 'assets/images/experiences/properties/solstice-residence.jpg',
    galleryImages: [
      {
        label: 'Travertine Lounge',
        src: 'assets/images/experiences/properties/solstice-residence.jpg'
      },
      {
        label: 'Suite Sanctuary',
        src: 'assets/images/experiences/properties/opal-suite.jpg'
      }
    ],
    roomCount: 5,
    tourAvailable: false,
    tourType: 'Preview Demonstration (360° Panorama Pending)',
    highlights: [
      'Honed travertine architectural surfaces',
      'Sunlit coastal lounge overlooking the horizon',
      'Minimalist spa-inspired bathroom suite'
    ],
    rooms: []
  },
  {
    id: 6,
    slug: 'the-opal-suite',
    name: 'The Opal Suite',
    category: 'Master Bedrooms',
    filterTags: ['Master Bedrooms', 'Luxury Bathrooms', 'Premium Apartments'],
    shortDescription:
      'An intimate interior collection showcasing tufted cream headboards, alabaster lighting, and sheer-draped daylight.',
    description:
      'A curated interior study demonstrating serene bedroom craftsmanship and adjoining marble bath proportions.',
    coverImage: 'assets/images/experiences/properties/opal-suite.jpg',
    galleryImages: [
      {
        label: 'Master Bedroom',
        src: 'assets/images/experiences/properties/opal-suite.jpg'
      },
      {
        label: 'Private Dining Nook',
        src: 'assets/images/experiences/interiors/dining-space.jpg'
      }
    ],
    roomCount: 2,
    tourAvailable: false,
    tourType: 'Preview Demonstration (360° Panorama Pending)',
    highlights: [
      'Tall tufted cream headboard with crisp linens',
      'Glowing alabaster bedside lamps',
      'Soft filtered natural daylight'
    ],
    rooms: []
  }
];

window.ELITEASSIST_CURATED_EXPERIENCES = [
  {
    number: '01',
    title: 'Travel & Destinations',
    description: 'Discover inspiring destinations, remarkable stays and thoughtfully planned journeys.',
    image: 'assets/images/experiences/properties/solstice-residence.jpg',
    href: 'service-details.html?service=travel-accommodation',
    linkLabel: 'Explore Travel Assistance'
  },
  {
    number: '02',
    title: 'Dining & Culinary Moments',
    description: 'Explore fine dining, special dining arrangements and memorable culinary occasions.',
    image: 'assets/images/experiences/interiors/table-setting.jpg',
    href: 'service-details.html?service=dining-reservations',
    linkLabel: 'Explore Dining Coordination'
  },
  {
    number: '03',
    title: 'Celebrations & Private Events',
    description: 'Discover beautiful settings and thoughtfully coordinated celebrations.',
    image: 'assets/images/experiences/destinations/celebration-lounge.jpg',
    href: 'service-details.html?service=events-celebrations',
    linkLabel: 'Explore Event Planning'
  },
  {
    number: '04',
    title: 'Hospitality & Retreats',
    description: 'Explore exceptional hospitality spaces and relaxing retreat experiences.',
    image: 'assets/images/experiences/properties/serene-retreat.jpg',
    href: 'services.html',
    linkLabel: 'Explore Lifestyle Services'
  },
  {
    number: '05',
    title: 'Personal Lifestyle Moments',
    description: 'Discover personalized shopping, special occasions and individual lifestyle arrangements.',
    image: 'assets/images/experiences/interiors/foyer-salon.jpg',
    href: 'service-details.html?service=personal-shopping-styling',
    linkLabel: 'Explore Personal Styling'
  }
];
